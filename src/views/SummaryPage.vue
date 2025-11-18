<template>
  <el-row :gutter="20" style="margin-top:20px;">
    <el-col :span="24">
      <el-card>
        <!-- 头部增加返回按钮，用flex布局排列标题和按钮 -->
        <div slot="header" style="display: flex; justify-content: space-between; align-items: center;">
          <span>四、总结与讨论</span>
          <el-button
              type="default"
              size="mini"
              icon="el-icon-back"
              @click="handleBack"
          >
            返回
          </el-button>
        </div>

        <el-form :model="summaryForm" label-position="top">
          <el-form-item label="1. XX试点艾滋病患者临床特点：">
            <el-input type="textarea" rows="4" v-model="summaryForm.clinicalFeatures" />
          </el-form-item>

          <el-form-item label="2. 临床疗效：">
            <el-input type="textarea" rows="4" v-model="summaryForm.clinicalEffect" />
          </el-form-item>

          <el-form-item label="3. 患者依从性：">
            <el-input type="textarea" rows="4" v-model="summaryForm.compliance" />
          </el-form-item>

          <el-form-item label="4. 项目经验与问题：">
            <el-input type="textarea" rows="4" v-model="summaryForm.experience" />
          </el-form-item>

          <el-form-item>
            <el-button type="primary" @click="submitSummary">提交总结</el-button>
          </el-form-item>
        </el-form>
      </el-card>
    </el-col>
  </el-row>
</template>

<script>
import axios from 'axios'

export default {
  name: 'SummaryPage',
  data() {
    return {
      summaryForm: {
        clinicalFeatures: '',
        clinicalEffect: '',
        compliance: '',
        experience: ''
      }
    }
  },
  methods: {
    handleBack() {
      this.$router.go(-1)
    },
    async submitSummary() {
      try {
        await axios.post('/api/summary', this.summaryForm)
        this.$message.success('提交成功')
        this.$router.push('/main')
      } catch (err) {
        this.$message.error('提交失败')
      }
    }
  }
}
</script>