<template>
  <el-table :data="tableData" border style="width: 100%;">
    <!-- 表格列定义不变 -->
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
      // 1. 定义组名与接口返回键的映射关系
      groupMap: {
        '中医': 'dataTreaZhongyijixing',
        '中西医': 'dataTreaZhongxijixing'
      }
    }
  },
  computed: {
    // 获取所有组名（从groupMap的key中提取）
    groups() {
      return Object.keys(this.groupMap);
    },
    tableData() {
      if (!this.rawData) return []; // 数据未加载时返回空数组

      return this.groups.map(group => {
        // 2. 根据映射关系获取对应组的数据
        const dataKey = this.groupMap[group];
        const item = this.rawData[dataKey] || {};

        // 3. 转换数据类型（字符串转数字，避免计算错误）
        const total = Number(item.total) || 0;
        const effective = Number(item.youxiao) || 0;
        const stable = Number(item.wending) || 0;
        const ineffective = Number(item.wuxiao) || 0;
        const before = Number(item.renum) || 0;
        const after = Number(item.afnum) || 0;

        // 4. 计算差值（治疗后 - 治疗前）
        const diff = (after - before).toFixed(2);

        return {
          group, // 组别名称
          total, // 例数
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
          before: before.toFixed(2), // 治疗前（保留2位小数）
          after: after.toFixed(2), // 治疗后
          diff, // 差值
          t: item.t || '-', // t值（接口直接返回）
          p: item.p || '-' // P值（接口直接返回）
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
        const res = await patientApi.getCD4Comparison();
        // 接口返回的data是实际数据主体
        this.rawData = res.data;
      } catch (err) {
        console.error('数据获取失败:', err);
        this.$message.error("数据获取失败，请重试");
      }
    },
    // 计算百分比（保留1位小数）
    calcPercent(value, total) {
      if (total === 0) return '0.00'; // 避免除零错误
      return ((value / total) * 100).toFixed(2);
    }
  }
}
</script>