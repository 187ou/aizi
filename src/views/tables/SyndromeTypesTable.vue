<template>
  <div>
    <el-table :data="tableDataWithTotal" border stripe style="width: 100%;">
      <el-table-column prop="syndrome" label="证型" min-width="150" />

      <el-table-column label="急性期 n(%)" min-width="130">
        <template #default="{ row }">
          {{ row.acute.count }} ({{ row.acute.percent }}%)
        </template>
      </el-table-column>

      <el-table-column label="无症状期 n(%)" min-width="130">
        <template #default="{ row }">
          {{ row.asymptomatic.count }} ({{ row.asymptomatic.percent }}%)
        </template>
      </el-table-column>

      <el-table-column label="艾滋病期 n(%)" min-width="130">
        <template #default="{ row }">
          {{ row.aids.count }} ({{ row.aids.percent }}%)
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import patientApi from '@/apis/patient'

export default {
  data() {
    return {
      total: 0, // 从后端拿
      fixedSyndromes: [
        '热毒内蕴证', '肝郁气滞证', '肺脾两虚证', '气虚血瘀证',
        '阴虚内热证', '气阴两虚证', '脾肾阳虚证', '（其他）'
      ],
      rawBackendData: []
    }
  },
  computed: {
    tableDataWithTotal() {
      const fullTable = this.fixedSyndromes.map(name => {
        const match = this.rawBackendData.find(item => item.syndrome === name)
        return {
          syndrome: name,
          acute: {
            count: match?.acute ?? 0,
            percent: this.calcPercent(match?.acute ?? 0)
          },
          asymptomatic: {
            count: match?.asymptomatic ?? 0,
            percent: this.calcPercent(match?.asymptomatic ?? 0)
          },
          aids: {
            count: match?.aids ?? 0,
            percent: this.calcPercent(match?.aids ?? 0)
          }
        }
      })

      const totalAcute = fullTable.reduce((sum, row) => sum + row.acute.count, 0)
      const totalAsym = fullTable.reduce((sum, row) => sum + row.asymptomatic.count, 0)
      const totalAids = fullTable.reduce((sum, row) => sum + row.aids.count, 0)
      const grandTotal = totalAcute + totalAsym + totalAids

      const totalRow = {
        syndrome: '合计',
        acute: {
          count: totalAcute,
          percent: this.calcPercent(totalAcute, grandTotal)
        },
        asymptomatic: {
          count: totalAsym,
          percent: this.calcPercent(totalAsym, grandTotal)
        },
        aids: {
          count: totalAids,
          percent: this.calcPercent(totalAids, grandTotal)
        }
      }

      return [...fullTable, totalRow]
    }
  },
  methods: {
    async loadData() {
      try {
        const { total, data } = await patientApi.getSyndromeTypes()
        this.total = total
        this.rawBackendData = data || []
      } catch (error) {
        // console.error('加载失败', error)
        // this.$message.error("数据获取失败……");
      }
    },
    calcPercent(value, base = this.total) {
      return base ? ((value / base) * 100).toFixed(1) : '0.0'
    }
  },
  mounted() {
    this.loadData()
  }
}
</script>

<style scoped>
</style>
