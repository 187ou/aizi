<template>
  <el-table :data="tableDataWithTotal" border style="width: 100%;">
    <el-table-column prop="syndrome" label="证型" min-width="150" />

    <el-table-column prop="total" label="例数" min-width="80" />

    <el-table-column label="有效 n(%)" min-width="120">
      <template #default="{ row }">
        {{ parseInt(row.effective.count) || 0 }} ({{ parseFloat(row.effective.percent) || 0.0 }}%)
      </template>
    </el-table-column>

    <el-table-column label="稳定 n(%)" min-width="120">
      <template #default="{ row }">
        {{ parseInt(row.stable.count) || 0 }} ({{ parseFloat(row.stable.percent) || 0.0 }}%)
      </template>
    </el-table-column>

    <el-table-column label="无效 n(%)" min-width="120">
      <template #default="{ row }">
        {{ parseInt(row.ineffective.count) || 0 }} ({{ parseFloat(row.ineffective.percent) || 0.0 }}%)
      </template>
    </el-table-column>

    <el-table-column prop="before" label="治疗前" min-width="100" />
    <el-table-column prop="after" label="治疗后" min-width="100" />
    <el-table-column prop="tValue" label="t值" min-width="80" />
    <el-table-column prop="pValue" label="p值" min-width="80" />
  </el-table>
</template>

<script>
import patientApi from '@/apis/patient'

export default {
  name: 'SyndromeEfficacyTable',
  data() {
    return {
      syndromeList: [
        '热毒内蕴证',
        '肝郁气滞证',
        '肺脾两虚证',
        '气虚血瘀证',
        '阴虚内热证',
        '气阴两虚证',
        '脾肾阳虚证'
      ],
      rawData: [] // 后端返回的数据
    }
  },
  computed: {
    tableDataWithTotal() {
      // 前端保证每个证型都展示，无论是否有数据
      const filledData = this.syndromeList.map(syndrome => {
        const matched = this.rawData.find(item => item.syndrome === syndrome)
        const total = parseInt(matched?.total) || 0
        const percent = (v) => total ? ((parseInt(v) / total) * 100).toFixed(1) : '0.0'

        return {
          syndrome,
          total,
          effective: {
            count: parseInt(matched?.effective) || 0,
            percent: percent(matched?.effective || 0)
          },
          stable: {
            count: parseInt(matched?.stable) || 0,
            percent: percent(matched?.stable || 0)
          },
          ineffective: {
            count: parseInt(matched?.ineffective) || 0,
            percent: percent(matched?.ineffective || 0)
          },
          before: matched?.before || '',
          after: matched?.after || '',
          tValue: matched?.tValue || '',
          pValue: matched?.pValue || ''
        }
      })

      // 合计行
      const sum = (key) =>
          this.rawData.reduce((sum, item) => sum + (parseInt(item[key]) || 0), 0)

      const totalCount = sum('total')
      const totalEffective = sum('effective')
      const totalStable = sum('stable')
      const totalIneffective = sum('ineffective')

      const percentOf = (val) =>
          totalCount ? ((parseInt(val) / totalCount) * 100).toFixed(1) : '0.0'

      const totalRow = {
        syndrome: '合计',
        total: totalCount,
        effective: {
          count: totalEffective,
          percent: percentOf(totalEffective)
        },
        stable: {
          count: totalStable,
          percent: percentOf(totalStable)
        },
        ineffective: {
          count: totalIneffective,
          percent: percentOf(totalIneffective)
        },
        before: '',
        after: '',
        tValue: '',
        pValue: ''
      }

      return [...filledData, totalRow]
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await patientApi.getTcmChanges()
        this.rawData = Array.isArray(res) ? res.map(item => ({
          ...item,
          total: parseInt(item.total) || 0,
          effective: parseInt(item.effective) || 0,
          stable: parseInt(item.stable) || 0,
          ineffective: parseInt(item.ineffective) || 0
        })) : []
      } catch (error) {
        // console.error('获取证型疗效数据失败：', error)
        // this.$message.error("数据获取失败……");
      }
    }
  }
}
</script>

<style scoped>
</style>