<template>
  <div class="statistics">
    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>患者年龄分布情况</span>
          </div>
          <age-distribution-chart />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>患者性别比例情况</span>
          </div>
          <gender-ratio-chart />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>患者病程情况</span>
          </div>
          <disease-duration-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>患者感染的途径</span>
          </div>
          <infection-routes-chart />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>入选患者病情阶段分布情况</span>
          </div>
          <disease-stages-chart />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>入选患者主要证型分布情况</span>
          </div>
          <syndrome-types-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>症状与体征分布情况</span>
          </div>
          <symptoms-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗情况</span>
          </div>
          <treatment-chart />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>中医疗效情况</span>
          </div>
          <tcm-efficacy-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>症状疗效情况</span>
          </div>
          <symptom-efficacy-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗前后患者体重变化情况</span>
          </div>
          <weight-change-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗前后患者感冒次数变化情况</span>
          </div>
          <cold-frequency-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗前后CD4变化情况</span>
          </div>
          <c-d4-change-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗前后病毒载量变化情况</span>
          </div>
          <virus-change-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>治疗前后淋巴细胞计数变化情况</span>
          </div>
          <lymphocyte-change-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>中医、中西医结合组临床症状、体征变化情况比较</span>
          </div>
          <treatment-comparison-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>中医、中西医结合组治疗前后CD4变化情况比较</span>
          </div>
          <cd4-comparison-table />
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" style="margin-top:20px; margin-bottom: 15px;">
      <el-col :span="24">
        <el-card>
          <div slot="header">
            <span>中医、中西医结合组治疗前后病毒载量变化情况比较</span>
          </div>
          <viral-load-comparison-table />
        </el-card>
      </el-col>
    </el-row>

    <el-button type="primary"  style="margin: 20px 0;" @click="$router.push('/summary')">
      填写总结与讨论
    </el-button>

    <el-button type="primary" @click="exportToWord">
      导出为Word
    </el-button>
  </div>
</template>

<script>
import { exportStatisticsToWord } from "@/utils/wordExport";
import AgeDistributionChart from './charts/AgeDistributionChart'
import GenderRatioChart from './charts/GenderRatioChart'
import DiseaseDurationTable from './ordinary/DiseaseDurationTable.vue'
import InfectionRoutesChart from './charts/InfectionRoutesChart'
import DiseaseStagesChart from './charts/DiseaseStagesChart'
import SyndromeTypesTable from './tables/SyndromeTypesTable'
import SymptomsTable from './ordinary/SymptomsTable.vue'
import TreatmentChart from "@/views/charts/TreatmentChart.vue";
import TcmEfficacyTable from "@/views/tables/TcmEfficacyTable.vue";
import SymptomEfficacyTable from "@/views/tables/SymptomEfficacyTable.vue";
import WeightChangeTable from "@/views/tables/WeightChangeTable.vue";
import ColdFrequencyTable from "@/views/tables/ColdFrequencyTable.vue";
import CD4ChangeTable from "@/views/tables/CD4ChangeTable.vue";
import VirusChangeTable from "@/views/tables/VirusChangeTable.vue";
import LymphocyteChangeTable from "@/views/tables/LymphocyteChangeTable.vue";
import TreatmentComparisonTable from "@/views/tables/TreatmentComparisonTable.vue";
import Cd4ComparisonTable from "@/views/tables/Cd4ComparisonTable.vue";
import ViralLoadComparisonTable from "@/views/tables/ViralLoadComparisonTable.vue";

export default {
  components: {
    AgeDistributionChart,
    GenderRatioChart,
    DiseaseDurationTable,
    InfectionRoutesChart,
    DiseaseStagesChart,
    SyndromeTypesTable,
    SymptomsTable,
    TreatmentChart,
    TcmEfficacyTable,
    SymptomEfficacyTable,
    WeightChangeTable,
    ColdFrequencyTable,
    CD4ChangeTable,
    VirusChangeTable,
    LymphocyteChangeTable,
    TreatmentComparisonTable,
    Cd4ComparisonTable,
    ViralLoadComparisonTable,
  },
  methods: {
    // 导出Word文档
    async exportToWord() {
      try {
        await exportStatisticsToWord();
      } catch (error) {
        console.error('导出Word文档失败:', error);
        this.$message.error('导出失败，请重试');
      }
    },
  },
}
</script>

<style scoped>
</style>
