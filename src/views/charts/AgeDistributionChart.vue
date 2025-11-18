<template>
  <div class="chart-container">
    <div ref="chart" style="width: 100%; height: 400px;"></div>
    <div class="average-age">
      患者平均年龄: <strong>{{ formattedAverageAge }}</strong>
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
      totalPatients: 0,
      ageGroups: ['<10岁', '<20岁', '<30岁', '<40岁', '<50岁', '≥50岁'],
      averageAge: 0
    }
  },
  computed: {
    formattedAverageAge() {
      return Number(this.averageAge).toFixed(2)
    }
  },
  mounted() {
    this.initChart()
    this.loadData()
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeHandler)
    if (this.chart) {
      this.chart.dispose()
    }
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
        const res = await patientApi.getAgeDistribution()
        // console.log(res)
        // console.log('获取年龄分布数据成功:', res.data)

        // 默认值设置
        this.totalPatients = res?.data?.total || 0
        this.averageAge = res?.data?.averageAge || 0

        // 处理年龄分布数据，如果没有数据则设为全0
        const ageDistribution = res?.data?.ageDistribution || Array(this.ageGroups.length).fill(0)

        this.chartData = ageDistribution.map((percent, index) => ({
          value: Number(percent) || 0,
          name: this.ageGroups[index],
          count: Math.round((this.totalPatients * Number(percent)) / 100) || 0
        }))

        this.updateChart()
      } catch (error) {
        console.error('年龄数据加载失败:', error)
        // 出错时也设置为默认值
        this.totalPatients = 0
        this.averageAge = 0
        this.chartData = this.ageGroups.map(ageGroup => ({
          value: 0,
          name: ageGroup,
          count: 0
        }))
        this.updateChart()
      }
    },
    updateChart() {
      const options = {
        title: {
          text: '患者年龄分布',
          left: 'center',
          textStyle: {fontSize: 16}
        },
        tooltip: {
          trigger: 'item',
          formatter: ({name, data}) =>
              `${name}<br>占比: ${data.value}%<br>人数: ${data.count}`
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
          label: {show: false},
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              formatter: '{b}\n{c}%'
            }
          },
          data: this.chartData
        }],
        color: ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE', '#9A60B4']
      }

      this.chart.setOption(options)
    }
  }
}
</script>

<style scoped>
.chart-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.average-age {
  text-align: center;
  margin-top: 15px;
  font-size: 16px;
  color: #333;
}
</style>