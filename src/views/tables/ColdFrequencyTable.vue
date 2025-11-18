<template>
  <el-table :data="[tableRow]" border style="width: 100%;">
    <el-table-column label="例数" prop="total" min-width="80" />
    <el-table-column label="增加 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.increased.count }} ({{ row.increased.percent }}%)
      </template>
    </el-table-column>
    <el-table-column label="稳定 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.stable.count }} ({{ row.stable.percent }}%)
      </template>
    </el-table-column>
    <el-table-column label="减轻 n(%)" min-width="120">
      <template #default="{ row }">
        {{ row.decreased.count }} ({{ row.decreased.percent }}%)
      </template>
    </el-table-column>
    <el-table-column prop="before" label="治疗前 (次)" min-width="120" />
    <el-table-column prop="after" label="治疗后 (次)" min-width="120" />
    <el-table-column prop="tValue" label="t值" min-width="70" />
    <el-table-column prop="pValue" label="p值" min-width="70" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'ColdFrequencyTable',
  data() {
    return {
      raw: null
    }
  },
  computed: {
    tableRow() {
      const d = this.raw || {}
      const total = Number(d.total) || 0

      // 计算百分比的工具函数
      const calculatePercent = (value) => {
        if (total === 0 || !value) return '0.00'
        return ((value / total) * 100).toFixed(2)
      }

      // 处理数值，保留两位小数
      const formatNumber = (value) => {
        const num = Number(value)
        return isNaN(num) ? '' : num.toFixed(2)
      }

      // 处理计数，转为整数
      const formatCount = (value) => {
        const num = Number(value)
        return isNaN(num) ? 0 : Math.round(num)
      }

      return {
        total,
        increased: {
          count: formatCount(d.zengjia),
          percent: calculatePercent(Number(d.zengjia))
        },
        stable: {
          count: formatCount(d.wending),
          percent: calculatePercent(Number(d.wending))
        },
        decreased: {
          count: formatCount(d.jianshao),
          percent: calculatePercent(Number(d.jianshao))
        },
        before: formatNumber(d.re),
        after: formatNumber(d.af),
        tValue: formatNumber(d.t),
        pValue: formatNumber(d.p)
      }
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await patientApi.getColdChange()
        if (res.code === '200') {
          this.raw = res.data
        } else {
          console.warn('获取数据返回非成功状态:', res)
          this.$message.warning('数据获取异常')
        }
      } catch (err) {
        console.error('获取感冒次数变化数据失败:', err)
        this.$message.error('数据获取失败，请稍后重试')
      }
    }
  }
}
</script>

<style scoped>
::v-deep .el-table th {
  background-color: #f5f7fa;
  font-weight: 500;
}
</style>
