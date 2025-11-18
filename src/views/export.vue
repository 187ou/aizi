<template>
  <div>
    <div>
      <el-card>
        <h2>病人信息查询</h2>
        <el-form :inline="true" label-width="100px">
          <el-form-item label="病人身份证">
            <el-input v-model="patientidc" placeholder="输入病人身份证"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="queryPatient()">查询</el-button>
          </el-form-item>
        </el-form>

        <!-- 复诊表格操作按钮 -->
        <el-form v-if="patientData.length" :inline="true" style="margin-top: 20px;">
          <el-form-item>
            <el-button type="success" @click="selectAll">全选</el-button>
            <el-button type="warning" @click="clearSelection">取消全选</el-button>
            <el-button type="primary" @click="extractSelectedColumns">提取选中列数据</el-button>
            <download-excel
                class="export-excel-wrapper"
                :data="extractedData"
                :fields="json_fields"
                :header="title"
                name="复诊信息表.xls"
                style="display: inline-block;margin-left: 20px;width: 80px"
            >
              <!-- 上面可以自定义自己的样式，还可以引用其他组件button -->
              <el-button type="success">导出复诊信息表</el-button>
            </download-excel>
          </el-form-item>

        </el-form>



        <!-- 显示复诊的数据 -->
        <el-table
            v-if="patientData.length"
            ref="patientTable"
            :data="patientData"
            border
            style="margin-top: 20px;"
            @selection-change="handleSelectionChange"
        >
          <!-- 选择框列 -->
          <el-table-column type="selection" width="55"></el-table-column>

          <!-- 其他信息列 -->
          <el-table-column label="姓名" prop="name" width="150"></el-table-column>
          <el-table-column label="年龄" prop="age" width="100"></el-table-column>
          <el-table-column label="身份证" prop="identification_card" width="200"></el-table-column>

        </el-table>

        <!-- 初诊表格操作按钮 -->
        <el-form v-if="fvrpatientData.length" :inline="true" style="margin-top: 20px;">
          <el-form-item>
            <download-excel
                class="export-excel-wrapper"
                :data="fvrpatientData"
                :fields="json_fields"
                :header="title"
                name="初诊信息表.xls"
                style="display: inline-block;margin-left: 20px;width: 80px"
            >
              <!-- 上面可以自定义自己的样式，还可以引用其他组件button -->
              <el-button type="success">导出初诊信息表</el-button>
            </download-excel>
          </el-form-item>

        </el-form>
        <!-- 显示初诊病人信息的表格 -->
        <el-table
            v-if="fvrpatientData.length"
            ref="patientTable"
            :data="fvrpatientData"
            border
            style="margin-top: 20px;"
            @selection-change="handleSelectionChange"
        >
          <!-- 选择框列 -->
          <el-table-column type="selection" width="55"></el-table-column>

          <!-- 其他信息列 -->
          <el-table-column label="病人姓名" prop="病人姓名" width="150"></el-table-column>
          <el-table-column label="年龄" prop="年龄" width="100"></el-table-column>
          <el-table-column label="身份证" prop="身份证号" width="200"></el-table-column>
        </el-table>

      </el-card>
    </div>
  </div>
</template>

