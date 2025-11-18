<template>
  <el-table :data="tableData" border style="width: 100%;">
    <el-table-column prop="group" label="组别" min-width="100" />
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
    <el-table-column prop="before" label="治疗前" min-width="100" />
    <el-table-column prop="after" label="治疗后" min-width="100" />
    <el-table-column prop="diff" label="差值" min-width="100" />
    <el-table-column prop="t" label="t值" min-width="80" />
    <el-table-column prop="p" label="P" min-width="80" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'ViralLoadComparisonTable',
  data() {
    return {
      rawData: null,
      groupMap: {
        '中医': 'dataTreaZhongyijixing',
        '中西医': 'dataTreaZhongxijixing'
      }
    }
  },
  computed: {
    groups() {
      return Object.keys(this.groupMap);
    },
    tableData() {
      if (!this.rawData) return [];

      return this.groups.map(group => {
        const dataKey = this.groupMap[group];
        const item = this.rawData[dataKey] || {};

        // 转换数据类型，确保无数据时默认为0
        const total = Number(item.total) || 0;
        const effective = Number(item.youxiao) || 0;
        const stable = Number(item.wending) || 0;
        const ineffective = Number(item.wuxiao) || 0;
        const before = Number(item.renum) || 0;
        const after = Number(item.afnum) || 0;

        // 计算差值，确保结果为数字
        const diff = (after - before).toFixed(2);

        return {
          group,
          total,
          effective: {
            count: effective,
            percent: this.calcPercent(effective, total)
          },
          stable: {
            count: stable,
            percent: this.calcPercent(stable, total)
          },
          ineffective: {
            count: ineffective,
            percent: this.calcPercent(ineffective, total)
          },
          before: before.toFixed(2),
          after: after.toFixed(2),
          diff: diff || '0.00',
          t: item.t ? Number(item.t).toFixed(2) : '0',
          p: item.p ? Number(item.p).toFixed(3) : '0'
        }
      });
    }
  },
  mounted() {
    this.fetchData();
  },
  methods: {
    async fetchData() {
      try {
        const res = await patientApi.getViralLoadComparison();
        this.rawData = res.data;
      } catch (err) {
        console.error('数据获取失败:', err);
        this.$message.error("数据获取失败，请重试");
      }
    },
    calcPercent(value, total) {
      // 确保百分比计算结果始终为数字，无数据时显示0.0%
      if (total === 0) return '0.00';
      return ((value / total) * 100).toFixed(2);
    }
  }
}
</script>

<style scoped>
</style>
