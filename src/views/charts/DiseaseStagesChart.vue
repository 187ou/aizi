<template>
  <div class="chart-container">
    <div ref="chart" class="chart"></div>
    <div class="total-count">
      入选患者总人数: <strong>{{ total }}</strong>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import patientApi from '@/apis/patient'

export default {
  data() {
    return {
      chart: null,
      chartData: [],
      total: 0,
      stageLabels: ['急性感染期', '无症状感染期', '艾滋病期']
    }
  },
  mounted() {
    this.initChart()
    this.loadData()
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeHandler)
    this.chart?.dispose()
  },
  methods: {
    initChart() {
      this.chart = echarts.init(this.$refs.chart)
      window.addEventListener('resize', this.resizeHandler)
    },
    resizeHandler() {
      this.chart?.resize()
    },
    async loadData() {
      try {
        const res = await patientApi.getDiseaseStages()
        // console.log("获取疾病阶段数据成功" + res)

        // 判断是否请求成功并有有效数据
        if (res.code === 200 && res.data) {
          const data = res.data

          this.total = data.total || 0

          // 构建默认结构，并填充数据
          const rawCounts = data.average || []
          this.chartData = this.stageLabels.map((label, index) => {
            const value = Number(rawCounts[index]) || 0
            return {
              name: label,
              value,
              percent: this.total ? ((value / this.total) * 100).toFixed(1) + '%' : '0%'
            }
          })
        } else {
          // 后端返回非 200 状态码或 data 为空，兜底显示默认数据
          console.log('状态异常或无数据')

          this.total = 0
          this.chartData = this.stageLabels.map(label => ({
            name: label,
            value: 0,
            percent: '0%'
          }))
        }

        this.updateChart()
      } catch (error) {
        // console.error('病情阶段数据加载失败:', error)
        // this.$message.error("数据获取失败……");

        // 网络错误或其他异常，兜底显示默认数据
        this.total = 0
        this.chartData = this.stageLabels.map(label => ({
          name: label,
          value: 0,
          percent: '0%'
        }))
        this.updateChart()
      }
    },
    updateChart() {
      const option = {
        title: {
          text: '病情阶段分布',
          left: 'center',
          textStyle: { fontSize: 16 }
        },
        tooltip: {
          trigger: 'item',
          formatter: ({ name, value, data }) =>
              `${name}<br>人数: ${value}<br>占比: ${data.percent}`
        },
        legend: {
          orient: 'vertical',
          right: 20,
          top: 'middle'
        },
        series: [{
          type: 'pie',
          radius: ['40%', '70%'],
          center: ['50%', '45%'],
          itemStyle: {
            borderRadius: 8,
            borderWidth: 2,
            borderColor: '#fff'
          },
          label: { show: false },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              formatter: '{b}\n{c}人\n({d}%)'
            }
          },
          data: this.chartData
        }],
        color: ['#5470C6', '#91CC75', '#EE6666']
      }

      this.chart.setOption(option)
    }
  }
}
</script>

<style scoped>
.chart-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
}
.chart {
  width: 100%;
  height: 400px;
}
.total-count {
  text-align: center;
  margin-top: 15px;
  font-size: 16px;
  color: #333;
}
</style>
