<template>
  <el-table :data="[tableRow]" border style="width: 100%;">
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
    <el-table-column prop="before" label="治疗前 (CD4)" min-width="120" />
    <el-table-column prop="after" label="治疗后 (CD4)" min-width="120" />
    <el-table-column prop="tValue" label="t值" min-width="70" />
    <el-table-column prop="pValue" label="p值" min-width="70" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'Cd4ChangeTable',
  data() {
    return {
      raw: null
    }
  },
  computed: {
    tableRow() {
      const d = this.raw || {}
      const total = Number(d.total) || 0 // 转换为数字类型

      // 百分比计算函数（保留1位小数）
      const calculatePercent = (value) => {
        if (total === 0 || !value) return '0.00'
        return ((Number(value) / total) * 100).toFixed(2)
      }

      // 数值格式化（保留2位小数，用于CD4值、t/p值）
      const formatNumber = (value) => {
        const num = Number(value)
        return isNaN(num) ? '' : num.toFixed(2)
      }

      // 计数格式化（转为整数，用于例数统计）
      const formatCount = (value) => {
        const num = Number(value)
        return isNaN(num) ? 0 : Math.round(num)
      }

      return {
        total,
        // 有效：对应后端zengjia字段
        effective: {
          count: formatCount(d.zengjia),
          percent: calculatePercent(d.zengjia)
        },
        // 稳定：对应后端wending字段
        stable: {
          count: formatCount(d.wending),
          percent: calculatePercent(d.wending)
        },
        // 无效：对应后端jianshao字段
        ineffective: {
          count: formatCount(d.jianshao),
          percent: calculatePercent(d.jianshao)
        },
        // 治疗前CD4：对应后端re字段
        before: formatNumber(d.re),
        // 治疗后CD4：对应后端af字段
        after: formatNumber(d.af),
        // t值：对应后端t字段
        tValue: formatNumber(d.t),
        // p值：对应后端p字段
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
        const res = await patientApi.getCD4Changes()
        // 检查接口返回状态
        if (res.code === '200') {
          this.raw = res.data
        } else {
          console.warn('CD4数据返回非成功状态:', res)
          // this.$message.warning('CD4数据获取异常，请稍后刷新')
        }
      } catch (err) {
        console.error('获取CD4数据失败:', err)
        // this.$message.error('CD4数据获取失败，请稍后重试')
      }
    }
  }
}
</script>

<style scoped>
::v-deep .el-table th {
  background-color: #f5f7fa;
  font-weight: 500;
  text-align: center;
}
::v-deep .el-table td {
  text-align: center;
}
</style>