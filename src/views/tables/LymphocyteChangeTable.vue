<template>
  <el-table :data="[tableRow]" border style="width: 100%;">
    <el-table-column prop="total" label="例数" min-width="80" />
    <el-table-column prop="before" label="治疗前 (淋巴细胞计数)" min-width="160" />
    <el-table-column prop="after" label="治疗后 (淋巴细胞计数)" min-width="160" />
    <el-table-column prop="tValue" label="t值" min-width="70" />
    <el-table-column prop="pValue" label="P" min-width="70" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'LymphocyteCountChangeTable',
  data() {
    return {
      raw: null,
    }
  },
  computed: {
    tableRow() {
      const d = this.raw || {}
      // 数值格式化：保留2位小数（适用于计数、t值、p值）
      const formatNumber = (value) => {
        const num = Number(value)
        return isNaN(num) ? '' : num.toFixed(2)
      }
      // 总例数格式化：转为整数
      const total = Number(d.total) || 0

      return {
        total, // 例数直接使用后端total字段
        before: formatNumber(d.re), // 治疗前：对应后端re字段
        after: formatNumber(d.af), // 治疗后：对应后端af字段
        tValue: formatNumber(d.t), // t值：对应后端t字段
        pValue: formatNumber(d.p) // p值：对应后端p字段
      }
    }
  },
  mounted() {
    this.fetchData()
  },
  methods: {
    async fetchData() {
      try {
        const res = await patientApi.getLymphocyteChange()
        if (res?.code === '200') {
          this.raw = res.data
        } else {
          console.warn('淋巴细胞计数数据返回异常:', res)
          // this.$message.warning('淋巴细胞计数数据获取失败（状态异常）')
        }
      } catch (err) {
        console.error('获取淋巴细胞计数数据失败:', err)
        // this.$message.error('淋巴细胞计数数据获取失败，请稍后重试')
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
  vertical-align: middle;
}
::v-deep .el-table {
  font-size: 14px;
}
</style>