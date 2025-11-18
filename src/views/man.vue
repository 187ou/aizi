<template>
  <div class="charts-container">
    <!-- 1. 性别分布图表 -->
    <UniversalChart
        :api-function="genderApi"
        :data-processor="processGenderData"
        :options-generator="generateGenderOptions"
        :chart-config="genderConfig"
        :info-label="'男女比例'"
        :info-text="genderRatioText"
        @data-loaded="onGenderDataLoaded"
    />

    <!-- 2. 治疗方式分布图表 -->
    <UniversalChart
        :api-function="treatmentApi"
        :data-processor="processTreatmentData"
        :options-generator="generateTreatmentOptions"
        :chart-config="treatmentConfig"
        :info-label="'中医:中西医结合'"
        :info-text="treatmentRatio"
        @data-loaded="onTreatmentDataLoaded"
    />

    <!-- 3. 年龄分布图表 -->
    <UniversalChart
        :api-function="ageApi"
        :data-processor="processAgeData"
        :options-generator="generateAgeOptions"
        :chart-config="ageConfig"
        :info-label="'患者平均年龄'"
        :info-text="formattedAverageAge"
        @data-loaded="onAgeDataLoaded"
    />

    <!-- 4. 疾病阶段分布图表 -->
    <UniversalChart
        :api-function="diseaseStageApi"
        :data-processor="processDiseaseStageData"
        :options-generator="generateDiseaseStageOptions"
        :chart-config="diseaseStageConfig"
        :info-label="'入选患者总人数'"
        :info-text="totalPatients"
        @data-loaded="onDiseaseStageDataLoaded"
    />

    <!-- 5. 感染途径分布图表 -->
    <UniversalChart
        :api-function="infectionRouteApi"
        :data-processor="processInfectionRouteData"
        :options-generator="generateInfectionRouteOptions"
        :chart-config="infectionRouteConfig"
        :info-label="'总感染人数'"
        :info-text="totalInfections"
        @data-loaded="onInfectionRouteDataLoaded"
    />
  </div>
</template>

<script>
import UniversalChart from '@/components/PieChart.vue'
import patientApi from '@/apis/patient'

