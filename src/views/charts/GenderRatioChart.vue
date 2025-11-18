<template>
  <div class="chart-container">
    <div ref="chart" style="width: 100%; height: 400px;"></div>
    <div class="gender-ratio">
      男女比例: <strong>{{ genderRatioText }}</strong>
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
      genderData: {
        total: 0,
        male: 0,
        female: 0
      },
      malePercentage: 0,
      femalePercentage: 0
    }
  },
  computed: {
    genderRatioText() {
      if (this.genderData.female > 0) {
        const ratio = (this.genderData.male / this.genderData.female).toFixed(2);
        return `${ratio}:1`;
      }
      return 'N/A';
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
        const res = await patientApi.getGenderRatio();
        // console.log("获取性别分布数据成功:", res)

        if (res.code === '200') {
          const total = res.data.total || 0
          // 使用后端实际返回的字段名: genderdistrinution (注意拼写)
          const genderDistribution = res.data.genderdistrinution || ['0.0', '0.0']

          const malePercentage = parseFloat(genderDistribution[0]) || 0
          const femalePercentage = parseFloat(genderDistribution[1]) || 0

          const male = Math.round((malePercentage / 100) * total) || 0
          const female = Math.round((femalePercentage / 100) * total) || 0

          this.genderData = {
            total: total || 0,
            male,
            female
          }

          this.malePercentage = malePercentage
          this.femalePercentage = femalePercentage

          this.chartData = [
            {value: malePercentage, name: '男性', count: male},
            {value: femalePercentage, name: '女性', count: female}
          ]
        } else {
          // 如果响应码不是200，也设置默认值
          this.resetToDefaults();
        }
      } catch (error) {
        console.error('性别分布数据加载失败:', error)
        this.resetToDefaults();
      }

      this.updateChart()
    },
    resetToDefaults() {
      this.genderData = {
        total: 0,
        male: 0,
        female: 0
      }
      this.malePercentage = 0
      this.femalePercentage = 0
      this.chartData = [
        {value: 0, name: '男性', count: 0},
        {value: 0, name: '女性', count: 0}
      ]
    },
    updateChart() {
      const options = {
        title: {
          text: `患者性别分布(总人数: ${this.genderData.total})`,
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
        color: ['#5470C6', '#EE6666']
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

.gender-ratio {
  text-align: center;
  margin-top: 15px;
  font-size: 16px;
  color: #333;
}
</style>
