<template>
  <div class="chart-container">
    <div ref="chart" style="width: 100%; height: 400px;"></div>
    <div class="treatment-ratio">
      中医:中西医结合 = <strong>{{ treatmentRatio }}</strong>
    </div>
  </div>
</template>

<script>
import * as echarts from 'echarts'
import patientApi from '@/apis/patient'

export default {
  name: 'TreatmentChart',
  data() {
    return {
      chart: null,
      chartData: [],
      total: 0,
      tcmCount: 0,
      integratedCount: 0,
      tcmPercent: 0,
      integratedPercent: 0
    }
  },
  computed: {
    treatmentRatio() {
      // 直接使用实际人数计算比例
      const tcm = this.tcmCount || 0;
      const integrated = this.integratedCount || 0;

      // 如果两个值都为0，返回默认值
      if (tcm === 0 && integrated === 0) {
        return "0:0";
      }

      // 计算最大公约数，简化比例
      if (integrated > 0) {
        const gcd = this.gcd(tcm, integrated);
        return `${tcm / gcd}:${integrated / gcd}`;
      }
      return `${tcm}:0`;
    }
  },
  mounted() {
    this.initChart()
    this.fetchData()
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.resizeHandler)
    if (this.chart) {
      this.chart.dispose()
    }
  },
  methods: {
    // 计算最大公约数
    gcd(a, b) {
      return b === 0 ? a : this.gcd(b, a % b);
    },

    initChart() {
      this.chart = echarts.init(this.$refs.chart)
      window.addEventListener('resize', this.resizeHandler)
    },
    resizeHandler() {
      this.chart?.resize()
    },
    async fetchData() {
      try {
        const res = await patientApi.getTreatmentMethods()
        // console.log("获取治疗方式数据成功:", res)

        // 检查响应是否成功
        if (res.code === '200' && res.data) {
          // 获取总人数
          this.total = parseInt(res.data.total) || 0

          // 获取百分比数据
          this.tcmPercent = parseFloat(res.data.zhongyi) || 0
          this.integratedPercent = parseFloat(res.data.zhongxi) || 0

          // 根据百分比计算实际人数
          this.tcmCount = Math.round((this.tcmPercent / 100) * this.total) || 0
          this.integratedCount = Math.round((this.integratedPercent / 100) * this.total) || 0

          // 构建图表数据
          this.chartData = [
            {
              value: this.tcmPercent,
              name: '中医治疗',
              count: this.tcmCount,
              percent: this.tcmPercent.toFixed(1)
            },
            {
              value: this.integratedPercent,
              name: '中西医结合治疗',
              count: this.integratedCount,
              percent: this.integratedPercent.toFixed(1)
            }
          ]
        } else {
          // 设置默认值
          this.resetToDefaults()
        }
      } catch (e) {
        console.error('获取治疗数据失败:', e)
        // 设置默认值
        this.resetToDefaults()
      }

      this.updateChart()
    },
    resetToDefaults() {
      this.total = 0
      this.tcmCount = 0
      this.integratedCount = 0
      this.tcmPercent = 0
      this.integratedPercent = 0
      this.chartData = [
        {value: 0, name: '中医治疗', count: 0, percent: '0.0'},
        {value: 0, name: '中西医结合治疗', count: 0, percent: '0.0'}
      ]
    },
    updateChart() {
      const options = {
        title: {
          text: `治疗方式分布(总人数: ${this.total})`,
          left: 'center',
          textStyle: {fontSize: 16}
        },
        tooltip: {
          trigger: 'item',
          formatter: ({name, data}) =>
              `${name}<br>人数: ${data.count}<br>占比: ${data.percent}%`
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
              formatter: '{b}\n{c}人\n({d}%)'
            }
          },
          data: this.chartData
        }],
        color: ['#5470C6', '#91CC75']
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

.treatment-ratio {
  text-align: center;
  margin-top: 15px;
  font-size: 16px;
  color: #333;
}
</style>