<script>
export default {
  name: "export",
  data() {
    return {
      patientidc: "", // 输入的身份证号
      // 病人数据
      patientData: [], // 默认病人数据
      fvrpatientData: [], // 初诊病人数据
      agrpatientData: [], // 复诊病人数据
      selectedRows: [], // 存储选中的行数据
      extractedData: [], // 提取的列数据存储
      fvrextractedData: [], // 初诊提取的列数据存储
    };
  },
  mounted() {
   if(this.$store.getters.getpatientfivusepri.id == ''){
     return;
   }
    this.patientidc =this.$store.getters.getpatientfivusepri.id;
    this.queryPatient()
  },
  methods: {
    queryPatient() {
      // this.$request.get("/patientfvr/pribyidc/" + this.patientidc).then(res => {
      //   this.fvrpatientData = res.data;
      // })
      //获取病人初诊数据
      this.$request.get("/patientfvr/pribyidc/" + this.patientidc).then(res => {
        if (res && res.data) {
          // 对返回数据进行字段值映射
          this.fvrpatientData = res.data.map(row => ({
            "初诊编码": row.fvr_id,
            "病人姓名": row.name,
            "创建人": row.created_by,
            "创建时间": row.created_time,
            "性别": row.gender,
            "年龄": row.age,
            "出生日期": row.birthday,
            "民族": row.nation,
            "婚况": row.marital_status,
            "职业": row.occupation,
            "文化程度": row.educational_level,
            "电话": row.telephone,
            "邮箱": row.email,
            "病史提供人": row.medical_history_provider,
            "身份证号": row.identification_card,
            "通讯地址": row.mailing_address,
            "邮编": row.postal_code,
            "初诊时间": row.first_visit_time,
            "HIV抗体诊断": row.hiv_antibody_diagnosis,
            "检出时间": row.detection_time,
            "可能感染时间": row.possible_time_of_infection,
            "可能感染途径(输血)": row.possible_route_of_infection_blood_transfusion,
            "可能感染途径(吸毒)": row.possible_route_of_infection_drugs,
            "可能感染途径(性接触)": row.possible_route_of_infection_sex,
            "可能感染途径(有偿供血)": row.possible_route_of_infection_blood_donation,
            "可能感染途径(不明)": row.possible_route_of_infection_other,
            "可能感染途径(母婴传播)": row.possible_route_of_infection_mact,
            "主诉": row.cardinal_symptom,
            "现病史": row.history_of_present_illness,
            "既往史": row.past_medical_history,
            "个人史": row.personal_history,
            "家族史": row.family_history,
            "婚姻史": row.marital_history,
            "艾滋病用药史(是否用药)": row.aids_medication_history_whether,
            "艾滋病用药史(类型)": row.aids_medication_history_type,
            "艾滋病用药史(药物名称)": row.aids_medication_history_drug_name,
            "艾滋病用药史(药物时间)": row.aids_medication_history_drug_date,
            "艾滋病用药史(用药剂量)": row.aids_medication_history_dose,
            "T(体温)": row.temprature,
            "R(呼吸)": row.respiration,
            "P(脉搏)": row.pulse,
            "BP(血压)": row.blood_pressure,
            "一般情况(形体)": row.physique,
            "营养": row.nourishment,
            "神志": row.consciousness,
            "皮肤(皮疹、出血点、紫癜、KS部位等)": row.skin_condition,
            "黏膜": row.mucosa,
            "头颈部(淋巴结肿大)": row.head_and_neck_enlarged_lymph_nodes,
            "腋下(淋巴结肿大)": row.underarm_enlarged_lymph_nodes,
            "腹股沟(淋巴结肿大)": row.groin_enlarged_lymph_nodes,
            "胸部(包括心肺)": row.chest_including_heart_and_lung,
            "腹部(包括肝脾)": row.abdomen_including_liver_and_spleen,
            "四肢": row.limbs,
            "舌象": row.tongue_image,
            "脉象": row.pulse_pattern,
            "诊断": row.diagnosis,
            "其他疾病": row.other_diseases,
            "中医辨证分型": row.tcm_sdac,
            "中医辨证分型治疗方案": row.tcm_sdac_tre,
            "目前合并疾病有无": row.present_comorbidity_st,
            "目前合并疾病是否存在(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_st,
            "目前合并疾病诊断日期(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_date,
            "目前合并疾病用药名称(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_name,
            "目前合并疾病剂量(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_dose,
            "目前合并疾病开始日期(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_start,
            "目前合并疾病结束日期(肺孢子虫肺炎)": row.present_comorbidity_pneumocystis_carinii_pneumonia_end,
            "目前合并疾病是否存在(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_st,
            "目前合并疾病诊断日期(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_date,
            "目前合并疾病用药名称(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_name,
            "目前合并疾病剂量(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_dose,
            "目前合并疾病开始日期(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_start,
            "目前合并疾病结束日期(卡波西肉瘤)": row.present_comorbidity_kaposi_sarcoma_end,
            "目前合并疾病是否存在(结核)": row.present_comorbidity_concretion_st,
            "目前合并疾病诊断日期(结核)": row.present_comorbidity_concretion_date,
            "目前合并疾病用药名称(结核)": row.present_comorbidity_concretion_name,
            "目前合并疾病剂量(结核)": row.present_comorbidity_concretion_dose,
            "目前合并疾病开始日期(结核)": row.present_comorbidity_concretion_start,
            "目前合并疾病结束日期(结核)": row.present_comorbidity_concretion_end,
            "目前合并疾病是否存在(单纯疱疹)": row.present_comorbidity_herpes_simplex_st,
            "目前合并疾病诊断日期(单纯疱疹)": row.present_comorbidity_herpes_simplex_date,
            "目前合并疾病用药名称(单纯疱疹)": row.present_comorbidity_herpes_simplex_name,
            "目前合并疾病剂量(单纯疱疹)": row.present_comorbidity_herpes_simplex_dose,
            "目前合并疾病开始日期(单纯疱疹)": row.present_comorbidity_herpes_simplex_start,
            "目前合并疾病结束日期(单纯疱疹)": row.present_comorbidity_herpes_simplex_end,
            "目前合并疾病是否存在(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_st,
            "目前合并疾病诊断日期(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_date,
            "目前合并疾病用药名称(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_name,
            "目前合并疾病剂量(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_dose,
            "目前合并疾病开始日期(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_start,
            "目前合并疾病结束日期(隐球菌感染)": row.present_comorbidity_cryptococcal_infection_end,
            "目前合并疾病是否存在(乙肝)": row.present_comorbidity_hepatitis_b_st,
            "目前合并疾病诊断日期(乙肝)": row.present_comorbidity_hepatitis_b_date,
            "目前合并疾病用药名称(乙肝)": row.present_comorbidity_hepatitis_b_name,
            "目前合并疾病剂量(乙肝)": row.present_comorbidity_hepatitis_b_dose,
            "目前合并疾病开始日期(乙肝)": row.present_comorbidity_hepatitis_b_start,
            "目前合并疾病结束日期(乙肝)": row.present_comorbidity_hepatitis_b_end,
            "目前合并疾病是否存在(丙肝)": row.present_comorbidity_hepatitis_c_st,
            "目前合并疾病诊断日期(丙肝)": row.present_comorbidity_hepatitis_c_date,
            "目前合并疾病用药名称(丙肝)": row.present_comorbidity_hepatitis_c_name,
            "目前合并疾病剂量(丙肝)": row.present_comorbidity_hepatitis_c_dose,
            "目前合并疾病开始日期(丙肝)": row.present_comorbidity_hepatitis_c_start,
            "目前合并疾病结束日期(丙肝)": row.present_comorbidity_hepatitis_c_end,
            "目前合并疾病是否存在(淋病)": row.present_comorbidity_gonorrhoea_st,
            "目前合并疾病诊断日期(淋病)": row.present_comorbidity_gonorrhoea_date,
            "目前合并疾病用药名称(淋病)": row.present_comorbidity_gonorrhoea_name,
            "目前合并疾病剂量(淋病)": row.present_comorbidity_gonorrhoea_dose,
            "目前合并疾病开始日期(淋病)": row.present_comorbidity_gonorrhoea_start,
            "目前合并疾病结束日期(淋病)": row.present_comorbidity_gonorrhoea_end,
            "目前合并疾病是否存在(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_st,
            "目前合并疾病诊断日期(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_date,
            "目前合并疾病用药名称(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_name,
            "目前合并疾病剂量(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_dose,
            "目前合并疾病开始日期(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_start,
            "目前合并疾病结束日期(巨细胞病毒感染)": row.present_comorbidity_cytomegalovirus_infection_end,
            "目前合并疾病是否存在(其他)": row.present_comorbidity_other_st,
            "目前合并疾病疾病名称(其他)": row.present_comorbidity_other_disname,
            "目前合并疾病诊断日期(其他)": row.present_comorbidity_other_date,
            "目前合并疾病用药名称(其他)": row.present_comorbidity_other_name,
            "目前合并疾病剂量(其他)": row.present_comorbidity_other_dose,
            "目前合并疾病开始日期(其他)": row.present_comorbidity_other_start,
            "目前合并疾病结束日期(其他)": row.present_comorbidity_other_end,
            "体征积分辨证分型严重程度": row.tcm_sdac_severity,
            "治疗前主要体征_体重": row.pre_treatment_major_sign_weight,
            "治疗前主要症状积分_发热": row.pre_treatment_m_fever,
            "治疗前主要症状积分_咳嗽": row.pre_treatment_m_cough,
            "治疗前主要症状积分_乏力": row.pre_treatment_m_fatigue,
            "治疗前主要症状积分_纳呆": row.pre_treatment_m_anorexia,
            "治疗前主要症状积分_腹泻": row.pre_treatment_m_diarrhea,
            "治疗前主要症状积分_呕吐": row.pre_treatment_m_vomit,
            "治疗前次要症状积分_气短(胸闷)": row.pre_treatment_s_shortofbreath,
            "治疗前次要症状积分_自汗": row.pre_treatment_s_spontaneous_perspiration,
            "治疗前次要症状积分_盗汗": row.pre_treatment_s_night_sweat,
            "治疗前次要症状积分_恶心": row.pre_treatment_s_nausea,
            "治疗前次要症状积分_脱发": row.pre_treatment_s_alopecia,
            "治疗前次要症状积分_头痛": row.pre_treatment_s_headache,
            "治疗前次要症状积分_胸痛": row.pre_treatment_s_thoracodynia,
            "治疗前次要症状积分_腹痛": row.pre_treatment_s_celialgia,
            "治疗前次要症状积分_腹胀": row.pre_treatment_s_ventosity,
            "治疗前次要症状积分_肌肉痛": row.pre_treatment_s_myalgia,
            "治疗前次要症状积分_关节痛": row.pre_treatment_s_arthralgia,
            "治疗前次要症状积分_腰痛": row.pre_treatment_s_lumbago,
            "治疗前次要症状积分_皮肤瘙痒": row.pre_treatment_s_pruritus,
            "治疗前次要症状积分_月经失常": row.pre_treatment_s_menoxenia,
            "治疗前主要体征积分_皮疹": row.pre_treatment_major_sign_rash,
            "治疗前主要体征积分_黏膜溃疡": row.pre_treatment_major_sign_mucosal_ulcer,
            "治疗前主要体征积分_口糜": row.pre_treatment_major_sign_stomatitis,
            "治疗前主要体征积分_疱疹": row.pre_treatment_major_sign_herpes,
            "治疗前主要体征积分_卡西波肉瘤": row.pre_treatment_major_sign_kaposi_sarcoma,
            "治疗前主要体征积分_淋巴结肿大": row.pre_treatment_major_sign_lymphadenopathy,
            "治疗前实验室检查_WBC": row.pre_treatment_laboratory_examination_wbc,
            "治疗前实验室检查_WBC数值": row.pre_treatment_laboratory_examination_wbcnum,
            "治疗前实验室检查_Ly总数": row.pre_treatment_laboratory_examination_lyall,
            "治疗前实验室检查_Ly总数数值": row.pre_treatment_laboratory_examination_lyallnum,
            "治疗前实验室检查_Hb": row.pre_treatment_laboratory_examination_hb,
            "治疗前实验室检查_Hb数值": row.pre_treatment_laboratory_examination_hbnum,
            "治疗前实验室检查_Plat": row.pre_treatment_laboratory_examination_plat,
            "治疗前实验室检查_Plat数值": row.pre_treatment_laboratory_examination_platnum,
            "治疗前实验室检查_尿常规": row.pre_treatment_laboratory_examination_urinalysis,
            "治疗前实验室检查_尿常规数值": row.pre_treatment_laboratory_examination_urinalysisnum,
            "治疗前实验室检查_便常规": row.pre_treatment_laboratory_examination_stool_routine,
            "治疗前实验室检查_便常规数值": row.pre_treatment_laboratory_examination_stool_routinenum,
            "治疗前实验室检查_Cr": row.pre_treatment_laboratory_examination_cr,
            "治疗前实验室检查_Cr数值": row.pre_treatment_laboratory_examination_crnum,
            "治疗前实验室检查_Bun": row.pre_treatment_laboratory_examination_bun,
            "治疗前实验室检查_Bun数值": row.pre_treatment_laboratory_examination_bunnum,
            "治疗前实验室检查_ALT数值": row.pre_treatment_laboratory_examination_altnum,
            "治疗前实验室检查_ALT": row.pre_treatment_laboratory_examination_alt,
            "治疗前实验室检查_AST数值": row.pre_treatment_laboratory_examination_astnum,
            "治疗前实验室检查_AST": row.pre_treatment_laboratory_examination_ast,
            "治疗前实验室检查_病毒载量数值": row.pre_treatment_laboratory_examination_viral_loadnum,
            "治疗前实验室检查_病毒载量": row.pre_treatment_laboratory_examination_viral_load,
            "治疗前实验室检查_CD4数值": row.pre_treatment_laboratory_examination_cd4num,
            "治疗前实验室检查_CD4": row.pre_treatment_laboratory_examination_cd4,
            "治疗前实验室检查_CD8数值": row.pre_treatment_laboratory_examination_cd8num,
            "治疗前实验室检查_CD8": row.pre_treatment_laboratory_examination_cd8,
            "治疗前实验室检查_CD4/CD8数值": row.pre_treatment_laboratory_examination_cd4_cd8num,
            "治疗前实验室检查_CD4/CD8": row.pre_treatment_laboratory_examination_cd4_cd8,
            "治疗前实验室检查_CD3数值": row.pre_treatment_laboratory_examination_cd3num,
            "治疗前实验室检查_CD3": row.pre_treatment_laboratory_examination_cd3,
            "治疗前实验室检查_EKG数值": row.pre_treatment_laboratory_examination_ekgnum,
            "治疗前实验室检查_EKG": row.pre_treatment_laboratory_examination_ekg,
            "治疗前实验室检查_X线数值": row.pre_treatment_laboratory_examination_xnum,
            "治疗前实验室检查_X线": row.pre_treatment_laboratory_examination_x,
            "治疗前实验室检查_其他数值": row.pre_treatment_laboratory_examination_othernum,
            "治疗前实验室检查_其他": row.pre_treatment_laboratory_examination_other,
            "治疗前总积分": row.pre_treatment_total_score,
            "治疗前本月感冒次数": row.pre_treatment_m_number_of_colds,
            "治疗前卡洛斯基积分": row.pre_treatment_karolski_integral,
            "治疗前本月主诉": row.pre_treatment_chief_suit_of_the_month,
            "舌象(治疗前)": row.pre_treatment_tongue_image,
            "脉象(治疗前)": row.pre_treatment_pulse_pattern,
            "中医辨证分型(治疗前)": row.pre_treatment_tcm_sdac,
            "药物(治疗前)": row.pre_treatment_medicine,
            "医师签名(治疗前)": row.pre_treatment_physician_signature,
            "是否同时服用HAAART(治疗前)": row.pre_treatment_haaart_st,
            "同时服用HAAART时间(治疗前)": row.pre_treatment_haaart_date,
            "日期(治疗前)": row.pre_treatment_date,
            "您感到疲乏无力吗？": row.pro_1,
            "您乏力严重程度如何？": row.pro_2,
            "您有气短吗？": row.pro_3,
            "您的气短严重吗？": row.pro_4,
            "您感觉比一般人容易出汗吗？": row.pro_5,
            "您有疼痛吗?(泛指头痛、关节痛、腰背痛、四肢痛等，有一项即可)": row.pro_6,
            "您感到发热吗？(包括体温超过正常、或体温正常但自觉身体发热)": row.pro_7,
            "您有过感冒吗？": row.pro_8,
            "您感冒程度重不重？": row.pro_9,
            "您有皮肤瘙痒吗？": row.pro_10,
            "您有皮疹吗？": row.pro_11,
            "您长口疮吗？": row.pro_12,
            "您口疮严重程度如何？": row.pro_13,
            "您有咳嗽吗？": row.pro_14,
            "您有咯痰吗？": row.pro_15,
            "您有气喘吗？": row.pro_16,
            "您感到头晕吗？": row.pro_17,
            "您感到心慌吗？": row.pro_18,
            "您咽东西时感到疼痛吗？": row.pro_19,
            "您肚子疼吗？": row.pro_20,
            "您肚子胀吗？": row.pro_21,
            "您肚子胀严重程度如何？": row.pro_22,
            "您有腹泻吗？": row.pro_23,
            "您腹泻严重程度如何？": row.pro_24,
            "您大便干燥吗？": row.pro_25,
            "您有恶心吗？": row.pro_26,
            "您有呕吐吗？": row.pro_27,
            "您感到腿脚麻木吗？": row.pro_28,
            "您心情愉快吗？": row.pro_29,
            "您容易发火吗？": row.pro_30,
            "您感到忧虑吗？": row.pro_31,
            "您在乎别人说您是艾滋病患者吗？": row.pro_32,
            "您有睡不着的情形吗？": row.pro_33,
            "您好忘事吗？": row.pro_34,
            "您吃东西有胃口吗？": row.pro_35,
            "您的饭量好吗？": row.pro_36,
            "您生活能自理吗？": row.pro_37,
            "您能干点活吗？（指日常家务，工作等事务）": row.pro_38,
            "您能像以前那样持续干活吗？": row.pro_39,
            "患病影响了您的性生活能力吗？（单身者可不回答）": row.pro_40,
            "总的来说，您感觉身体状况大不如前吗？": row.pro_41,
            "您对目前治疗效果满意吗？（未治疗者不作答）": row.pro_42,
            "核查医生签名": row.pro_physician_signature,
            "填写日期": row.pro_date,
            "(G1)您怎么评价您的生活质量？": row.sczl_1,
            "(G4)您对自己的健康状况满意吗？": row.sczl_2,
            "(F1.4)您觉得疼痛在多大程度上妨碍您要去做的事情？": row.sczl_3,
            "(F50.1)您在多大程度上为HIV感染所带来的身体不适所困惑？": row.sczl_4,
            "(F11.3)您对医疗服务的依赖程度如何？": row.sczl_5,
            "(F4.1)您热爱生活的程度如何？": row.sczl_6,
            "(F24.2)您觉得您的生活有意义吗？": row.sczl_7,
            "(F52.2)您因为别人指责您是HIV患者而困扰吗？": row.sczl_8,
            "(F53.4)您对自己的未来感到恐惧吗？": row.sczl_9,
            "(F54.1)您对死亡的担忧程度如何？": row.sczl_10,
            "(F5.3)您能集中注意力的程度如何？": row.sczl_11,
            "(F16.1)日常生活中您的安全感如何？": row.sczl_12,
            "(F22.1)您周围的环境好吗？": row.sczl_13,
            "(F2.1)您在日常生活中您的精力充沛吗？": row.sczl_14,
            "(F7.1)您能接受自己的体型吗？": row.sczl_15,
            "(F18.1)您的钱能够满足您的需求吗？": row.sczl_16,
            "(F51.1)您觉得在多大程度上能够被熟人所接受或认可？": row.sczl_17,
            "(F20.1)您在日常生活中容易得到所需要的信息吗？": row.sczl_18,
            "(F21.1)您进行休闲活动的机会有多少？": row.sczl_19,
            "(F9.1)您的身体活动能力怎样？": row.sczl_20,
            "(F3.3)您对自己的睡眠满意吗？": row.sczl_21,
            "(F10.3)您对自己处理日常事情的能力满意吗？": row.sczl_22,
            "(F12.4)您对自己工作的能力满意吗？": row.sczl_23,
            "(F6.3)您对自己满意吗？": row.sczl_24,
            "(F13.3)您对自己的人际关系满意吗？": row.sczl_25,
            "(F15.3)您对自己的性生活满意吗？": row.sczl_26,
            "(F14.4)您对从朋友那得到的帮助满意吗？": row.sczl_27,
            "(F17.3)您对自己的居住环境满意吗？": row.sczl_28,
            "(F19.3)您对得到卫生保健服务的方便程度满意吗？": row.sczl_29,
            "(F23.3)您对自己的交通状况满意吗？": row.sczl_30,
            "(F8.1)您经常有消极情绪吗？（如情绪低落，绝望、焦虑、压抑）": row.sczl_31,
            "有其他人帮助您填写本表吗？": row.sczl_help_st,
            "生存质量表核查医生签名": row.sczl_physician_signature,
            "生存质量表填写日期": row.sczl_date,


          }));
        } else {
          this.fvrpatientData = []; // 如果没有数据，设置为空数组
          this.$message.warning("未获取到患者数据");
        }
      }).catch(err => {
        this.$message.error("获取数据失败");
      });

      //获取病人复诊数据
      this.$request.get("/patientagr/pribyidc/" + this.patientidc).then(res => {
        this.patientData = res.data;
      })
    },
    // 全选
    selectAll() {
      this.$refs.patientTable.toggleAllSelection(true);
    },
    // 取消全选
    clearSelection() {
      this.$refs.patientTable.clearSelection();
    },
    // 提取选中列数据
    extractSelectedColumns() {
      if (this.selectedRows.length === 0) {
        this.$message.warning("请先选择数据");
        return;
      }

      // // 提取选中行的数据到新数组
      // this.extractedData = this.selectedRows.map((row) => ({
      //   姓名: row.name,
      //   年龄: row.age,
      //   身份证: row.idCard,
      //   初诊复诊: row.identification_card,
      // }));
      // 提取选中行的数据到新数组
      this.extractedData = this.selectedRows.map((row) => ({
        "复诊编码": row.agr_id,
        "初诊编码": row.fvr_id,
        "身份证号": row.identification_card,
        "姓名": row.name,
        "年龄": row.age,
        "性别": row.gender,
        "创建人": row.created_by,
        "创建时间": row.created_time,
        "体重": row.weight,
        "用药后第几个月的体征积分": row.count,
        "是否脱落": row.falls_st,
        "脱落原因": row.falls_reason,
        "是否死亡": row.death_st,
        "死亡原因": row.death_reason,
        "死亡时间": row.death_time,
        "体征积分辨证分型严重程度": row.tcm_sdac_severity,
        "主要症状积分_发热": row.m_fever,
        "主要症状积分_咳嗽": row.m_cough,
        "主要症状积分_乏力": row.m_fatigue,
        "主要症状积分_纳呆": row.m_anorexia,
        "主要症状积分_腹泻": row.m_diarrhea,
        "主要症状积分_呕吐": row.m_vomit,
        "次要症状积分_气短(胸闷)": row.s_shortofbreath,
        "次要症状积分_自汗": row.s_spontaneous_perspiration,
        "次要症状积分_盗汗": row.s_night_sweat,
        "次要症状积分_恶心": row.s_nausea,
        "次要症状积分_脱发": row.s_alopecia,
        "次要症状积分_头痛": row.s_headache,
        "次要症状积分_胸痛": row.s_thoracodynia,
        "次要症状积分_腹痛": row.s_celialgia,
        "次要症状积分_腹胀": row.s_ventosity,
        "次要症状积分_肌肉痛": row.s_myalgia,
        "次要症状积分_关节痛": row.s_arthralgia,
        "次要症状积分_腰痛": row.s_lumbago,
        "次要症状积分_皮肤瘙痒": row.s_pruritus,
        "次要症状积分_月经失常": row.s_menoxenia,
        "主要体征积分_皮疹": row.major_sign_rash,
        "主要体征积分_黏膜溃疡": row.major_sign_mucosal_ulcer,
        "主要体征积分_口糜": row.major_sign_stomatitis,
        "主要体征积分_疱疹": row.major_sign_herpes,
        "主要体征积分_卡西波肉瘤": row.major_sign_kaposi_sarcoma,
        "主要体征积分_淋巴结肿大": row.major_sign_lymphadenopathy,
        "实验室检查_WBC数值": row.laboratory_examination_wbcnum,
        "实验室检查_WBC": row.laboratory_examination_wbc,
        "实验室检查_Ly总数数值": row.laboratory_examination_lyallnum,
        "实验室检查_Ly总数": row.laboratory_examination_lyall,
        "实验室检查_Hb数值": row.laboratory_examination_hbnum,
        "实验室检查_Hb": row.laboratory_examination_hb,
        "实验室检查_Plat": row.laboratory_examination_plat,
        "实验室检查_Plat数值": row.laboratory_examination_platnum,
        "实验室检查_尿常规数值": row.laboratory_examination_urinalysisnum,
        "实验室检查_尿常规": row.laboratory_examination_urinalysis,
        "实验室检查_便常规数值": row.laboratory_examination_stool_routinenum,
        "实验室检查_便常规": row.laboratory_examination_stool_routine,
        "实验室检查_Cr数值": row.laboratory_examination_crnum,
        "实验室检查_Cr": row.laboratory_examination_cr,
        "实验室检查_Bun数值": row.laboratory_examination_bunnum,
        "实验室检查_Bun": row.laboratory_examination_bun,
        "实验室检查_ALT数值": row.laboratory_examination_altnum,
        "实验室检查_ALT": row.laboratory_examination_alt,
        "实验室检查_AST数值": row.laboratory_examination_astnum,
        "实验室检查_AST": row.laboratory_examination_ast,
        "实验室检查_病毒载量数值": row.laboratory_examination_viral_loadnum,
        "实验室检查_病毒载量": row.laboratory_examination_viral_load,
        "实验室检查_CD4数值": row.laboratory_examination_cd4num,
        "实验室检查_CD4": row.laboratory_examination_cd4,
        "实验室检查_CD8数值": row.laboratory_examination_cd8num,
        "实验室检查_CD8": row.laboratory_examination_cd8,
        "实验室检查_CD4/CD8数值": row.laboratory_examination_cd4_cd8num,
        "实验室检查_CD4/CD8": row.laboratory_examination_cd4_cd8,
        "实验室检查_CD3数值": row.laboratory_examination_cd3num,
        "实验室检查_CD3": row.laboratory_examination_cd3,
        "实验室检查_EKG数值": row.laboratory_examination_ekgnum,
        "实验室检查_EKG": row.laboratory_examination_ekg,
        "实验室检查_X线数值": row.laboratory_examination_xnum,
        "实验室检查_X线": row.laboratory_examination_x,
        "实验室检查_其他检查数值": row.laboratory_examination_othernum,
        "实验室检查_其他检查": row.laboratory_examination_other,
        "总积分": row.total_score,
        "本月感冒次数": row.m_number_of_colds,
        "卡洛斯基积分": row.karolski_integral,
        "本月主诉": row.chief_suit_of_the_month,
        "舌象": row.tongue_image,
        "脉象": row.pulse_pattern,
        "中医辨证分型": row.tcm_sdac,
        "中医辨证分型治疗方案": row.tcm_sdac_tre,
        "药物": row.medicine,
        "医师签名": row.physician_signature,
        "日期": row.jf_date,
        "您感到疲乏无力吗？": row.pro_1,
        "您乏力严重程度如何？": row.pro_2,
        "您有气短吗？": row.pro_3,
        "您的气短严重吗？": row.pro_4,
        "您感觉比一般人容易出汗吗？": row.pro_5,
        "您有疼痛吗?(泛指头痛、关节痛、腰背痛、四肢痛等，有一项即可)": row.pro_6,
        "您感到发热吗？(包括体温超过正常、或体温正常但自觉身体发热)": row.pro_7,
        "您有过感冒吗？": row.pro_8,
        "您感冒程度重不重？": row.pro_9,
        "您有皮肤瘙痒吗？": row.pro_10,
        "您有皮疹吗？": row.pro_11,
        "您长口疮吗？": row.pro_12,
        "您口疮严重程度如何？": row.pro_13,
        "您有咳嗽吗？": row.pro_14,
        "您有咯痰吗？": row.pro_15,
        "您有气喘吗？": row.pro_16,
        "您感到头晕吗？": row.pro_17,
        "您感到心慌吗？": row.pro_18,
        "您咽东西时感到疼痛吗？": row.pro_19,
        "您肚子疼吗？": row.pro_20,
        "您肚子胀吗？": row.pro_21,
        "您肚子胀严重程度如何？": row.pro_22,
        "您有腹泻吗？": row.pro_23,
        "您腹泻严重程度如何？": row.pro_24,
        "您大便干燥吗？": row.pro_25,
        "您有恶心吗？": row.pro_26,
        "您有呕吐吗？": row.pro_27,
        "您感到腿脚麻木吗？": row.pro_28,
        "您心情愉快吗？": row.pro_29,
        "您容易发火吗？": row.pro_30,
        "您感到忧虑吗？": row.pro_31,
        "您在乎别人说您是艾滋病患者吗？": row.pro_32,
        "您有睡不着的情形吗？": row.pro_33,
        "您好忘事吗？": row.pro_34,
        "您吃东西有胃口吗？": row.pro_35,
        "您的饭量好吗？": row.pro_36,
        "您生活能自理吗？": row.pro_37,
        "您能干点活吗？（指日常家务，工作等事务）": row.pro_38,
        "您能像以前那样持续干活吗？": row.pro_39,
        "患病影响了您的性生活能力吗？（单身者可不回答）": row.pro_40,
        "总的来说，您感觉身体状况大不如前吗？": row.pro_41,
        "您对目前治疗效果满意吗？（未治疗者不作答）": row.pro_42,
        "核查医生签名": row.pro_physician_signature,
        "填写日期": row.pro_date,
        "(G1)您怎么评价您的生活质量？": row.sczl_1,
        "(G4)您对自己的健康状况满意吗？": row.sczl_2,
        "(F1.4)您觉得疼痛在多大程度上妨碍您要去做的事情？": row.sczl_3,
        "(F50.1)您在多大程度上为HIV感染所带来的身体不适所困惑？": row.sczl_4,
        "(F11.3)您对医疗服务的依赖程度如何？": row.sczl_5,
        "(F4.1)您热爱生活的程度如何？": row.sczl_6,
        "(F24.2)您觉得您的生活有意义吗？": row.sczl_7,
        "(F52.2)您因为别人指责您是HIV患者而困扰吗？": row.sczl_8,
        "(F53.4)您对自己的未来感到恐惧吗？": row.sczl_9,
        "(F54.1)您对死亡的担忧程度如何？": row.sczl_10,
        "(F5.3)您能集中注意力的程度如何？": row.sczl_11,
        "(F16.1)日常生活中您的安全感如何？": row.sczl_12,
        "(F22.1)您周围的环境好吗？": row.sczl_13,
        "(F2.1)您在日常生活中您的精力充沛吗？": row.sczl_14,
        "(F7.1)您能接受自己的体型吗？": row.sczl_15,
        "(F18.1)您的钱能够满足您的需求吗？": row.sczl_16,
        "(F51.1)您觉得在多大程度上能够被熟人所接受或认可？": row.sczl_17,
        "(F20.1)您在日常生活中容易得到所需要的信息吗？": row.sczl_18,
        "(F21.1)您进行休闲活动的机会有多少？": row.sczl_19,
        "(F9.1)您的身体活动能力怎样？": row.sczl_20,
        "(F3.3)您对自己的睡眠满意吗？": row.sczl_21,
        "(F10.3)您对自己处理日常事情的能力满意吗？": row.sczl_22,
        "(F12.4)您对自己工作的能力满意吗？": row.sczl_23,
        "(F6.3)您对自己满意吗？": row.sczl_24,
        "(F13.3)您对自己的人际关系满意吗？": row.sczl_25,
        "(F15.3)您对自己的性生活满意吗？": row.sczl_26,
        "(F14.4)您对从朋友那得到的帮助满意吗？": row.sczl_27,
        "(F17.3)您对自己的居住环境满意吗？": row.sczl_28,
        "(F19.3)您对得到卫生保健服务的方便程度满意吗？": row.sczl_29,
        "(F23.3)您对自己的交通状况满意吗？": row.sczl_30,
        "(F8.1)您经常有消极情绪吗？（如情绪低落，绝望、焦虑、压抑）": row.sczl_31,
        "有其他人帮助您填写本表吗？": row.sczl_help_st,
        "生存质量表核查医生签名": row.sczl_physician_signature,
        "生存质量表填写日期": row.sczl_date,
      }));


      this.$message.success("选中列数据已提取！");
    },
    // 监听选择变化
    handleSelectionChange(val) {
      this.selectedRows = val;
    },
  }
};
</script>

<style scoped>
</style>