export default {
  name: 'ChartsContainer',
  components: {
    UniversalChart
  },
  data() {
    return {
      // 性别分布相关数据
      genderData: { total: 0, male: 0, female: 0 },

      // 治疗方式相关数据
      tcmCount: 0,
      integratedCount: 0,

      // 年龄分布相关数据
      averageAge: 0,

      // 疾病阶段相关数据
      totalPatients: 0,

      // 感染途径相关数据
      totalInfections: 0,

      // 图表配置
      genderConfig: { title: '患者性别分布', colors: ['#5470C6', '#EE6666'] },
      treatmentConfig: { title: '治疗方式分布', colors: ['#5470C6', '#91CC75'] },
      ageConfig: { title: '患者年龄分布', colors: ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE', '#9A60B4'] },
      diseaseStageConfig: { title: '病情阶段分布', colors: ['#5470C6', '#91CC75', '#EE6666'] },
      infectionRouteConfig: { title: '感染途径分布', colors: ['#5470C6', '#91CC75', '#FAC858', '#EE6666', '#73C0DE', '#9A60B4'] }
    }
  },
  computed: {
    genderRatioText() {
      if (this.genderData.female > 0) {
        const ratio = (this.genderData.male / this.genderData.female).toFixed(2);
        return `${ratio}:1`;
      }
      return 'N/A';
    },
    treatmentRatio() {
      const tcm = this.tcmCount || 0;
      const integrated = this.integratedCount || 0;
      if (tcm === 0 && integrated === 0) return "0:0";
      if (integrated > 0) {
        const gcd = this.gcd(tcm, integrated);
        return `${tcm / gcd}:${integrated / gcd}`;
      }
      return `${tcm}:0`;
    },
    formattedAverageAge() {
      return Number(this.averageAge).toFixed(2);
    }
  },
  methods: {
    // API 函数
    genderApi: () => patientApi.getGenderRatio(),
    treatmentApi: () => patientApi.getTreatmentMethods(),
    ageApi: () => patientApi.getAgeDistribution(),
    diseaseStageApi: () => patientApi.getDiseaseStages(),
    infectionRouteApi: () => patientApi.getInfectionRoutes(),

    // 数据处理函数
    processGenderData(res) {
      if (!res || res.code !== '200') {
        return {
          chartData: [
            { value: 0, name: '男性', count: 0 },
            { value: 0, name: '女性', count: 0 }
          ],
          total: 0,
          male: 0,
          female: 0
        };
      }

      const total = res.data.total || 0;
      const genderDistribution = res.data.genderdistrinution || ['0.0', '0.0'];
      const malePercentage = parseFloat(genderDistribution[0]) || 0;
      const femalePercentage = parseFloat(genderDistribution[1]) || 0;
      const male = Math.round((malePercentage / 100) * total) || 0;
      const female = Math.round((femalePercentage / 100) * total) || 0;

      return {
        chartData: [
          { value: malePercentage, name: '男性', count: male },
          { value: femalePercentage, name: '女性', count: female }
        ],
        total,
        male,
        female
      };
    },

    processTreatmentData(res) {
      if (!res || res.code !== '200') {
        return {
          chartData: [
            { value: 0, name: '中医治疗', count: 0, percent: '0.0' },
            { value: 0, name: '中西医结合治疗', count: 0, percent: '0.0' }
          ],
          total: 0,
          tcmCount: 0,
          integratedCount: 0
        };
      }

      const total = parseInt(res.data.total) || 0;
      const tcmPercent = parseFloat(res.data.zhongyi) || 0;
      const integratedPercent = parseFloat(res.data.zhongxi) || 0;
      const tcmCount = Math.round((tcmPercent / 100) * total) || 0;
      const integratedCount = Math.round((integratedPercent / 100) * total) || 0;

      return {
        chartData: [
          { value: tcmPercent, name: '中医治疗', count: tcmCount, percent: tcmPercent.toFixed(1) },
          { value: integratedPercent, name: '中西医结合治疗', count: integratedCount, percent: integratedPercent.toFixed(1) }
        ],
        total,
        tcmCount,
        integratedCount
      };
    },

    processAgeData(res) {
      const ageGroups = ['<10岁', '<20岁', '<30岁', '<40岁', '<50岁', '≥50岁'];
      const totalPatients = res?.data?.total || 0;
      const averageAge = res?.data?.averageAge || 0;
      const ageDistribution = res?.data?.ageDistribution || Array(ageGroups.length).fill(0);

      const chartData = ageDistribution.map((percent, index) => ({
        value: Number(percent) || 0,
        name: ageGroups[index],
        count: Math.round((totalPatients * Number(percent)) / 100) || 0
      }));

      return { chartData, totalPatients, averageAge };
    },

    processDiseaseStageData(res) {
      const stageLabels = ['急性感染期', '无症状感染期', '艾滋病期'];

      if (!res || res.code !== 200 || !res.data) {
        return {
          chartData: stageLabels.map(label => ({
            name: label,
            value: 0,
            percent: '0%'
          })),
          total: 0
        };
      }

      const total = res.data.total || 0;
      const rawCounts = res.data.average || [];
      const chartData = stageLabels.map((label, index) => {
        const value = Number(rawCounts[index]) || 0;
        return {
          name: label,
          value,
          percent: total ? ((value / total) * 100).toFixed(1) + '%' : '0%'
        };
      });

      return { chartData, total };
    },

    processInfectionRouteData(res) {
      const infectionRoutes = ['有偿供血', '输入血制品', '性传播', '母婴垂直传播', '吸毒', '原因不明'];

      if (!res || res.code !== '200' || !res.data) {
        return {
          chartData: infectionRoutes.map(name => ({
            name,
            value: 0,
            percent: '0%'
          })),
          total: 0
        };
      }

      const total = res.data.total || 0;
      const rawRoutes = res.data.transmissionDistribution || [];
      const chartData = infectionRoutes.map((name, index) => {
        const value = Number(rawRoutes[index]) || 0;
        return {
          name,
          value,
          percent: total > 0 ? ((value / total) * 100).toFixed(1) + '%' : '0%'
        };
      });

      return { chartData, total };
    },

    // 图表选项生成函数
    generateGenderOptions(chartData, config) {
      return {
        title: {
          text: `${config.title}(总人数: ${this.genderData.total})`,
          left: 'center',
          textStyle: { fontSize: 16 }
        },
        tooltip: {
          trigger: 'item',
          formatter: ({ name, data }) =>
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
          label: { show: false },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              formatter: '{b}\n{c}%'
            }
          },
          data: chartData
        }],
        color: config.colors
      };
    },

    generateTreatmentOptions(chartData, config) {
      return {
        title: {
          text: `${config.title}(总人数: ${this.tcmCount + this.integratedCount})`,
          left: 'center',
          textStyle: { fontSize: 16 }
        },
        tooltip: {
          trigger: 'item',
          formatter: ({ name, data }) =>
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
          label: { show: false },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              formatter: '{b}\n{c}人\n({d}%)'
            }
          },
          data: chartData
        }],
        color: config.colors
      };
    },

    generateAgeOptions(chartData, config) {
      return {
        title: {
          text: config.title,
          left: 'center',
          textStyle: { fontSize: 16 }
        },
        tooltip: {
          trigger: 'item',
          formatter: ({ name, data }) =>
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
          label: { show: false },
          emphasis: {
            label: {
              show: true,
              fontSize: 14,
              formatter: '{b}\n{c}%'
            }
          },
          data: chartData
        }],
        color: config.colors
      };
    },

    generateDiseaseStageOptions(chartData, config) {
      return {
        title: {
          text: config.title,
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
          data: chartData
        }],
        color: config.colors
      };
    },

    generateInfectionRouteOptions(chartData, config) {
      return {
        title: {
          text: config.title,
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
          data: chartData
        }],
        color: config.colors
      };
    },

    // 数据加载回调函数
    onGenderDataLoaded(data) {
      this.genderData = {
        total: data.total,
        male: data.male,
        female: data.female
      };
    },

    onTreatmentDataLoaded(data) {
      this.tcmCount = data.tcmCount;
      this.integratedCount = data.integratedCount;
    },

    onAgeDataLoaded(data) {
      this.averageAge = data.averageAge;
    },

    onDiseaseStageDataLoaded(data) {
      this.totalPatients = data.total;
    },

    onInfectionRouteDataLoaded(data) {
      this.totalInfections = data.total;
    },

    // 工具函数
    gcd(a, b) {
      return b === 0 ? a : this.gcd(b, a % b);
    }
  }
}
</script>

<style scoped>
.charts-container {
  display: flex;
  flex-direction: column;
  gap: 30px;
  padding: 20px;
}
</style>