<template>
  <div class="app">
    <el-container>
      <!--        侧边栏-->
      <el-aside :width="asideWidth" style="min-height: 150vh;background-color: #001529">
        <div
            style="height: 80px;line-height: 80px;color: white;display: flex;align-items: center;justify-content: center;width: 300px">
          <img src="../assets/trademark.png" style="width: 60px;height: 60px">
          <span class="logo_title" style="font-size: 18px;width: 500px" v-show="!isCollapse">中医艾滋病病历录入系统</span>
        </div>
        <!--          侧栏菜单-->
        <el-menu router style="border: none;" :default-active="$route.path" background-color="#001529"
                 text-color="rgba(255,255,255,0.65)" active-text-color="#fff" :collapse="isCollapse"
                 :collapse-transition="false" >

          <el-menu-item index="/patientall">
            <i class="el-icon-monitor"></i>
            病人信息总览
          </el-menu-item>
          <el-submenu index="1">
            <template slot="title">
              <i class="el-icon-s-custom"></i>
              <span>病人初诊信息</span>
            </template>

            <el-menu-item index="/fiv_patient_baseim" >
              <i class="el-icon-document-copy"></i>
              病人初诊基本信息
            </el-menu-item>
            <el-menu-item index="/fiv_patient_currentdad">
              <i class="el-icon-tickets"></i>
              目前合并疾病及用药
            </el-menu-item>
            <el-menu-item index="/fiv_patient_prsigni">
              <i class="el-icon-s-order"></i>
              治疗前症状体征积分及实验室检查</el-menu-item>
            <el-submenu  index="1-1">
              <template slot="title">
                <i class="el-icon-edit"></i>
                <span>病人自填</span>
              </template>
              <el-menu-item index="/fiv_patient_PRO">HIV/AIDS患者的PRO量表</el-menu-item>
              <el-menu-item index="/fiv_patient_sczl">WHO-HIV生存质量量表</el-menu-item>

            </el-submenu>

          </el-submenu>

          <el-submenu index="2" >
            <el-menu-item index="/patientallagr">
              <i class="el-icon-monitor"></i>
              病人复诊信息总览
            </el-menu-item>
            <template slot="title">
              <i class="el-icon-s-custom"></i>
              <span>病人复诊信息录入</span>
            </template>
            <el-menu-item index="/agr_patient_prsigni">
              <i class="el-icon-s-order"></i>
              治疗后症状体征积分
            </el-menu-item>
            <el-submenu index="2-2">
              <template slot="title">
                <i class="el-icon-edit"></i>
                <span>病人自填</span>
              </template>
              <el-menu-item index="/agr_patient_pro">HIV/AIDS患者的PRO量表</el-menu-item>
              <el-menu-item index="/agr_patient_sczl">WHO-HIV生存质量量表</el-menu-item>
            </el-submenu>
          </el-submenu>
          <el-menu-item index="/export">数据导出</el-menu-item>
          <el-menu-item index="/leadinto">数据导入</el-menu-item>
          <el-menu-item index="/println">病历打印</el-menu-item>
          <el-menu-item index="/statistics">
            <i class="el-icon-pie-chart"></i>
            数据统计
          </el-menu-item>
          <el-submenu index="3">
            <template slot="title">
              <i class="el-icon-files"></i>
              <span>附件</span>
            </template>
            <el-menu-item index="/attachments1">附件一:症状体征积分表</el-menu-item>
            <el-menu-item index="/attachments2">附件二:卡洛夫斯基积分表</el-menu-item>
            <el-menu-item index="/attachments3">附件三:填表说明</el-menu-item>
          </el-submenu>
          <el-menu-item index="/informed_consent">
            <i class="el-icon-reading"></i>
            知情同意书
          </el-menu-item>
          <el-menu-item index="/supplementary_medical_record">
            <i class="el-icon-notebook-1"></i>
            病情补充记录
          </el-menu-item>

<!--          <el-menu-item index="/test">测试使用</el-menu-item>-->
        </el-menu>
      </el-aside>

      <!--        -->
      <el-container>
        <!--         header -->
        <el-header>
          <i :class="colloape_icon" style="font-size: 24px;margin-right: 20px" @click="handelCollapse"></i>
          <el-breadcrumb separator-class="el-icon-arrow-right">
            <el-breadcrumb-item style="font-size: 18px">中医艾滋病病历录入系统</el-breadcrumb-item>
          </el-breadcrumb>

          <div style="flex: 1;width: 0;display: flex;align-items: center;justify-content: flex-end">
            <el-dropdown placement="bottom">
              <div style="display: flex;align-items: center;cursor: pointer">
                <img src="../assets/trademark.png" alt="" style="width: 40px;height: 40px">
                <span>{{ adminuser.name }}</span> <!-- 改成动态显示adminuser.name -->
              </div>
              <el-dropdown-menu slot="dropdown">
                <el-dropdown-item @click.native="$router.push('/change')">修改密码</el-dropdown-item>
                <el-dropdown-item @click.native="$router.push('/login')" >退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </el-dropdown>
          </div>

        </el-header>

        <!--          body-->
        <el-main>
          <router-view></router-view>
        </el-main>

      </el-container>
    </el-container>
  </div>
</template>

<script>
import router from "@/router";
import axios from "axios";
import request from "@/utils/request";
import { mapGetters } from "vuex";
export default {
  name: 'HomeView',
  computed: {
    ...mapGetters(['getadminuser']), // 从 Vuex 获取用户名
  },
  data() {
    return {
      title:"",
      isCollapse: false,
      asideWidth: '300px',
      colloape_icon: 'el-icon-s-fold',
      users:[],
      adminuser:{
        name:""
      }
    };
  },

  mounted() {
    // 在第二个页面中获取并显示adminuser.name
    // 通过 Vuex 获取管理员用户名
    this.adminuser.name = this.$store.getters.getadminuser;
  },
  methods: {
    router() {
      return router;
    },
    handelCollapse() {
      this.isCollapse = !this.isCollapse
      this.asideWidth = this.isCollapse ? '64px' : '200px'
      this.colloape_icon = this.colloape_icon == 'el-icon-s-fold' ? 'el-icon-s-unfold' : 'el-icon-s-fold'
    },
    Update_Pass(){
      // console.log(11111)
      this.dialogFormVisible=true;
    },
    // 登录成功后更新用户名
    updateUserName(name) {
      this.$store.dispatch('updateAdminUser', name);
    },
  }
}
</script>

<style>
.el-menu--inline {
  background-color: #000c17 !important;
}

.el-menu--inline .el-menu-item {
  background-color: #000c17 !important;
}

.el-menu-item:hover, .el-submenu__title:hover {
  color: #fff !important;
}

.el-menu-item.is-active {
  background-color: #1890ff !important;
  border-radius: 10px;
}

.el-menu-item {
  height: 40px !important;
  line-height: 40px !important;
}

.el-submenu__title {
  height: 40px !important;
  line-height: 40px !important;
}

.el-aside {
  transition: width .1s;
}

.logo_title {
  transition: all;
}

.el-header {
  box-shadow: 2px 0 6px rgba(0, 21, 41, .35);
  display: flex;
  align-items: center;
}
</style>
