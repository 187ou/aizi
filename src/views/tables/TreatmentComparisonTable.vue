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
    <el-table-column prop="totalEffectiveRate" label="总有效率 (%)" min-width="120" />
    <el-table-column prop="x2" label="X² 值" min-width="80" />
    <el-table-column prop="pValue" label="P" min-width="80" />
  </el-table>
</template>

<script>
import patientApi from "@/apis/patient";

export default {
  name: 'TreatmentComparisonTable',
  data() {
    return {
      rawData: null,
      // 1. 组名与后端数据键的映射（关键：根据实际接口返回的键调整）
      groupMap: {
        '中医': 'dataTreaZhongyi', // 假设中医组对应后端的键
        '中西医': 'dataTreaZhongxi' // 假设中西医组对应后端的键
      }
    }
  },
  computed: {
    // 从映射中提取组名（避免硬编码）
    groups() {
      return Object.keys(this.groupMap);
    },
    tableData() {
      if (!this.rawData) return []; // 数据未加载时返回空数组

      return this.groups.map(group => {
        // 2. 根据映射获取当前组的原始数据
        const dataKey = this.groupMap[group];
        const item = this.rawData[dataKey] || {};

        // 3. 数据类型转换（字符串转数字，无数据时默认0）
        const total = Number(item.total) || 0; // 例数
        const effective = Number(item.youxiao) || 0; // 有效（对应后端youxiao）
        const stable = Number(item.wending) || 0; // 稳定（对应后端wending）
        const ineffective = Number(item.wuxiao) || 0; // 无效（对应后端wuxiao）

        // 4. 计算总有效率（有效+稳定）
        const totalEffective = effective + stable;

        return {
          group, // 组别名称
          total, // 例数（无数据显示0）
          effective: {
            count: effective, // 有效数（无数据显示0）
            percent: this.calcPercent(effective, total) // 有效百分比
          },
          stable: {
            count: stable, // 稳定数（无数据显示0）
            percent: this.calcPercent(stable, total) // 稳定百分比
          },
          ineffective: {
            count: ineffective, // 无效数（无数据显示0）
            percent: this.calcPercent(ineffective, total) // 无效百分比
          },
          // 总有效率（有效+稳定的百分比）
          totalEffectiveRate: this.calcPercent(totalEffective, total),
          // X²值（无数据显示0，保留2位小数）
          x2: item.x2 ? Number(item.x2).toFixed(2) : '0.00',
          // P值（无数据显示0，保留3位小数）
          pValue: item.p ? Number(item.p).toFixed(3) : '0.000'
        };
      });
    }
  },
  mounted() {
    this.fetchData();
  },
  methods: {
    async fetchData() {
      try {
        const res = await patientApi.getTreatmentComparison();
        this.rawData = res.data; // 存储后端返回的原始数据
      } catch (err) {
        console.error('获取比较数据失败:', err);
        this.$message.error("数据获取失败，请重试");
      }
    },
    // 计算百分比（保留1位小数，避免除零）
    calcPercent(value, total) {
      if (total === 0) return '0.00'; // 总例数为0时显示0.0
      return ((value / total) * 100).toFixed(2);
    }
  }
};
</script>

<style scoped>
</style>