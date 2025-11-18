
<template>
  <div>
    <div style="width:100%; height: 30px;font-size: 22px; display: flex;">
      <span style="text-align: center; color: #5a4a2f;margin-left: 150px;margin-right: 40px;">目前合并证及其用药</span>
      <div style="width: 10%; display: flex;">
        <label :for="1" >有</label>
        <div style="width: 5px;"></div>
        <input  type="radio" id="1" v-model="formData.present_comorbidity_st" value="有" >
        <label :for="1"></label>
      </div>
      <div style="width: 10%; display: flex;">
        <label :for="2">无</label>
        <div style="width: 5px;"></div>
        <input type="radio" id="2" v-model="formData.present_comorbidity_st" value="无" >
        <label :for="2"></label>
      </div>
    </div>


    <table border="1" class="ftable" style="width: 80%; border-collapse: collapse; text-align: center; background-color: rgba(238, 231, 216, 0.9); margin:20px auto;">
      <thead>
      <tr style="background-color: #e8e8e8">
        <th>诊断</th>
        <th>诊断日期</th>
        <th>用药名称</th>
        <th>剂量</th>
        <th>开始日期</th>
        <th>结束日期</th>
      </tr>
      </thead>
      <tbody>
      <tr style="background-color: #f8f4eb">
        <td>肺孢子虫肺炎</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_end" /></td>
      </tr>
      <tr style="background-color: #e8e8e8">
        <td>卡波西肉瘤</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_kaposi_sarcoma_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_kaposi_sarcoma_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_kaposi_sarcoma_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_kaposi_sarcoma_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_kaposi_sarcoma_end" /></td>
      </tr>
      <tr style="background-color: #f8f4eb">
        <td>结核</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_concretion_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_concretion_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_concretion_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_concretion_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_concretion_end" /></td>
      </tr>
      <tr style="background-color: #e8e8e8">
        <td>单纯疱疹</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_herpes_simplex_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_herpes_simplex_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_herpes_simplex_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_herpes_simplex_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_herpes_simplex_end" /></td>
      </tr>
      <tr style="background-color: #f8f4eb">
        <td>隐球菌感染</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cryptococcal_infection_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_cryptococcal_infection_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_cryptococcal_infection_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cryptococcal_infection_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cryptococcal_infection_end" /></td>
      </tr>
      <tr style="background-color: #e8e8e8">
        <td>乙肝</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_b_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_hepatitis_b_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_hepatitis_b_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_b_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_b_end" /></td>
      </tr>
      <tr style="background-color: #f8f4eb">
        <td>丙肝</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_c_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_hepatitis_c_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_hepatitis_c_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_c_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_hepatitis_c_end" /></td>
      </tr>
      <tr style="background-color: #e8e8e8">
        <td>淋病</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_gonorrhoea_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_gonorrhoea_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_gonorrhoea_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_gonorrhoea_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_gonorrhoea_end" /></td>
      </tr>
      <tr style="background-color: #f8f4eb">
        <td>巨细胞病毒感染</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cytomegalovirus_infection_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_cytomegalovirus_infection_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_cytomegalovirus_infection_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cytomegalovirus_infection_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_cytomegalovirus_infection_end" /></td>
      </tr>

      <tr style="background-color: #e8e8e8">
        <td>其他</td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_other_date"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_other_name"/></td>
        <td><input class="finput" type="text" v-model="formData.present_comorbidity_other_dose" /></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_other_start"/></td>
        <td><input class="finput" type="date" v-model="formData.present_comorbidity_other_end" /></td>
      </tr>
      </tbody>
    </table>
    <div style="text-align: center; margin-top: 20px;">
      <button @click="submitForm" style="padding: 10px 20px; background-color: #5a4a2f; color: white; border: none; cursor: pointer;">保存</button>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    const today = new Date().toISOString().split("T")[0];
    return {
      formData:{
        fvr_id:"",
        present_comorbidity_st:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_st:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_date:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_name:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_dose:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_start:"",
        present_comorbidity_pneumocystis_carinii_pneumonia_end:"",
        present_comorbidity_kaposi_sarcoma_st:"",
        present_comorbidity_kaposi_sarcoma_date:"",
        present_comorbidity_kaposi_sarcoma_name:"",
        present_comorbidity_kaposi_sarcoma_dose:"",
        present_comorbidity_kaposi_sarcoma_start:"",
        present_comorbidity_kaposi_sarcoma_end:"",
        present_comorbidity_concretion_st:"",
        present_comorbidity_concretion_date:"",
        present_comorbidity_concretion_name:"",
        present_comorbidity_concretion_dose:"",
        present_comorbidity_concretion_start:"",
        present_comorbidity_concretion_end:"",
        present_comorbidity_herpes_simplex_st:"",
        present_comorbidity_herpes_simplex_date:"",
        present_comorbidity_herpes_simplex_name:"",
        present_comorbidity_herpes_simplex_dose:"",
        present_comorbidity_herpes_simplex_start:"",
        present_comorbidity_herpes_simplex_end:"",
        present_comorbidity_cryptococcal_infection_st:"",
        present_comorbidity_cryptococcal_infection_date:"",
        present_comorbidity_cryptococcal_infection_name:"",
        present_comorbidity_cryptococcal_infection_dose:"",
        present_comorbidity_cryptococcal_infection_start:"",
        present_comorbidity_cryptococcal_infection_end:"",
        present_comorbidity_hepatitis_b_st:"",
        present_comorbidity_hepatitis_b_date:"",
        present_comorbidity_hepatitis_b_name:"",
        present_comorbidity_hepatitis_b_dose:"",
        present_comorbidity_hepatitis_b_start:"",
        present_comorbidity_hepatitis_b_end:"",
        present_comorbidity_hepatitis_c_st:"",
        present_comorbidity_hepatitis_c_date:"",
        present_comorbidity_hepatitis_c_name:"",
        present_comorbidity_hepatitis_c_dose:"",
        present_comorbidity_hepatitis_c_start:"",
        present_comorbidity_hepatitis_c_end:"",
        present_comorbidity_gonorrhoea_st:"",
        present_comorbidity_gonorrhoea_date:"",
        present_comorbidity_gonorrhoea_name:"",
        present_comorbidity_gonorrhoea_dose:"",
        present_comorbidity_gonorrhoea_start:"",
        present_comorbidity_gonorrhoea_end:"",
        present_comorbidity_cytomegalovirus_infection_st:"",
        present_comorbidity_cytomegalovirus_infection_date:"",
        present_comorbidity_cytomegalovirus_infection_name:"",
        present_comorbidity_cytomegalovirus_infection_dose:"",
        present_comorbidity_cytomegalovirus_infection_start:"",
        present_comorbidity_cytomegalovirus_infection_end:"",
        present_comorbidity_other_st:"",
        present_comorbidity_other_disname:"",
        present_comorbidity_other_date:"",
        present_comorbidity_other_name:"",
        present_comorbidity_other_dose:"",
        present_comorbidity_other_start:"",
        present_comorbidity_other_end:"",
      },
      empty:{

      },
      patientfivuse:{
        id:"",
      },
      weanew:false
    };
  },
  mounted() {
    // 获取当前日期
    const today = new Date().toISOString().split("T")[0];

    // 通过 Vuex 获取当前病人的 ID
    this.formData.fvr_id = this.$store.getters.getpatientfivuse.id;

    // 如果 fvr_id 为 null，则提示并停止后续操作
    if (this.formData.fvr_id === "") {
      return; // 提前中断后续代码执行
    }

    // 使用获取到的 fvr_id 进行查询
    this.$request.get("/patientfvr/checkcur/" + this.formData.fvr_id).then(res => {
      if (res.data.length === 0) {
        this.formData.present_comorbidity_st = "无";
      } else {
        this.formData = res.data[0]; // 将查询到的数据赋值给 formData
        if (this.formData.present_comorbidity_st !== "有") {
          this.formData.present_comorbidity_st = "无";
        }
      }
    }).catch(error => {
      this.weanew=true
      // 捕获请求错误
      console.error("查询请求失败:", error);

    });
  },

  methods:{
    checkcur(){

        if(this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_date!=null||this.formData.present_comorbidity_kaposi_sarcoma_date!=null||this.formData.present_comorbidity_concretion_date!=null||this.formData.present_comorbidity_herpes_simplex_date!=null||this.formData.present_comorbidity_cryptococcal_infection_date!=null||this.formData.present_comorbidity_hepatitis_b_date!=null||this.formData.present_comorbidity_hepatitis_c_date!=null||this.formData.present_comorbidity_gonorrhoea_date!=null||this.formData.present_comorbidity_cytomegalovirus_infection_date!=null||this.formData.present_comorbidity_other_date!=null){
          this.formData.present_comorbidity_st="有";
        }
        if(this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_date!=null){
          this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_st="有";
        }
        if(this.formData.present_comorbidity_kaposi_sarcoma_date!=null){
          this.formData.present_comorbidity_kaposi_sarcoma_st="有";
        }
        if(this.formData.present_comorbidity_concretion_date!=null){
          this.formData.present_comorbidity_concretion_st="有";
        }
        if(this.formData.present_comorbidity_herpes_simplex_date!=null){
          this.formData.present_comorbidity_herpes_simplex_st="有";
        }
        if(this.formData.present_comorbidity_cryptococcal_infection_date!=null){
          this.formData.present_comorbidity_cryptococcal_infection_st="有";
        }
        if(this.formData.present_comorbidity_hepatitis_b_date!=null){
          this.formData.present_comorbidity_hepatitis_b_st="有";
        }
        if(this.formData.present_comorbidity_hepatitis_c_date!=null){
          this.formData.present_comorbidity_hepatitis_c_st="有";
        }
        if(this.formData.present_comorbidity_gonorrhoea_date!=null){
          this.formData.present_comorbidity_gonorrhoea_st="有";
        }
        if(this.formData.present_comorbidity_cytomegalovirus_infection_date!=null){
          this.formData.present_comorbidity_cytomegalovirus_infection_st="有";
        }
        if(this.formData.present_comorbidity_other_date!=null){
          this.formData.present_comorbidity_other_st="有";
        }
    },
    checkcurdate(){
        if((this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_name!=null||this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_dose!=null||this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_start!=null||this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_end!=null)&&this.formData.present_comorbidity_pneumocystis_carinii_pneumonia_date.length===0){

          return false;
        }
        if((this.formData.present_comorbidity_kaposi_sarcoma_name!=null||this.formData.present_comorbidity_kaposi_sarcoma_dose!=null||this.formData.present_comorbidity_kaposi_sarcoma_start!=null||this.formData.present_comorbidity_kaposi_sarcoma_end!=null)&&this.formData.present_comorbidity_kaposi_sarcoma_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_concretion_name!=null||this.formData.present_comorbidity_concretion_dose!=null||this.formData.present_comorbidity_concretion_start!=null||this.formData.present_comorbidity_concretion_end!=null)&&this.formData.present_comorbidity_concretion_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_herpes_simplex_name!=null||this.formData.present_comorbidity_herpes_simplex_dose!=null||this.formData.present_comorbidity_herpes_simplex_start!=null||this.formData.present_comorbidity_herpes_simplex_end!=null)&&this.formData.present_comorbidity_herpes_simplex_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_cryptococcal_infection_name!=null||this.formData.present_comorbidity_cryptococcal_infection_dose!=null||this.formData.present_comorbidity_cryptococcal_infection_start!=null||this.formData.present_comorbidity_cryptococcal_infection_end!=null)&&this.formData.present_comorbidity_cryptococcal_infection_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_hepatitis_b_name!=null||this.formData.present_comorbidity_hepatitis_b_dose!=null||this.formData.present_comorbidity_hepatitis_b_start!=null||this.formData.present_comorbidity_hepatitis_b_end!=null)&&this.formData.present_comorbidity_hepatitis_b_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_hepatitis_c_name!=null||this.formData.present_comorbidity_hepatitis_c_dose!=null||this.formData.present_comorbidity_hepatitis_c_start!=null||this.formData.present_comorbidity_hepatitis_c_end!=null)&&this.formData.present_comorbidity_hepatitis_c_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_gonorrhoea_name!=null||this.formData.present_comorbidity_gonorrhoea_dose!=null||this.formData.present_comorbidity_gonorrhoea_start!=null||this.formData.present_comorbidity_gonorrhoea_end!=null)&&this.formData.present_comorbidity_gonorrhoea_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_cytomegalovirus_infection_name!=null||this.formData.present_comorbidity_cytomegalovirus_infection_dose!=null||this.formData.present_comorbidity_cytomegalovirus_infection_start!=null||this.formData.present_comorbidity_cytomegalovirus_infection_end!=null)&&this.formData.present_comorbidity_cytomegalovirus_infection_date.length===0){
          return false;
        }
        if((this.formData.present_comorbidity_other_disname!=null||this.formData.present_comorbidity_other_dose!=null||this.formData.present_comorbidity_other_start!=null||this.formData.present_comorbidity_other_end!=null)&&this.formData.present_comorbidity_other_date.length===0){
          return false;
        }
        return true;
    },
    submitForm(){
      if(this.checkcurdate()==false){
          this.$message.warning("请填入诊断日期或检查是否病人信息未绑定")
          return ;
      }
      this.checkcur();

      this.$request.post('/patientfvr/cuurrentdadchange', this.formData).then(res => {
        if (res.code === '200') {
          if(this.this.formData.present_comorbidity_st === "无"){
            this.$message.success("保存成功,病人当前合并疾病为无")
          }else{
            this.$message.success("保存成功")
          }
        } else {
          this.$message.error(res.msg)
        }
      })
    }
  }
};
</script>

