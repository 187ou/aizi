<template>
  <div class="disease-duration-container" v-loading="loading">
    <div class="dashboard-grid">
      <div
          v-for="(item, index) in dashboardData"
          :key="index"
          class="dashboard-item"
          @mouseenter="handleMouseEnter(index)"
          @mouseleave="handleMouseLeave(index)"
      >
        <div :ref="`chart${index}`" class="chart-container"></div>
      </div>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import patientApi from '@/apis/patient'

export default {
  data() {
    return {
      loading: false,
      charts: [],
      total: 0,
      minDuration: 0,
      maxDuration: 0,
      averageDuration: 0,
      isHovered: Array(4).fill(false)
    }
  },
  computed: {
    dashboardData() {
      return [
        {
          value: this.total,
          name: '总人数',
          color: '#5470c6',
          max: 200,
          unit: ''
        },
        {
          value: this.minDuration,
          name: '最短病程',
          color: '#91cc75',
          max: 100,
          unit: '天'
        },
        {
          value: this.maxDuration,
          name: '最长病程',
          color: '#fac858',
          max: 2000,
          unit: '天'
        },
        {
          value: this.averageDuration,
          name: '平均病程',
          color: '#ee6666',
          max: 500,
          unit: '天'
        }
      ]
    }
  },
  mounted() {
    this.initCharts()
    this.fetchData()
    window.addEventListener('resize', this.resizeHandler)
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeHandler)
    this.charts.forEach(chart => {
      if (chart) {
        chart.dispose()
      }
    })
  },
  methods: {
    initCharts() {
      this.$nextTick(() => {
        for (let i = 0; i < 4; i++) {
          const chart = echarts.init(this.$refs[`chart${i}`][0])
          this.charts.push(chart)
        }
        this.updateCharts()
      })
    },
    resizeHandler() {
      this.charts.forEach(chart => chart?.resize())
    },
    handleMouseEnter(index) {
      this.isHovered.splice(index, 1, true)
      this.updateSingleChart(index, true)
    },
    handleMouseLeave(index) {
      this.isHovered.splice(index, 1, false)
      this.updateSingleChart(index, false)
    },
    async fetchData() {
      this.loading = true
      try {
        const res = await patientApi.getDiseaseDuration()

        this.total = parseInt(res.data?.total) || 0
        this.minDuration = parseFloat(res.data?.least_time) || 0
        this.maxDuration = parseFloat(res.data?.longest_time) || 0
        this.averageDuration = parseFloat(res.data?.average_time) || 0

        if (res.code !== '200' || !res.data) {
          this.resetToDefaults()
        }

        this.updateCharts()
      } catch (error) {
        console.error('获取病程数据失败:', error)
        this.resetToDefaults()
      } finally {
        this.loading = false
      }
    },
    resetToDefaults() {
      this.total = 0
      this.minDuration = 0
      this.maxDuration = 0
      this.averageDuration = 0
      this.updateCharts()
    },
    updateCharts() {
      this.dashboardData.forEach((_, index) => {
        this.updateSingleChart(index, false)
      })
    },
    updateSingleChart(index, isEnlarged) {
      const chart = this.charts[index]
      if (!chart) return

      const data = this.dashboardData[index]

      const option = {
        series: [{
          type: 'gauge',
          startAngle: 200,
          endAngle: -20,
          min: 0,
          max: data.max,
          splitNumber: 5,
          pointer: {
            show: true,
            length: '70%',
            width: isEnlarged ? 8 : 5,
            itemStyle: {
              color: data.color
            }
          },
          progress: {
            show: true,
            width: isEnlarged ? 12 : 8,
            itemStyle: {
              color: data.color
            }
          },
          axisLine: {
            lineStyle: {
              width: isEnlarged ? 12 : 8,
              color: [[1, data.color]]
            }
          },
          axisTick: {
            show: true,
            distance: isEnlarged ? -35 : -25,
            length: isEnlarged ? 8 : 5,
            lineStyle: {
              color: '#999',
              width: isEnlarged ? 2 : 1
            }
          },
          splitLine: {
            show: true,
            distance: isEnlarged ? -40 : -30,
            length: isEnlarged ? 20 : 15,
            lineStyle: {
              color: '#999',
              width: isEnlarged ? 2 : 1
            }
          },
          axisLabel: {
            show: true,
            distance: isEnlarged ? 30 : 20,
            fontSize: isEnlarged ? 18 : 14,
            color: '#666',
            formatter: (value) => {
              if (index === 0) return value
              return value + '天'
            }
          },
          detail: {
            show: true,
            offsetCenter: [0, isEnlarged ? '60%' : '70%'],
            fontSize: isEnlarged ? 24 : 18,
            fontWeight: 'bold',
            color: data.color,
            formatter: (value) => {
              if (index === 0) return value
              return value + '天'
            }
          },
          title: {
            offsetCenter: [0, isEnlarged ? '100%' : '110%'],
            fontSize: isEnlarged ? 16 : 14,
            color: '#333',
            fontWeight: isEnlarged ? 'bold' : 'normal'
          },
          data: [{
            value: data.value,
            name: data.name
          }]
        }]
      }

      chart.setOption(option, true)
    }
  }
}
</script>

<style scoped>
.disease-duration-container {
  width: 100%;
  padding: 20px;
  box-sizing: border-box;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.dashboard-item {
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  padding: 10px;
  box-sizing: border-box;
}

.dashboard-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 20px 0 rgba(0, 0, 0, 0.15);
}

.chart-container {
  width: 100%;
  height: 250px;
}

@media (max-width: 768px) {
  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
