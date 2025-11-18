<template>
  <el-table :data="tableDataWithTotal" border style="width: 100%;">
    <el-table-column prop="symptom" label="症状" min-width="130" />

    <el-table-column prop="total" label="例数" min-width="80" />

    <el-table-column label="有效 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.effective.count }} ({{ row.effective.percent }}%)
      </template>
    </el-table-column>

    <el-table-column label="稳定 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.stable.count }} ({{ row.stable.percent }}%)
      </template>
    </el-table-column>

    <el-table-column label="无效 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.ineffective.count }} ({{ row.ineffective.percent }}%)
      </template>
    </el-table-column>

    <el-table-column prop="before" label="治疗前" min-width="90" />
    <el-table-column prop="after" label="治疗后" min-width="90" />
    <el-table-column prop="tValue" label="t值" min-width="70" />
    <el-table-column prop="pValue" label="p值" min-width="70" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'SymptomEfficacyTable',
  data() {
    return {
      symptomList: [
        '发热', '咳嗽', '乏力', '纳呆', '腹泻', '呕吐', '气短', '自汗', '盗汗',
        '恶心', '脱发', '头痛', '胸痛', '腹痛', '肌肉痛', '关节痛', '腰痛',
        '皮肤瘙痒', '月经失调', '皮疹', '粘膜溃疡', '口靡', '疱疹', '卡波西肉瘤', '淋巴结肿大'
      ],
      rawData: [] // 后端接口返回数据
    }
  },
  computed: {
    tableDataWithTotal() {
      const filled = this.symptomList.map(symptom => {
        const match = this.rawData.find(i => i.symptom === symptom)
        const total = match?.total || 0
        const percent = v => total ? ((v / total) * 100).toFixed(1) : '0.0'

        return {
          symptom,
          total,
          effective: {
            count: match?.effective || 0,
            percent: percent(match?.effective || 0)
          },
          stable: {
            count: match?.stable || 0,
            percent: percent(match?.stable || 0)
          },
          ineffective: {
            count: match?.ineffective || 0,
            percent: percent(match?.ineffective || 0)
          },
          before: match?.before || '',
          after: match?.after || '',
          tValue: match?.tValue || '',
          pValue: match?.pValue || ''
        }
      })

      // 合计
      const totalCount = this.rawData.reduce((s, i) => s + (i.total || 0), 0)
      const eff = this.rawData.reduce((s, i) => s + (i.effective || 0), 0)
      const sta = this.rawData.reduce((s, i) => s + (i.stable || 0), 0)
      const ine = this.rawData.reduce((s, i) => s + (i.ineffective || 0), 0)
      const percentOf = val => totalCount ? ((val / totalCount) * 100).toFixed(1) : '0.0'

      const totalRow = {
        symptom: '合计',
        total: totalCount,
        effective: { count: eff, percent: percentOf(eff) },
        stable: { count: sta, percent: percentOf(sta) },
        ineffective: { count: ine, percent: percentOf(ine) },
        before: '', after: '', tValue: '', pValue: ''
      }

      return [...filled, totalRow]
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        // 暂定不动，正在开发……
        const res = await patientApi.getSymptoms()
        this.rawData = Array.isArray(res.data) ? res.data : []
      } catch (error) {
        // console.error('症状治疗数据获取失败:', error)
        // this.$message.error("数据获取失败……");
      }
    }
  }
}
</script>

<style scoped>
</style>
