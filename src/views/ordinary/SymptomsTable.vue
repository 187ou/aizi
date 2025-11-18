<template>
  <div class="chart-container">
    <div ref="chart" style="width: 100%; height: 900px;" v-loading="loading"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import patientApi from '@/apis/patient'

export default {
  name: 'SymptomsChart',
  data() {
    return {
      chart: null,
      loading: false,
      fixedSymptoms: [
        '发热', '咳嗽', '乏力', '纳呆', '腹泻', '呕吐', '气短', '自汗', '盗汗',
        '恶心', '脱发', '头痛', '胸痛', '腹痛', '腰痛', '肌肉痛', '关节痛', '皮疹',
        '皮肤瘙痒', '月经失调', '粘膜溃疡', '口糜', '疱疹', '卡波西肉瘤', '淋巴结肿大'
      ],
      dataMap: {} // { 发热: 10, 咳嗽: 8, ... }
    }
  },
  computed: {
    chartData() {
      return this.fixedSymptoms.map(name => ({
        name,
        value: this.dataMap[name] || 0
      }))
    }
  },
  mounted() {
    this.initChart()
    this.loadData()
    window.addEventListener('resize', this.resizeHandler)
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
    },
    resizeHandler() {
      this.chart?.resize()
    },
    async loadData() {
      this.loading = true
      try {
        const res = await patientApi.getSymptomDistribution()

        // 检查响应状态
        if (!res || res.code !== '200' || !res.data) {
          console.warn('症状数据响应异常:', res)
          this.resetToDefaults()
          return
        }

        // 验证数据类型
        if (!Array.isArray(res.data)) {
          console.warn('症状数据格式错误，期望数组类型')
          this.resetToDefaults()
          return
        }

        // 验证数据长度
        if (res.data.length !== this.fixedSymptoms.length) {
          console.warn(`症状数据长度不匹配，期望${this.fixedSymptoms.length}项，实际${res.data.length}项`)
          this.resetToDefaults()
          return
        }

        // 处理数组类型的症状数据，按索引对应到症状名称
        this.dataMap = this.fixedSymptoms.reduce((acc, name, index) => {
          // 确保转换为数字并处理NaN情况
          const count = parseInt(res.data[index])
          acc[name] = isNaN(count) ? 0 : count
          return acc
        }, {})

        this.updateChart()
      } catch (err) {
        console.error('症状数据加载失败:', err)
        this.resetToDefaults()
      } finally {
        this.loading = false
      }
    },
    resetToDefaults() {
      // 设置默认值，确保所有症状都有默认计数
      this.dataMap = this.fixedSymptoms.reduce((acc, name) => {
        acc[name] = 0
        return acc
      }, {})

      this.updateChart()
    },
    updateChart() {
      const options = {
        title: {
          text: '症状与体征分布',
          left: 'center',
          textStyle: {
            fontSize: 16
          }
        },
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          },
          formatter: (params) => {
            const param = params[0]
            return `${param.name}<br/>${param.marker} 人数: ${param.value}`
          }
        },
        grid: {
          left: '0%',
          right: '10%',
          top: '10%',
          bottom: '5%',
          containLabel: true
        },
        xAxis: {
          type: 'value',
          name: '人数'
        },
        yAxis: {
          type: 'category',
          data: this.fixedSymptoms,
          axisLabel: {
            fontSize: 18
          }
        },
        series: [{
          type: 'bar',
          barWidth: '70%',
          data: this.chartData,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
              { offset: 0, color: '#83bff6' },
              { offset: 0.5, color: '#188df0' },
              { offset: 1, color: '#188df0' }
            ])
          },
          emphasis: {
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                { offset: 0, color: '#2378f7' },
                { offset: 0.7, color: '#2378f7' },
                { offset: 1, color: '#83bff6' }
              ])
            }
          },
          label: {
            show: true,
            position: 'right',
            formatter: '{c}'
          }
        }]
      }

      this.chart.setOption(options)
    }
  }
}
</script>

<style scoped>
.chart-container {
  width: 100%;
}
</style>
