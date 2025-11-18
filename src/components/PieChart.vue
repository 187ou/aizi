<template>
  <div class="universal-chart-container">
    <div ref="chart" class="chart"></div>
    <div class="chart-info">
      <slot name="info">
        <div v-if="infoText" class="info-text">
          {{ infoLabel }}: <strong>{{ infoText }}</strong>
        </div>
      </slot>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'

export default {
  name: 'UniversalChart',
  props: {
    // 图表配置
    chartConfig: {
      type: Object,
      required: true
    },
    // API调用函数
    apiFunction: {
      type: Function,
      required: true
    },
    // 数据处理函数
    dataProcessor: {
      type: Function,
      required: true
    },
    // 图表选项生成函数
    optionsGenerator: {
      type: Function,
      required: true
    },
    // 底部信息文本
    infoText: {
      type: [String, Number],
      default: ''
    },
    // 底部信息标签
    infoLabel: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      chart: null,
      chartData: [],
      loading: false,
      error: null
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
      this.loading = true
      this.error = null

      try {
        const res = await this.apiFunction()
        const processedData = this.dataProcessor(res)
        this.chartData = processedData.chartData

        // 触发事件，让父组件可以获取处理后的数据
        this.$emit('data-loaded', processedData)

        this.updateChart()
      } catch (error) {
        console.error('数据加载失败:', error)
        this.error = error

        // 使用默认数据
        const defaultData = this.dataProcessor(null)
        this.chartData = defaultData.chartData
        this.$emit('data-loaded', defaultData)

        this.updateChart()
      } finally {
        this.loading = false
      }
    },
    updateChart() {
      if (!this.chart) return

      const options = this.optionsGenerator(this.chartData, this.chartConfig)
      this.chart.setOption(options)
    },
    // 提供刷新数据的方法
    refresh() {
      this.loadData()
    }
  }
}
</script>

<style scoped>
.universal-chart-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.chart {
  width: 100%;
  height: 400px;
}

.chart-info {
  margin-top: 15px;
  width: 100%;
}

.info-text {
  text-align: center;
  font-size: 16px;
  color: #333;
}
</style>