<template>
  <div>
    <el-upload
        action=""
        :before-upload="handleBeforeUpload"
        :on-change="handleChange"
        style="display: inline-block"
        :show-file-list="false">
      <el-button type="primary">点击上传Excel文件</el-button>

    </el-upload>
    <el-button type="success" style="margin-left: 30px" @click="savetable()">保存数据</el-button>
    <el-table
        v-if="headers.length && data.length"
        :data="formattedData"
        style="width: 100%; margin-top: 20px"
        border
    >
      <el-table-column
          v-for="(header, index) in headers"
          :key="index"
          :label="header"
          :prop="header"
      >
      </el-table-column>
    </el-table>
  </div>
</template>

<script>
import * as XLSX from 'xlsx';
import axios from 'axios';

export default {
  data() {
    return {
      headers: [],
      data: [],
      //fvr与agr表中全部字段都拿来了，防止后面有需要
      patientdatefvr: {
        fvr_id: "", // 初诊编码
        name: "", // 病人姓名
        created_by: "", // 创建人
        created_time: "", // 创建时间
        gender: "", // 性别
        age: "", // 年龄
        birthday: "", // 出生日期
        nation: "", // 民族
        marital_status: "", // 婚况
        occupation: "", // 职业
        educational_level: "", // 文化程度
        telephone: "", // 电话
        email: "", // 邮箱
        medical_history_provider: "", // 病史提供人
        identification_card: "", // 身份证号
        mailing_address: "", // 通讯地址
        postal_code: "", // 邮编
        first_visit_time: "", // 初诊时间
        hiv_antibody_diagnosis: "", // HIV抗体诊断
        detection_time: "", // 检出时间
        possible_time_of_infection: "", // 可能感染时间
        possible_route_of_infection_blood_transfusion: "", // 可能感染途径(输血)
        possible_route_of_infection_drugs: "", // 可能感染途径(吸毒)
        possible_route_of_infection_sex: "", // 可能感染途径(性接触)
        possible_route_of_infection_blood_donation: "", // 可能感染途径(有偿供血)
        possible_route_of_infection_other: "", // 可能感染途径(不明)
        possible_route_of_infection_mact: "", // 可能感染途径(母婴传播)
        cardinal_symptom: "", // 主诉
        history_of_present_illness: "", // 现病史
        past_medical_history: "", // 既往史
        personal_history: "", // 个人史
        family_history: "", // 家族史
        marital_history: "", // 婚姻史
        aids_medication_history_whether: "", // 艾滋病用药史(是否用药)
        aids_medication_history_type: "", // 艾滋病用药史(类型)
        aids_medication_history_drug_name: "", // 艾滋病用药史(药物名称)
        aids_medication_history_drug_date: "", // 艾滋病用药史(药物时间)
        aids_medication_history_dose: "", // 艾滋病用药史(用药剂量)
        temprature: "", // T(体温)
        respiration: "", // R(呼吸)
        pulse: "", // P(脉搏)
        blood_pressure: "", // BP(血压)
        physique: "", // 一般情况(形体)
        nourishment: "", // 营养
        consciousness: "", // 神志
        skin_condition: "", // 皮肤(皮疹、出血点、紫癜、KS部位等)
        mucosa: "", // 黏膜
        head_and_neck_enlarged_lymph_nodes: "", // 头颈部(淋巴结肿大)
        underarm_enlarged_lymph_nodes: "", // 腋下(淋巴结肿大)
        groin_enlarged_lymph_nodes: "", // 腹股沟(淋巴结肿大)
        chest_including_heart_and_lung: "", // 胸部(包括心肺)
        abdomen_including_liver_and_spleen: "", // 腹部(包括肝脾)
        limbs: "", // 四肢
        tongue_image: "", // 舌象
        pulse_pattern: "", // 脉象
        diagnosis: "", // 诊断
        other_diseases: "", // 其他疾病
        tcm_sdac: "", // 中医辨证分型
        tcm_sdac_tre: "", // 中医辨证分型治疗方案
        present_comorbidity_st: "", // 目前合并疾病有无
        present_comorbidity_pneumocystis_carinii_pneumonia_st: "", // 目前合并疾病是否存在(肺孢子虫肺炎)
        present_comorbidity_pneumocystis_carinii_pneumonia_date: "", // 目前合并疾病诊断日期(肺孢子虫肺炎)
        present_comorbidity_pneumocystis_carinii_pneumonia_name: "", // 目前合并疾病用药名称(肺孢子虫肺炎)
        present_comorbidity_pneumocystis_carinii_pneumonia_dose: "", // 目前合并疾病剂量(肺孢子虫肺炎)
        present_comorbidity_pneumocystis_carinii_pneumonia_start: "", // 目前合并疾病开始日期(肺孢子虫肺炎)
        present_comorbidity_pneumocystis_carinii_pneumonia_end: "", // 目前合并疾病结束日期(肺孢子虫肺炎)
        present_comorbidity_kaposi_sarcoma_st: "", // 目前合并疾病是否存在(卡波西肉瘤)
        present_comorbidity_kaposi_sarcoma_date: "", // 目前合并疾病诊断日期(卡波西肉瘤)
        present_comorbidity_kaposi_sarcoma_name: "", // 目前合并疾病用药名称(卡波西肉瘤)
        present_comorbidity_kaposi_sarcoma_dose: "", // 目前合并疾病剂量(卡波西肉瘤)
        present_comorbidity_kaposi_sarcoma_start: "", // 目前合并疾病开始日期(卡波西肉瘤)
        present_comorbidity_kaposi_sarcoma_end: "", // 目前合并疾病结束日期(卡波西肉瘤)
        present_comorbidity_concretion_st: "", // 目前合并疾病是否存在(结核)
        present_comorbidity_concretion_date: "", // 目前合并疾病诊断日期(结核)
        present_comorbidity_concretion_name: "", // 目前合并疾病用药名称(结核)
        present_comorbidity_concretion_dose: "", // 目前合并疾病剂量(结核)
        present_comorbidity_concretion_start: "", // 目前合并疾病开始日期(结核)
        present_comorbidity_concretion_end: "", // 目前合并疾病结束日期(结核)
        present_comorbidity_herpes_simplex_st: "", // 目前合并疾病是否存在(单纯疱疹)
        present_comorbidity_herpes_simplex_date: "", // 目前合并疾病诊断日期(单纯疱疹)
        present_comorbidity_herpes_simplex_name: "", // 目前合并疾病用药名称(单纯疱疹)
        present_comorbidity_herpes_simplex_dose: "", // 目前合并疾病剂量(单纯疱疹)
        present_comorbidity_herpes_simplex_start: "", // 目前合并疾病开始日期(单纯疱疹)
        present_comorbidity_herpes_simplex_end: "", // 目前合并疾病结束日期(单纯疱疹)
        present_comorbidity_cryptococcal_infection_st: "", // 目前合并疾病是否存在(隐球菌感染)
        present_comorbidity_cryptococcal_infection_date: "", // 目前合并疾病诊断日期(隐球菌感染)
        present_comorbidity_cryptococcal_infection_name: "", // 目前合并疾病用药名称(隐球菌感染)
        present_comorbidity_cryptococcal_infection_dose: "", // 目前合并疾病剂量(隐球菌感染)
        present_comorbidity_cryptococcal_infection_start: "", // 目前合并疾病开始日期(隐球菌感染)
        present_comorbidity_cryptococcal_infection_end: "", // 目前合并疾病结束日期(隐球菌感染)
        present_comorbidity_hepatitis_b_st: "", // 目前合并疾病是否存在(乙肝)
        present_comorbidity_hepatitis_b_date: "", // 目前合并疾病诊断日期(乙肝)
        present_comorbidity_hepatitis_b_name: "", // 目前合并疾病用药名称(乙肝)
        present_comorbidity_hepatitis_b_dose: "", // 目前合并疾病剂量(乙肝)
        present_comorbidity_hepatitis_b_start: "", // 目前合并疾病开始日期(乙肝)
        present_comorbidity_hepatitis_b_end: "", // 目前合并疾病结束日期(乙肝)
        present_comorbidity_hepatitis_c_st: "", // 目前合并疾病是否存在(丙肝)
        present_comorbidity_hepatitis_c_date: "", // 目前合并疾病诊断日期(丙肝)
        present_comorbidity_hepatitis_c_name: "", // 目前合并疾病用药名称(丙肝)
        present_comorbidity_hepatitis_c_dose: "", // 目前合并疾病剂量(丙肝)
        present_comorbidity_hepatitis_c_start: "", // 目前合并疾病开始日期(丙肝)
        present_comorbidity_hepatitis_c_end: "", // 目前合并疾病结束日期(丙肝)
        present_comorbidity_gonorrhoea_st: "", // 目前合并疾病是否存在(淋病)
        present_comorbidity_gonorrhoea_date: "", // 目前合并疾病诊断日期(淋病)
        present_comorbidity_gonorrhoea_name: "", // 目前合并疾病用药名称(淋病)
        present_comorbidity_gonorrhoea_dose: "", // 目前合并疾病剂量(淋病)
        present_comorbidity_gonorrhoea_start: "", // 目前合并疾病开始日期(淋病)
        present_comorbidity_gonorrhoea_end: "", // 目前合并疾病结束日期(淋病)
        present_comorbidity_cytomegalovirus_infection_st: "", // 目前合并疾病是否存在(巨细胞病毒感染)
        present_comorbidity_cytomegalovirus_infection_date: "", // 目前合并疾病诊断日期(巨细胞病毒感染)
        present_comorbidity_cytomegalovirus_infection_name: "", // 目前合并疾病用药名称(巨细胞病毒感染)
        present_comorbidity_cytomegalovirus_infection_dose: "", // 目前合并疾病剂量(巨细胞病毒感染)
        present_comorbidity_cytomegalovirus_infection_start: "", // 目前合并疾病开始日期(巨细胞病毒感染)
        present_comorbidity_cytomegalovirus_infection_end: "", // 目前合并疾病结束日期(巨细胞病毒感染)
        present_comorbidity_other_st: "", // 目前合并疾病是否存在(其他)
        present_comorbidity_other_disname: "", // 目前合并疾病疾病名称(其他)
        present_comorbidity_other_date: "", // 目前合并疾病诊断日期(其他)
        present_comorbidity_other_name: "", // 目前合并疾病用药名称(其他)
        present_comorbidity_other_dose: "", // 目前合并疾病剂量(其他)
        present_comorbidity_other_start: "", // 目前合并疾病开始日期(其他)
        present_comorbidity_other_end: "", // 目前合并疾病结束日期(其他)
        tcm_sdac_severity: "", // 体征积分辨证分型严重程度
        pre_treatment_major_sign_weight: "", // 治疗前主要体征_体重
        pre_treatment_m_fever: "", // 治疗前主要症状积分_发热
        pre_treatment_m_cough: "", // 治疗前主要症状积分_咳嗽
        pre_treatment_m_fatigue: "", // 治疗前主要症状积分_乏力
        pre_treatment_m_anorexia: "", // 治疗前主要症状积分_纳呆
        pre_treatment_m_diarrhea: "", // 治疗前主要症状积分_腹泻
        pre_treatment_m_vomit: "", // 治疗前主要症状积分_呕吐
        pre_treatment_s_shortofbreath: "", // 治疗前次要症状积分_气短(胸闷)
        pre_treatment_s_spontaneous_perspiration: "", // 治疗前次要症状积分_自汗
        pre_treatment_s_night_sweat: "", // 治疗前次要症状积分_盗汗
        pre_treatment_s_nausea: "", // 治疗前次要症状积分_恶心
        pre_treatment_s_alopecia: "", // 治疗前次要症状积分_脱发
        pre_treatment_s_headache: "", // 治疗前次要症状积分_头痛
        pre_treatment_s_thoracodynia: "", // 治疗前次要症状积分_胸痛
        pre_treatment_s_celialgia: "", // 治疗前次要症状积分_腹痛
        pre_treatment_s_ventosity: "", // 治疗前次要症状积分_腹胀
        pre_treatment_s_myalgia: "", // 治疗前次要症状积分_肌肉痛
        pre_treatment_s_arthralgia: "", // 治疗前次要症状积分_关节痛
        pre_treatment_s_lumbago: "", // 治疗前次要症状积分_腰痛
        pre_treatment_s_pruritus: "", // 治疗前次要症状积分_皮肤瘙痒
        pre_treatment_s_menoxenia: "", // 治疗前次要症状积分_月经失常
        pre_treatment_major_sign_rash: "", // 治疗前主要体征积分_皮疹
        pre_treatment_major_sign_mucosal_ulcer: "", // 治疗前主要体征积分_黏膜溃疡
        pre_treatment_major_sign_stomatitis: "", // 治疗前主要体征积分_口糜
        pre_treatment_major_sign_herpes: "", // 治疗前主要体征积分_疱疹
        pre_treatment_major_sign_kaposi_sarcoma: "", // 治疗前主要体征积分_卡西波肉瘤
        pre_treatment_major_sign_lymphadenopathy: "", // 治疗前主要体征积分_淋巴结肿大
        pre_treatment_laboratory_examination_wbc: "", // 治疗前实验室检查_WBC
        pre_treatment_laboratory_examination_wbcnum: "", // 治疗前实验室检查_WBC数值
        pre_treatment_laboratory_examination_lyall: "", // 治疗前实验室检查_Ly总数
        pre_treatment_laboratory_examination_lyallnum: "", // 治疗前实验室检查_Ly总数数值
        pre_treatment_laboratory_examination_hb: "", // 治疗前实验室检查_Hb
        pre_treatment_laboratory_examination_hbnum: "", // 治疗前实验室检查_Hb数值
        pre_treatment_laboratory_examination_plat: "", // 治疗前实验室检查_Plat
        pre_treatment_laboratory_examination_platnum: "", // 治疗前实验室检查_Plat数值
        pre_treatment_laboratory_examination_urinalysis: "", // 治疗前实验室检查_尿常规
        pre_treatment_laboratory_examination_urinalysisnum: "", // 治疗前实验室检查_尿常规数值
        pre_treatment_laboratory_examination_stool_routine: "", // 治疗前实验室检查_便常规
        pre_treatment_laboratory_examination_stool_routinenum: "", // 治疗前实验室检查_便常规数值
        pre_treatment_laboratory_examination_cr: "", // 治疗前实验室检查_Cr
        pre_treatment_laboratory_examination_crnum: "", // 治疗前实验室检查_Cr数值
        pre_treatment_laboratory_examination_bun: "", // 治疗前实验室检查_Bun
        pre_treatment_laboratory_examination_bunnum: "", // 治疗前实验室检查_Bun数值
        pre_treatment_laboratory_examination_altnum: "", // 治疗前实验室检查_ALT数值
        pre_treatment_laboratory_examination_alt: "", // 治疗前实验室检查_ALT
        pre_treatment_laboratory_examination_astnum: "", // 治疗前实验室检查_AST数值
        pre_treatment_laboratory_examination_ast: "", // 治疗前实验室检查_AST
        pre_treatment_laboratory_examination_viral_loadnum: "", // 治疗前实验室检查_病毒载量数值
        pre_treatment_laboratory_examination_viral_load: "", // 治疗前实验室检查_病毒载量
        pre_treatment_laboratory_examination_cd4num: "", // 治疗前实验室检查_CD4数值
        pre_treatment_laboratory_examination_cd4: "", // 治疗前实验室检查_CD4
        pre_treatment_laboratory_examination_cd8num: "", // 治疗前实验室检查_CD8数值
        pre_treatment_laboratory_examination_cd8: "", // 治疗前实验室检查_CD8
        pre_treatment_laboratory_examination_cd4_cd8num: "", // 治疗前实验室检查_CD4/CD8数值
        pre_treatment_laboratory_examination_cd4_cd8: "", // 治疗前实验室检查_CD4/CD8
        pre_treatment_laboratory_examination_cd3num: "", // 治疗前实验室检查_CD3数值
        pre_treatment_laboratory_examination_cd3: "", // 治疗前实验室检查_CD3
        pre_treatment_laboratory_examination_ekgnum: "", // 治疗前实验室检查_EKG数值
        pre_treatment_laboratory_examination_ekg: "", // 治疗前实验室检查_EKG
        pre_treatment_laboratory_examination_xnum: "", // 治疗前实验室检查_X线数值
        pre_treatment_laboratory_examination_x: "", // 治疗前实验室检查_X线
        pre_treatment_laboratory_examination_othernum: "", // 治疗前实验室检查_其他数值
        pre_treatment_laboratory_examination_other: "", // 治疗前实验室检查_其他
        pre_treatment_total_score: "", // 治疗前总积分
        pre_treatment_m_number_of_colds: "", // 治疗前本月感冒次数
        pre_treatment_karolski_integral: "",// 治疗前卡洛斯基积分
        pre_treatment_chief_suit_of_the_month: "", // 治疗前本月主诉
        pre_treatment_tongue_image: "", // 舌象(治疗前)
        pre_treatment_pulse_pattern: "", // 脉象(治疗前)
        pre_treatment_tcm_sdac: "", // 中医辨证分型(治疗前)
        pre_treatment_medicine: "", // 药物(治疗前)
        pre_treatment_physician_signature: "", // 医师签名(治疗前)
        pre_treatment_haaart_st: "", // 是否同时服用HAAART(治疗前)
        pre_treatment_haaart_date: "", // 同时服用HAAART时间(治疗前)
        pre_treatment_date: "", // 日期(治疗前)
        pro_1: "", // 您感到疲乏无力吗？
        pro_2: "", // 您乏力严重程度如何？
        pro_3: "", // 您有气短吗？
        pro_4: "", // 您的气短严重吗？
        pro_5: "", // 您感觉比一般人容易出汗吗？
        pro_6: "", // 您有疼痛吗?(泛指头痛、关节痛、腰背痛、四肢痛等，有一项即可)
        pro_7: "", // 您感到发热吗？(包括体温超过正常、或体温正常但自觉身体发热)
        pro_8: "", // 您有过感冒吗？
        pro_9: "", // 您感冒程度重不重？
        pro_10: "", // 您有皮肤瘙痒吗？
        pro_11: "", // 您有皮疹吗？
        pro_12: "", // 您长口疮吗？
        pro_13: "", // 您口疮严重程度如何？
        pro_14: "", // 您有咳嗽吗？
        pro_15: "", // 您有咯痰吗？
        pro_16: "", // 您有气喘吗？
        pro_17: "", // 您感到头晕吗？
        pro_18: "", // 您感到心慌吗？
        pro_19: "", // 您咽东西时感到疼痛吗？
        pro_20: "",// 您肚子疼吗？
        pro_21: "", // 您肚子胀吗？
        pro_22: "", // 您肚子胀严重程度如何？
        pro_23: "", // 您有腹泻吗？
        pro_24: "", // 您腹泻严重程度如何？
        pro_25: "", // 您大便干燥吗？
        pro_26: "", // 您有恶心吗？
        pro_27: "", // 您有呕吐吗？
        pro_28: "", // 您感到腿脚麻木吗？
        pro_29: "", // 您心情愉快吗？
        pro_30: "", // 您容易发火吗？
        pro_31: "", // 您感到忧虑吗？
        pro_32: "", // 您在乎别人说您是艾滋病患者吗？
        pro_33: "", // 您有睡不着的情形吗？
        pro_34: "", // 您您好忘事吗？
        pro_35: "", // 您吃东西有胃口吗？
        pro_36: "", // 您的饭量好吗？
        pro_37: "", // 您生活能自理吗？
        pro_38: "", // 您能干点活吗？（指日常家务，工作等事务）
        pro_39: "", // 您能像以前那样持续干活吗？
        pro_40: "", // 患病影响了您的性生活能力吗？（单身者可不回答）
        pro_41: "", // 总的来说，您感觉身体状况大不如前吗？
        pro_42: "", // 您对目前治疗效果满意吗？（未治疗者不作答）
        pro_physician_signature: "", // 核查医生签名
        pro_date: "", // 填写日期
        sczl_1: "", // (G1)您怎么评价您的生活质量？
        sczl_2: "", // (G4)您对自己的健康状况满意吗？
        sczl_3: "", // (F1.4)您觉得疼痛在多大程度上妨碍您要去做的事情？
        sczl_4: "", // (F50.1)您在多大程度上为HIV感染所带来的身体不适所困惑？
        sczl_5: "", // (F11.3)您对医疗服务的依赖程度如何？
        sczl_6: "", // (F4.1)您热爱生活的程度如何？
        sczl_7: "", // (F24.2)您觉得您的生活有意义吗？
        sczl_8: "", // (F52.2)您因为别人指责您是HIV患者而困扰吗
        sczl_9: "", // (F53.4)您对自己的未来感到恐惧吗？
        sczl_10: "", // (F54.1)您对死亡的担忧程度如何？
        sczl_11: "", // (F5.3)您能集中注意力的程度如何？
        sczl_12: "", // (F16.1)日常生活中您的安全感如何？
        sczl_13: "", // (F22.1)您周围的环境好吗？
        sczl_14: "", // (F2.1)您在日常生活中您的精力充沛吗？
        sczl_15: "", // (F7.1)您能接受自己的体型吗？
        sczl_16: "", // (F18.1)您的钱能够满足您的需求吗？
        sczl_17: "", // (F51.1)您觉得在多大程度上能够被熟人所接受或认可？
        sczl_18: "", // (F20.1)您在日常生活中容易得到所需要的信息吗？
        sczl_19: "", // (F21.1)您进行休闲活动的机会有多少？
        sczl_20: "", // (F9.1)您的身体活动能力怎样？
        sczl_21: "", // (F3.3)您对自己的睡眠满意吗？
        sczl_22: "", // (F10.3)您对自己处理日常事情的能力满意吗？
        sczl_23: "", // (F12.4)您对自己工作的能力满意吗？
        sczl_24: "", // (F6.3)您对自己满意吗？
        sczl_25: "", // (F13.3)您对自己的人际关系满意吗？
        sczl_26: "", // (F15.3)您对自己的性生活满意吗？
        sczl_27: "", // (F14.4)您对从朋友那得到的帮助满意吗？
        sczl_28: "", // (F17.3)您对自己的居住环境满意吗？
        sczl_29: "", // (F19.3)您对得到卫生保健服务的方便程度满意吗？
        sczl_30: "", // (F23.3)您对自己的交通状况满意吗？
        sczl_31: "", // (F8.1)您经常有消极情绪吗？（如情绪低落，绝望、焦虑、压抑）
        sczl_help_st: "", // 有其他人帮助您填写本表吗？
        sczl_physician_signature: "", // 核查医生签名
        sczl_date: "",// 填写日期
      },
      patientdateagr: {
        agr_id: "", // 复诊编码
        fvr_id: "", // 初诊编码
        identification_card: "", // 身份证号
        name: "", // 姓名
        age: "", // 年龄
        gender: "", // 性别
        created_by: "", // 创建人
        created_time: "", // 创建时间
        weight: "", // 体重
        count: "", // 用药后第几个月的体征积分
        falls_st: "", // 是否脱落
        falls_reason: "", // 脱落原因
        death_st: "", // 是否死亡
        death_reason: "", // 死亡原因
        death_time: "", // 死亡时间
        tcm_sdac_severity: "", // 体征积分辨证分型严重程度
        m_fever: "", // 主要症状积分_发热
        m_cough: "", // 主要症状积分_咳嗽
        m_fatigue: "", // 主要症状积分_乏力
        m_anorexia: "", // 主要症状积分_纳呆
        m_diarrhea: "", // 主要症状积分_腹泻
        m_vomit: "", // 主要症状积分_呕吐
        s_shortofbreath: "", // 次要症状积分_气短(胸闷)
        s_spontaneous_perspiration: "", // 次要症状积分_自汗
        s_night_sweat: "", // 次要症状积分_盗汗
        s_nausea: "", // 次要症状积分_恶心
        s_alopecia: "", // 次要症状积分_脱发
        s_headache: "", // 次要症状积分_头痛
        s_thoracodynia: "", // 次要症状积分_胸痛
        s_celialgia: "", // 次要症状积分_腹痛
        s_ventosity: "", // 次要症状积分_腹胀
        s_myalgia: "", // 次要症状积分_肌肉痛
        s_arthralgia: "", // 次要症状积分_关节痛
        s_lumbago: "", // 次要症状积分_腰痛
        s_pruritus: "", // 次要症状积分_皮肤瘙痒
        s_menoxenia: "", // 次要症状积分_月经失常
        major_sign_rash: "", // 主要体征积分_皮疹
        major_sign_mucosal_ulcer: "", // 主要体征积分_黏膜溃疡
        major_sign_stomatitis: "", // 主要体征积分_口糜
        major_sign_herpes: "", // 主要体征积分_疱疹
        major_sign_kaposi_sarcoma: "", // 主要体征积分_卡西波肉瘤
        major_sign_lymphadenopathy: "", // 主要体征积分_淋巴结肿大
        laboratory_examination_wbcnum: "", // 实验室检查_WBC数值
        laboratory_examination_wbc: "", // 实验室检查_WBC
        laboratory_examination_lyallnum: "", // 实验室检查_Ly总数数值
        laboratory_examination_lyall: "", // 实验室检查_Ly总数
        laboratory_examination_hbnum: "", // 实验室检查_Hb数值
        laboratory_examination_hb: "", // 实验室检查_Hb
        laboratory_examination_plat: "", // 实验室检查_Plat
        laboratory_examination_platnum: "", // 实验室检查_Plat数值
        laboratory_examination_urinalysisnum: "", // 实验室检查_尿常规数值
        laboratory_examination_urinalysis: "", // 实验室检查_尿常规
        laboratory_examination_stool_routinenum: "", // 实验室检查_便常规数值
        laboratory_examination_stool_routine: "", // 实验室检查_便常规
        laboratory_examination_crnum: "", // 实验室检查_Cr数值
        laboratory_examination_cr: "", // 实验室检查_Cr
        laboratory_examination_bunnum: "", // 实验室检查_Bun数值
        laboratory_examination_bun: "", // 实验室检查_Bun
        laboratory_examination_altnum: "", // 实验室检查_ALT数值
        laboratory_examination_alt: "", // 实验室检查_ALT
        laboratory_examination_astnum: "", // 实验室检查_AST数值
        laboratory_examination_ast: "", // 实验室检查_AST
        laboratory_examination_viral_loadnum: "", // 实验室检查_病毒载量数值
        laboratory_examination_viral_load: "", // 实验室检查_病毒载量
        laboratory_examination_cd4num: "", // 实验室检查_CD4数值
        laboratory_examination_cd4: "", // 实验室检查_CD4
        laboratory_examination_cd8num: "", // 实验室检查_CD8数值
        laboratory_examination_cd8: "", // 实验室检查_CD8
        laboratory_examination_cd4_cd8num: "", // 实验室检查_CD4/CD8数值
        laboratory_examination_cd4_cd8: "", // 实验室检查_CD4/CD8
        laboratory_examination_cd3num: "", // 实验室检查_CD3数值
        laboratory_examination_cd3: "", // 实验室检查_CD3
        laboratory_examination_ekgnum: "", // 实验室检查_EKG数值
        laboratory_examination_ekg: "", // 实验室检查_EKG
        laboratory_examination_xnum: "", // 实验室检查_X线数值
        laboratory_examination_x: "", // 实验室检查_X线
        laboratory_examination_othernum: "", // 实验室检查_其他检查数值
        laboratory_examination_other: "", // 实验室检查_其他检查
        total_score: "", // 总积分
        m_number_of_colds: "", // 本月感冒次数
        karolski_integral: "", // 卡洛斯基积分
        chief_suit_of_the_month: "", // 本月主诉
        tongue_image: "", // 舌象
        pulse_pattern: "", // 脉象
        tcm_sdac: "", // 中医辨证分型
        tcm_sdac_tre: "", // 中医辨证分型治疗方案
        medicine: "", // 药物
        physician_signature: "", // 医师签名
        jf_date: "", // 日期
        pro_1: "", // 您感到疲乏无力吗？
        pro_2: "", // 您乏力严重程度如何？
        pro_3: "", // 您有气短吗？
        pro_4: "", // 您的气短严重吗？
        pro_5: "", // 您感觉比一般人容易出汗吗？
        pro_6: "", // 您有疼痛吗?(泛指头痛、关节痛、腰背痛、四肢痛等，有一项即可)
        pro_7: "", // 您感到发热吗？(包括体温超过正常、或体温正常但自觉身体发热)
        pro_8: "", // 您有过感冒吗？
        pro_9: "", // 您感冒程度重不重？
        pro_10: "", // 您有皮肤瘙痒吗？
        pro_11: "", // 您有皮疹吗？
        pro_12: "", // 您长口疮吗？
        pro_13: "", // 您口疮严重程度如何？
        pro_14: "", // 您有咳嗽吗？
        pro_15: "", // 您有咯痰吗？
        pro_16: "", // 您有气喘吗？
        pro_17: "", // 您感到头晕吗？
        pro_18: "", // 您感到心慌吗？
        pro_19: "", // 您咽东西时感到疼痛吗？
        pro_20: "", // 您肚子疼吗？
        pro_21: "", // 您肚子胀吗？
        pro_22: "", // 您肚子胀严重程度如何？
        pro_23: "", // 您有腹泻吗？
        pro_24: "", // 您腹泻严重程度如何？
        pro_25: "", // 您大便干燥吗？
        pro_26: "", // 您有恶心吗？
        pro_27: "", // 您有呕吐吗？
        pro_28: "", // 您感到腿脚麻木吗？
        pro_29: "", // 您心情愉快吗？
        pro_30: "", // 您容易发火吗？
        pro_31: "", // 您感到忧虑吗？
        pro_32: "", // 您在乎别人说您是艾滋病患者吗？
        pro_33: "", // 您有睡不着的情形吗？
        pro_34: "", // 您好忘事吗？
        pro_35: "", // 您吃东西有胃口吗？
        pro_36: "", // 您的饭量好吗？
        pro_37: "", // 您生活能自理吗？
        pro_38: "", // 您能干点活吗？（指日常家务，工作等事务）
        pro_39: "", // 您能像以前那样持续干活吗？
        pro_40: "", // 患病影响了您的性生活能力吗？（单身者可不回答）
        pro_41: "", // 总的来说，您感觉身体状况大不如前吗？
        pro_42: "", // 您对目前治疗效果满意吗？（未治疗者不作答）
        pro_physician_signature: "", // 核查医生签名
        pro_date: "", // 填写日期
        sczl_1: "", // (G1)您怎么评价您的生活质量？
        sczl_2: "", // (G4)您对自己的健康状况满意吗？
        sczl_3: "", // (F1.4)您觉得疼痛在多大程度上妨碍您要去做的事情？
        sczl_4: "", // (F50.1)您在多大程度上为HIV感染所带来的身体不适所困惑？
        sczl_5: "", // (F11.3)您对医疗服务的依赖程度如何？
        sczl_6: "", // (F4.1)您热爱生活的程度如何？
        sczl_7: "", // (F24.2)您觉得您的生活有意义吗？
        sczl_8: "", // (F52.2)您因为别人指责您是HIV患者而困扰吗
        sczl_9: "", // (F53.4)您对自己的未来感到恐惧吗？
        sczl_10: "", // (F54.1)您对死亡的担忧程度如何？
        sczl_11: "", // (F5.3)您能集中注意力的程度如何？
        sczl_12: "", // (F16.1)日常生活中您的安全感如何？
        sczl_13: "", // (F22.1)您周围的环境好吗？
        sczl_14: "", // (F2.1)您在日常生活中您的精力充沛吗？
        sczl_15: "", // (F7.1)您能接受自己的体型吗？
        sczl_16: "", // (F18.1)您的钱能够满足您的需求吗？
        sczl_17: "", // (F51.1)您觉得在多大程度上能够被熟人所接受或认可？
        sczl_18: "", // (F20.1)您在日常生活中容易得到所需要的信息吗？
        sczl_19: "", // (F21.1)您进行休闲活动的机会有多少？
        sczl_20: "", // (F9.1)您的身体活动能力怎样？
        sczl_21: "", // (F3.3)您对自己的睡眠满意吗？
        sczl_22: "", // (F10.3)您对自己处理日常事情的能力满意吗？
        sczl_23: "", // (F12.4)您对自己工作的能力满意吗？
        sczl_24: "", // (F6.3)您对自己满意吗？
        sczl_25: "", // (F13.3)您对自己的人际关系满意吗？
        sczl_26: "", // (F15.3)您对自己的性生活满意吗？
        sczl_27: "", // (F14.4)您对从朋友那得到的帮助满意吗？
        sczl_28: "", // (F17.3)您对自己的居住环境满意吗？
        sczl_29: "", // (F19.3)您对得到卫生保健服务的方便程度满意吗？
        sczl_30: "", // (F23.3)您对自己的交通状况满意吗？
        sczl_31: "", // (F8.1)您经常有消极情绪吗？（如情绪低落，绝望、焦虑、压抑）
        sczl_help_st: "", // 有其他人帮助您填写本表吗？
        sczl_physician_signature: "", // 核查医生签名
        sczl_date: "",// 填写日期
      },

      // 以下为公用字段
      stname: '',
      stage: '',
      stgender: '',
      stpho: '',
      stidc: '',
      sthivtime: '',
      sttretime: '',
      stHaart: '',
      cnt: 1,//复诊次数
      //判断是否上传成功
      stchk: true,
    };
  },
  computed: {
    // 格式化数据，将每行数据转为对象，键为表头，值为每列的数据
    formattedData() {
      return this.data.map((row) => {
        const rowData = {};
        this.headers.forEach((header, index) => {
          rowData[header] = row[index];
        });
        return rowData;
      });
    },
  },
  methods: {
    handleBeforeUpload(file) {
      return false;
    },
    handleChange(file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, {type: 'array'});

        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet, {header: 1});

        this.headers = jsonData[0];
        this.data = jsonData.slice(1);
        // console.log(this.data[0])
      };
      reader.readAsArrayBuffer(file.raw);
    },
    savetable() {
      // 处理每一行数据
      this.data.forEach((row) => {
        this.assignAndSave(row);
      });
      if (this.stchk == true) {
        this.$message.success("病人信息提交成功")
      }
    },
    assignAndSave(row) {
      if (row[5] == '' || row[5] == null) {
        this.cnt = 0;
        return;
      }
      this.patientdateagr.total_score = 0;
      //卡洛夫斯积分根据目前提供的数据疑似和总积分一样，带证，先全部赋值给总积分
      if (row[3] == "复诊") {
        this.cnt += 1;
        this.patientdateagr = {
          count: this.cnt,
          name: this.stname,
          age: this.stage,
          gender: this.stgender,
          identification_card: this.stidc,
          physician_signature: row[10],//主治医师
          jf_date: row[11],//就诊时间
          tongue_image: row[12],//舌象
          pulse_pattern: row[13],//脉象
          tcm_sdac: row[14],//证型
          m_fever: row[17] || "0",//发热
          m_cough: row[18] || "0",//咳嗽
          m_fatigue: row[19] || "0",//乏力
          m_anorexia: row[20] || "0",//纳呆
          m_diarrhea: row[21] || "0",//腹泻
          m_vomit: row[22] || "0",//呕吐
          s_shortofbreath: row[23] || "0",//气短胸闷
          s_spontaneous_perspiration: row[24] || "0",//自汗
          s_night_sweat: row[25] || "0",//盗汗
          s_nausea: row[26] || "0",//恶心
          s_alopecia: row[27] || "0",//脱发
          s_headache: row[28] || "0",//头痛
          s_thoracodynia: row[29] || "0",//胸痛
          s_celialgia: row[30] || "0",//腹痛
          s_ventosity: row[31] || "0",//腹胀
          s_myalgia: row[32] || "0",//肌肉痛
          s_arthralgia: row[33] || "0",//关节痛
          s_lumbago: row[34] || "0",//腰痛
          s_pruritus: row[35] || "0",//皮肤瘙痒
          s_menoxenia: row[36] || "0",//月经失常
          major_sign_rash: row[37] || "0",//皮疹
          major_sign_mucosal_ulcer: row[38] || "0",//黏膜溃疡
          major_sign_stomatitis: row[39] || "0",//口糜
          major_sign_herpes: row[40] || "0",//疱疹
          major_sign_kaposi_sarcoma: row[41] || "0",//卡西波
          major_sign_lymphadenopathy: row[42] || "0",//淋巴肿大
          karolski_integral: row[43] || "0",//卡洛斯基
          total_score: row[43] || "0",//总积分
          laboratory_examination_wbc: row[44],
          laboratory_examination_lyall: row[45],//ly
          laboratory_examination_hb: row[46],
          laboratory_examination_plat: row[47],
          laboratory_examination_cr: row[48],
          laboratory_examination_bun: row[49],
          laboratory_examination_alt: row[50],
          laboratory_examination_ast: row[51],
          laboratory_examination_cd4: row[52],
          laboratory_examination_cd8: row[53],
          laboratory_examination_cd4_cd8: row[54],
          laboratory_examination_urinalysis: row[55],//尿常规
          laboratory_examination_stool_routine: row[56],//便常规
          laboratory_examination_viral_load: row[57],//病毒载量
          laboratory_examination_ekg: row[58],//ekg
          laboratory_examination_x: row[59],
          laboratory_examination_other: row[60],//其他检查
        };

        //将表中信息保存
        // 将病人复诊信息导入
        this.$request.post('/patientagr/leadintofvr', this.patientdateagr).then(res => {
          if (res.code !== '200') {
            this.stchk = false;
          }
        })
      } else {
        this.stname = row[0];
        this.stage = row[1];
        this.stgender = row[2];
        this.stidc = row[5];
        this.patientdatefvr = {
          // idc: row[0] || "",
          name: row[0],
          age: row[1],
          gender: row[2],
          telephone: row[4],
          identification_card: row[5],
          detection_time: row[6],
          aids_medication_history_drug_date: row[7],
          aids_medication_history_drug_name: row[8], //HAART方案
          // identification_card:row[8],住院号
          pre_treatment_physician_signature: row[10],//主治医师
          first_visit_time: row[11],//就诊时间
          tongue_image: row[12],//舌象
          pulse_pattern: row[13],//脉象
          tcm_sdac: row[14],//证型
          // identification_card:row[14],//方药
          // identification_card:row[15],//合并疾病
          pre_treatment_m_fever: row[17] || "0",//发热
          pre_treatment_m_cough: row[18] || "0",//咳嗽
          pre_treatment_m_fatigue: row[19] || "0",//乏力
          pre_treatment_m_anorexia: row[20] || "0",//纳呆
          pre_treatment_m_diarrhea: row[21] || "0",//腹泻
          pre_treatment_m_vomit: row[22] || "0",//呕吐
          pre_treatment_s_shortofbreath: row[23] || "0",//气短胸闷
          pre_treatment_s_spontaneous_perspiration: row[24] || "0",//自汗
          pre_treatment_s_night_sweat: row[25] || "0",//盗汗
          pre_treatment_s_nausea: row[26] || "0",//恶心
          pre_treatment_s_alopecia: row[27] || "0",//脱发
          pre_treatment_s_headache: row[28] || "0",//头痛
          pre_treatment_s_thoracodynia: row[29] || "0",//胸痛
          pre_treatment_s_celialgia: row[30] || "0",//腹痛
          pre_treatment_s_ventosity: row[31] || "0",//腹胀
          pre_treatment_s_myalgia: row[32] || "0",//肌肉痛
          pre_treatment_s_arthralgia: row[33] || "0",//关节痛
          pre_treatment_s_lumbago: row[34] || "0",//腰痛
          pre_treatment_s_pruritus: row[35] || "0",//皮肤瘙痒
          pre_treatment_s_menoxenia: row[36] || "0",//月经失常
          pre_treatment_major_sign_rash: row[37] || "0",//皮疹
          pre_treatment_major_sign_mucosal_ulcer: row[38] || "0",//黏膜溃疡
          pre_treatment_major_sign_stomatitis: row[39] || "0",//口糜
          pre_treatment_major_sign_herpes: row[40] || "0",//疱疹
          pre_treatment_major_sign_kaposi_sarcoma: row[41] || "0",//卡西波
          pre_treatment_major_sign_lymphadenopathy: row[42] || "0",//淋巴肿大
          pre_treatment_karolski_integral: row[43] || "0",//卡洛斯基
          pre_treatment_total_score: row[43] || "0",//总积分
          pre_treatment_laboratory_examination_wbc: row[44],
          pre_treatment_laboratory_examination_lyall: row[45],//ly
          pre_treatment_laboratory_examination_hb: row[46],
          pre_treatment_laboratory_examination_plat: row[47],
          pre_treatment_laboratory_examination_cr: row[48],
          pre_treatment_laboratory_examination_bun: row[49],
          pre_treatment_laboratory_examination_alt: row[50],
          pre_treatment_laboratory_examination_ast: row[51],
          pre_treatment_laboratory_examination_cd4: row[52],
          pre_treatment_laboratory_examination_cd8: row[53],
          pre_treatment_laboratory_examination_cd4_cd8: row[54],
          pre_treatment_laboratory_examination_urinalysis: row[55],//尿常规
          pre_treatment_laboratory_examination_stool_routine: row[56],//便常规
          pre_treatment_laboratory_examination_viral_load: row[57],//病毒载量
          pre_treatment_laboratory_examination_ekg: row[58],//ekg
          pre_treatment_laboratory_examination_x: row[59],
          pre_treatment_laboratory_examination_other: row[60],//其他检查
        };
        this.cnt = 0;

        // 将病人初诊信息导入
        this.$request.post('/patientfvr/leadintofvr', this.patientdatefvr).then(res => {
          if (res.code !== '200') {
            this.stchk = false;
          }
        })

      }

    }
  }
};
</script>
