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
    <el-table-column prop="before" label="治疗前 (病毒载量)" min-width="140" />
    <el-table-column prop="after" label="治疗后 (病毒载量)" min-width="140" />
    <el-table-column prop="tValue" label="t值" min-width="70" />
    <el-table-column prop="pValue" label="p值" min-width="70" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'VirusLoadChangeTable',
  data() {
    return {
      raw: null // 后端数据
    }
  },
  computed: {
    tableRow() {
      const d = this.raw || {}
      const total = Number(d.total) || 0 // 转换为数字类型，兼容空数据

      // 百分比计算（保留1位小数）
      const calculatePercent = (value) => {
        const num = Number(value)
        if (total === 0 || isNaN(num)) return '0.00'
        return ((num / total) * 100).toFixed(2)
      }

      // 计数格式化（转为整数，例数统计用）
      const formatCount = (value) => {
        const num = Number(value)
        return isNaN(num) ? 0 : Math.round(num)
      }

      // 数值格式化（保留2位小数，病毒载量、t/p值用）
      const formatNumber = (value) => {
        const num = Number(value)
        return isNaN(num) ? '' : num.toFixed(2)
      }

      return {
        total,
        // 有效：对应后端"zengjia"字段
        effective: {
          count: formatCount(d.zengjia),
          percent: calculatePercent(d.zengjia)
        },
        // 稳定：对应后端"wending"字段
        stable: {
          count: formatCount(d.wending),
          percent: calculatePercent(d.wending)
        },
        // 无效：对应后端"jianshao"字段
        ineffective: {
          count: formatCount(d.jianshao),
          percent: calculatePercent(d.jianshao)
        },
        // 治疗前病毒载量：对应后端"re"字段
        before: formatNumber(d.re),
        // 治疗后病毒载量：对应后端"af"字段
        after: formatNumber(d.af),
        // t值：对应后端"t"字段
        tValue: formatNumber(d.t),
        // p值：对应后端"p"字段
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
        const res = await patientApi.getViralLoadChanges()
        // 校验接口返回状态
        if (res?.code === '200') {
          this.raw = res.data
        } else {
          console.warn('病毒载量数据返回异常:', res)
          // this.$message.warning('病毒载量数据获取失败（状态异常）')
        }
      } catch (err) {
        console.error('获取病毒载量数据失败:', err)
        // this.$message.error('病毒载量数据获取失败，请稍后重试')
      }
    }
  }
}
</script>

<style scoped>
::v-deep .el-table {
  font-size: 14px;
}

::v-deep .el-table th {
  background-color: #f5f7fa;
  font-weight: 500;
  text-align: center;
}

::v-deep .el-table td {
  text-align: center;
  vertical-align: middle;
}
</style>