<style scoped>
body {
  font-family: Arial, sans-serif;
  background-color: #eee7d8;
  background-image: linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url('https://www.transparenttextures.com/patterns/paper-fibers.png');
  background-repeat: repeat;
  background-attachment: fixed;
  color: #333;
  margin: 0;
  padding: 0;

}
.ftitle {
  text-align: center;
  margin-bottom: 20px;
  color: #5a4a2f;
}
.ftable {
  border: 1px solid #5a4a2f;
  margin: auto;
  width: 70%;
  background-color: #fdfaf4;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}
.ftable th, td {
  padding: 8px;
  border: 1px solid #5a4a2f;
  font-size: 18px;
}
.finput {
  width: 90%;
  padding: 5px;
  box-sizing: border-box;
  border-radius: 5px;
  border: 2px solid  #aab5b4;
  background-color: #f8f4eb;
  color: #333;
}


input[type="radio"] {
  display: none;
}

/* 自定义单选框外观 */
input[type="radio"] + label {
  display: inline-block;
  margin-top: 5px;
  width: 18px;
  height: 18px;
  border: 3px solid  #aab5b4;
  background-color: white;
  cursor: pointer;
  border-radius: 0; /* 设置为正方形 */
  position: relative;
}

/* 单选框被选中时的样式 */
input[type="radio"]:checked + label::after {
  content: '✔';
  width: 20px;
  height: 20px;
  position: absolute;
  top: 60%;
  left: 50%;
  transform: translate(-40%, -80%);
}

</style>
