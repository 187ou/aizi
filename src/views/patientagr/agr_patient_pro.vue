<script>
export default {
  name: "agr_patient_PRO",
  data() {
    return {
      border_style: '1px solid #aab5b4',
      pro:[],
      pros: {
        agr_id: '',
        tcm_sdac: '',
        tcm_sdac_severity: '',
        pro_1: '',
        pro_2: '',
        pro_3: '',
        pro_4: '',
        pro_5: '',
        pro_6: '',
        pro_7: '',
        pro_8: '',
        pro_9: '',
        pro_10: '',
        pro_11: '',
        pro_12: '',
        pro_13: '',
        pro_14: '',
        pro_15: '',
        pro_16: '',
        pro_17: '',
        pro_18: '',
        pro_19: '',
        pro_20: '',
        pro_21: '',
        pro_22: '',
        pro_23: '',
        pro_24: '',
        pro_25: '',
        pro_26: '',
        pro_27: '',
        pro_28: '',
        pro_29: '',
        pro_30: '',
        pro_31: '',
        pro_32: '',
        pro_33: '',
        pro_34: '',
        pro_35: '',
        pro_36: '',
        pro_37: '',
        pro_38: '',
        pro_39: '',
        pro_40: '',
        pro_41: '',
        pro_42: '',
        pro_physician_signature: '',
        pro_date: ''
      },
      contents: [
        {flag: 1, name: 'pro_1', title: '您感到疲乏无力吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_2', title: '您乏力严重程度如何', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_3', title: '您有气短吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_4', title: '您的气短严重吗?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_5', title: '您感觉比一般人容易出汗吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 2, name: 'pro_6', title: '您有疼痛吗?(泛指头痛、关节痛、腰背痛四肢痛等，有一项即可)', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 2, name: 'pro_7', title: '您感到发热吗?(包括体温超过正常，或体温正常但自觉身体发热)', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_8', title: '您有过感冒吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_9', title: '您感冒程度重不重?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_10', title: '您有皮肤瘙痒吗？', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_11', title: '您有皮疹吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_12', title: '您长口疮吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_13', title: '您口疮严重程度如何?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_14', title: '您有咳嗽吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_15', title: '您有咯痰吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_16', title: '您有气喘吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_17', title: '您感到头晕吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_18', title: '您感到心慌吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_19', title: '您咽东西时感到疼痛吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_20', title: '您肚子疼吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_21', title: '您肚子胀吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_22', title: '您肚子胀严重程度如何?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_23', title: '您有腹泻吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_24', title: '您腹泻严重程度如何?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_25', title: '您大便干燥吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_26', title: '您有恶心吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_27', title: '您有呕吐吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_28', title: '您感到腿脚麻木吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_29', title: '您心情愉快吗？', content_1: '非常愉快', content_2: '愉快', content_3: '一般', content_4: '不愉快', content_5: '极不愉快'},
        {flag: 1, name: 'pro_30', title: '您容易发火吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_31', title: '您感到忧虑吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_32', title: '您在乎别人说您是艾滋病患者吗？', content_1: '根本不在乎', content_2: '有点在乎', content_3: '一般', content_4: '比较在乎', content_5: '极在乎'},
        {flag: 1, name: 'pro_33', title: '您有睡不着的情形吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_34', title: '您好忘事吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_35', title: '您吃东西有胃口吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_36', title: '您的饭量好吗?', content_1: '很好', content_2: '好', content_3: '一般', content_4: '不好', content_5: '很差'},
        {flag: 1, name: 'pro_37', title: '您生活能自理吗?', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 2, name: 'pro_38', title: '您能干点活吗?(指日常家务、工作等事务)', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 1, name: 'pro_39', title: '您能像以前那样持续干活做事情吗?', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 2, name: 'pro_40', title: '患病影响了您的性生活能力吗?(单身者可不回答)', content_1: '根本不是', content_2: '很少是', content_3: '一般', content_4: '有时是', content_5: '几乎总是'},
        {flag: 2, name: 'pro_41', title: '总的来说，您感觉身体状况大不如前吗?', content_1: '根本不是', content_2: '很少是', content_3: '一般', content_4: '有时是', content_5: '几乎总是'},
        {flag: 2, name: 'pro_42', title: '您对目前治疗的效果满意吗?(未治疗者不作答)', content_1: '根本不满意', content_2: '不满意', content_3: '一般', content_4: '满意', content_5: '很满意'},
      ],
      adminuser:{
        name:""
      },
      //程度为重
      extent_severe_arr: {
        evidence_of_heat_poisoning: [
          "几乎总有", "极严重", "有", "一般", "几乎总有", "几乎总有", "几乎总有",
          "几乎总有", "比较重", "多数有", "多数有", "多数有", "比较重", "几乎总有",
          "几乎总有", "有", "多数有", "多数有", "多数有", "有", "有",
          "一般", "很少有", "不重", "多数有", "多数有", "多数有", "很少有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        liver_stagnation_and_qi_stagnation: [
          "几乎总有", "极严重", "有", "一般", "有", "几乎总有", "很少有",
          "有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "有", "多数有", "多数有", "多数有",
          "比较重", "有", "一般", "有", "多数有", "多数有", "很少有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        lung_and_spleen_deficiency_syndrome: [
          "几乎总有", "极严重", "多数有", "一般", "有", "几乎总有", "很少有",
          "有", "一般", "很少有", "很少有", "有", "一般", "有",
          "有", "有", "有", "有", "有", "多数有", "多数有",
          "比较重", "几乎总有", "极严重", "有", "几乎总有", "几乎总有", "有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        qi_deficiency_and_blood_stasis_syndrome: [
          "几乎总有", "极严重", "几乎总有", "极严重", "几乎总有", "几乎总有", "有",
          "有", "一般", "很少有", "很少有", "有", "一般", "很少有",
          "很少有", "有", "有", "有", "有", "多数有", "多数有",
          "比较重", "几乎总有", "极严重", "有", "多数有", "多数有", "有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        yin_deficiency_and_internal_heat_syndrome: [
          "几乎总有", "极严重", "几乎总有", "极严重", "几乎总有", "几乎总有", "几乎总有",
          "多数有", "比较重", "有", "有", "有", "一般", "几乎总有",
          "几乎总有", "几乎总有", "多数有", "多数有", "多数有", "多数有", "多数有",
          "比较重", "有", "一般", "有", "多数有", "多数有", "有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        qi_and_yin_deficiency_evidence: [
          "几乎总有", "极严重", "几乎总有", "极严重", "几乎总有", "多数有", "几乎总有",
          "多数有", "比较重", "有", "有", "有", "一般", "几乎总有",
          "几乎总有", "几乎总有", "多数有", "多数有", "多数有", "有", "有",
          "一般", "有", "一般", "有", "有", "有", "很少有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        spleen_and_kidney_yang_deficiency_syndrome: [
          "几乎总有", "极严重", "多数有", "比较重", "多数有", "多数有", "很少有",
          "有", "一般", "很少有", "很少有", "有", "一般", "很少有",
          "很少有", "很少有", "有", "有", "很少有", "多数有", "多数有",
          "比较重", "多数有", "比较重", "有", "多数有", "多数有", "很少有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
        mixed_evidence_of_cold_and_heat: [
          "几乎总有", "极严重", "多数有", "一般", "很少有", "多数有", "很少有",
          "多数有", "比较重", "多数有", "多数有", "多数有", "比较重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "多数有", "多数有",
          "比较重", "多数有", "比较重", "有", "有", "有", "很少有",
          "极不愉快", "几乎总有", "几乎总有", "极在乎", "几乎总有", "几乎总有", "几乎总有",
          "很差", "几乎不能", "几乎不能", "几乎不能", "几乎总是", "几乎总是", "一般",
        ],
      },

      //程度为中
      extend_mid_arr: {
        evidence_of_heat_poisoning: [
          "多数有", "比较重", "有", "不重", "多数有", "多数有", "多数有",
          "多数有", "一般", "有", "有", "有", "一般", "多数有",
          "多数有", "很少有", "有", "有", "有", "很少有", "很少有",
          "不重", "很少有", "不重", "有", "有", "有", "很少有",
          "多数有", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        liver_stagnation_and_qi_stagnation: [
          "多数有", "比较重", "很少有", "不重", "很少有", "多数有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "有", "有", "有",
          "一般", "很少有", "不重", "很少有", "有", "有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        lung_and_spleen_deficiency_syndrome: [
          "多数有", "比较重", "有", "不重", "很少有", "多数有", "完全没有",
          "很少有", "不重", "完全没有", "完全没有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "一般", "多数有", "比较重", "很少有", "多数有", "多数有", "有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        qi_deficiency_and_blood_stasis_syndrome: [
          "多数有", "比较重", "多数有", "比较重", "多数有", "多数有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "有", "有",
          "一般", "多数有", "比较重", "有", "有", "有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        yin_deficiency_and_internal_heat_syndrome: [
          "多数有", "比较重", "多数有", "比较重", "多数有", "多数有", "多数有",
          "有", "一般", "很少有", "很少有", "很少有", "不重", "多数有",
          "多数有", "多数有", "有", "有", "有", "有", "有",
          "一般", "很少有", "不重", "很少有", "有", "有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        qi_and_yin_deficiency_evidence: [
          "多数有", "比较重", "多数有", "比较重", "多数有", "有", "多数有",
          "有", "一般", "很少有", "很少有", "很少有", "不重", "有",
          "有", "有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "不重", "很少有", "不重", "很少有", "很少有", "很少有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        spleen_and_kidney_yang_deficiency_syndrome: [
          "多数有", "比较重", "有", "一般", "有", "有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "一般", "有", "一般", "很少有", "有", "有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
        mixed_evidence_of_cold_and_heat: [
          "多数有", "比较重", "有", "一般", "很少有", "有", "很少有",
          "有", "一般", "有", "有", "有", "一般", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "有", "有",
          "一般", "有", "一般", "很少有", "很少有", "很少有", "很少有",
          "不愉快", "多数有", "多数有", "比较在乎", "多数有", "多数有", "多数有",
          "不好", "很少能", "很少能", "很少能", "有时是", "有时是", "一般",
        ],
      },

      //程度为轻
      extend_light_arr: {
        evidence_of_heat_poisoning: [
          "有", "一般", "很少有", "不重", "有", "有", "有",
          "有", "不重", "很少有", "很少有", "很少有", "不重", "有",
          "有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "根本不重", "完全没有", "根本不重", "很少有", "很少有", "很少有", "完全没有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        liver_stagnation_and_qi_stagnation: [
          "有", "一般", "很少有", "不重", "很少有", "有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "不重", "有", "一般", "很少有", "有", "有", "有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        lung_and_spleen_deficiency_syndrome: [
          "有", "一般", "有", "不重", "很少有", "有", "完全没有",
          "很少有", "不重", "完全没有", "完全没有", "很少有", "根本不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "不重", "有", "一般", "很少有", "有", "有", "有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        qi_deficiency_and_blood_stasis_syndrome: [
          "有", "一般", "有", "一般", "有", "有", "很少有",
          "很少有", "不重", "完全没有", "完全没有", "完全没有", "根本不重", "完全没有",
          "完全没有", "完全没有", "完全没有", "完全没有", "完全没有", "很少有", "很少有",
          "不重", "有", "一般", "很少有", "很少有", "很少有", "很少有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        yin_deficiency_and_internal_heat_syndrome: [
          "有", "一般", "有", "一般", "有", "有", "有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "有",
          "有", "有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "不重", "完全没有", "根本不重", "完全没有", "很少有", "很少有", "完全没有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        qi_and_yin_deficiency_evidence: [
          "有", "一般", "有", "一般", "有", "很少有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "完全没有", "完全没有", "完全没有", "完全没有", "完全没有",
          "根本不重", "完全没有", "根本不重", "完全没有", "完全没有", "完全没有", "完全没有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        spleen_and_kidney_yang_deficiency_syndrome: [
          "有", "一般", "有", "一般", "有", "有", "完全没有",
          "很少有", "不重", "完全没有", "完全没有", "完全没有", "根本不重", "完全没有",
          "完全没有", "完全没有", "完全没有", "完全没有", "完全没有", "完全没有", "完全没有",
          "不重", "很少有", "不重", "完全没有", "很少有", "很少有", "完全没有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
        mixed_evidence_of_cold_and_heat: [
          "有", "一般", "很少有", "不重", "很少有", "很少有", "很少有",
          "很少有", "不重", "很少有", "很少有", "很少有", "不重", "很少有",
          "很少有", "很少有", "很少有", "很少有", "很少有", "很少有", "很少有",
          "不重", "很少有", "不重", "很少有", "很少有", "很少有", "很少有",
          "一般", "有", "有", "一般", "有", "有", "有",
          "一般", "一般", "一般", "一般", "一般", "一般", "一般",
        ],
      },
    }
  },
  methods: {
    //选择一列
    pro_for (col) {
      let id = '';
      for (let i = 0; i < 42; i ++) {
        id = this.contents[i].name + '' + col;
        document.getElementById(id).checked=true;
        this.pro[i] = document.getElementById(id).value
      }
    },

    //初始化
    init() {
      this.adminuser.name = this.$store.getters.getadminuser;
      this.pros.agr_id=this.$store.getters.getpatientagruse.id;
      if(this.pros.pro_physician_signature === '') {
        this.pros.pro_physician_signature=this.adminuser.name;
      }
      if(this.pros.pro_date==='') {
        this.pros.pro_date=this.getCurrentDate();
      }
    },

    //通知处理
    notification_dispose(key, value, len) {
      if(!this.content_judge(this.pros[key]) && this.pros[key].length > len) {
        this.notification_all("保存失败:"+value+"长度超过"+len+"位");
        return true;
      }
      return false;
    },

    //日期通知处理
    notification_date_dispose(key, value, len) {
      if(!this.content_judge(this.pros[key]) && this.pros[key].length > len) {
        this.notification_all("保存失败:"+value+"，年份长度可能超过4位，月份长度可能超过2位，日期长度可能超过2位");
        return true;
      }
      return false;
    },

    //保存点击
    async save_click() {
      for (let i = 0; i < this.pro.length; i++) {
        this.pros[`pro_${i + 1}`] = this.pro[i];
      }

      //可能要改
      if(this.content_judge(this.pros.agr_id)) {
        this.notification_all("保存失败:没有进行查询");
        return ;
      }

      if(this.notification_dispose('pro_physician_signature', '医生签名', 16)) {return ;}
      if(this.notification_date_dispose('pro_date', '填写日期', 10)) {return ;}

      await this.$request.put("/patientagr/agr_pro_select_update", this.pros)
          .then((res) => {
            console.log(res);
            this.notification_all("保存成功");
          })
    },

    //判断是否为空为null
    content_judge(value) {
      return value === null || value === '';
    },

    //发送通知
    notification_all(content) {
      const h = this.$createElement;
      this.$notify({
        title: content,
        duration: 3000,
        //message: h('i', { style: 'color: teal'}, '这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案')
      });
    },

    //判断每一行选取
    judge_choose() {
      for (let i = 0; i < 42; i++) {
        this.pros[`pro_${i + 1}`]= this.pro[i];
      }

      for(let i = 0; i < 42; i ++) {
        if(!this.content_judge(this.pros[`pro_${i + 1}`])) {
          for(let j = 1; j <= 5; j ++) {
            if(this.pros[`pro_${i + 1}`] === this.contents[i][`content_${j}`]) {
              document.getElementById(`${this.contents[i].name}`+j.toString()).checked=true;
            }
          }
        }
      }
    },

    //程度:重
    extent_severe() {
      if(this.pros.tcm_sdac==='热毒内蕴证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.evidence_of_heat_poisoning[i];
        }
      }
      if(this.pros.tcm_sdac==='肝郁气滞证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.liver_stagnation_and_qi_stagnation[i];
        }
      }
      if(this.pros.tcm_sdac==='肺脾两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.lung_and_spleen_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气虚血瘀证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.qi_deficiency_and_blood_stasis_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='阴虚内热证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.yin_deficiency_and_internal_heat_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气阴两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.qi_and_yin_deficiency_evidence[i];
        }
      }
      if(this.pros.tcm_sdac==='脾肾阳虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.spleen_and_kidney_yang_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='寒热错杂证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extent_severe_arr.mixed_evidence_of_cold_and_heat[i];
        }
      }

      this.judge_choose();
    },

    //程度:中
    extent_mid() {
      if(this.pros.tcm_sdac==='热毒内蕴证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.evidence_of_heat_poisoning[i];
        }
      }
      if(this.pros.tcm_sdac==='肝郁气滞证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.liver_stagnation_and_qi_stagnation[i];
        }
      }
      if(this.pros.tcm_sdac==='肺脾两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.lung_and_spleen_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气虚血瘀证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.qi_deficiency_and_blood_stasis_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='阴虚内热证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.yin_deficiency_and_internal_heat_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气阴两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.qi_and_yin_deficiency_evidence[i];
        }
      }
      if(this.pros.tcm_sdac==='脾肾阳虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.spleen_and_kidney_yang_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='寒热错杂证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_mid_arr.mixed_evidence_of_cold_and_heat[i];
        }
      }

      this.judge_choose();
    },

    //程度:轻
    extend_light() {
      if(this.pros.tcm_sdac==='热毒内蕴证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.evidence_of_heat_poisoning[i];
        }
      }
      if(this.pros.tcm_sdac==='肝郁气滞证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.liver_stagnation_and_qi_stagnation[i];
        }
      }
      if(this.pros.tcm_sdac==='肺脾两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.lung_and_spleen_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气虚血瘀证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.qi_deficiency_and_blood_stasis_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='阴虚内热证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.yin_deficiency_and_internal_heat_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='气阴两虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.qi_and_yin_deficiency_evidence[i];
        }
      }
      if(this.pros.tcm_sdac==='脾肾阳虚证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.spleen_and_kidney_yang_deficiency_syndrome[i];
        }
      }
      if(this.pros.tcm_sdac==='寒热错杂证') {
        for(let i = 0; i < 42; i ++) {
          this.pro[i]=this.extend_light_arr.mixed_evidence_of_cold_and_heat[i];
        }
      }


      this.judge_choose();
    },

    // 返回当前日期（格式：yyyy-mm-dd）
    getCurrentDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = (today.getMonth() + 1).toString().padStart(2, '0'); // 月份从 0 开始，需要加 1 并补充 0
      const dd = today.getDate().toString().padStart(2, '0'); // 补充 0
      return `${yyyy}-${mm}-${dd}`;
    },

  },
  mounted() {

  },

  async created() {
    this.init();

    if(this.content_judge(this.pros.agr_id)) {
      this.notification_all("没有进行复诊查询");
      return ;
    }

    if(!this.content_judge(this.pros.agr_id)) {
      await this.$request.get("/patientagr/agr_select_agr_id/" + this.pros.agr_id)
          .then((res) => {
            for(let key in this.pros) {
              if(!this.content_judge(res.data[key])) {
                this.pros[key]=res.data[key];
              }
            }
          })
    }

    for (let i = 0; i < 42; i++) {
      this.pro[i]=this.pros[`pro_${i + 1}`];
    }

    if(!this.content_judge(this.pros.tcm_sdac_severity)) {
      if(this.pros.tcm_sdac_severity==='重') {
        this.extent_severe();
      }
      if(this.pros.tcm_sdac_severity==='中') {
        this.extent_mid();
      }
      if(this.pros.tcm_sdac_severity==='轻') {
        this.extend_light();
      }
    }

    if(!this.content_judge(this.pros.agr_id)) {
      await this.$request.get("/patientagr/agr_select_agr_id/" + this.pros.agr_id)
          .then((res) => {
            for(let key in this.pros) {
              if(!this.content_judge(res.data[key])) {
                this.pros[key]=res.data[key];
              }
            }
          })
    }

    for (let i = 0; i < 42; i++) {
      this.pro[i]=this.pros[`pro_${i + 1}`];
    }

    this.judge_choose();
  }
}
</script>

<template>
  <div>
    <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
      <div style="width: 98%; display: flex; justify-content: center" v-if="this.content_judge(this.pros.agr_id)">
        <h2>HIV/AIDS患者的PRO量表</h2>
        <h2 style="color: red;">(没有复诊记录)</h2>
      </div>
      <div style="width: 98%; display: flex; justify-content: center" v-else>
        <h2>HIV/AIDS患者的PRO量表</h2>
      </div>

      <div>
        <el-button type="primary" @click="save_click">保存</el-button>
      </div>
    </div>

    <div style="margin-left: 3%; width: 95%;  box-sizing: border-box">
      <div style="width: 98%; display: flex; justify-content: center">
        <div style="width:28%"></div>
        <div style="width: 70%; display: flex; justify-content: space-around">
          <el-button @click="pro_for('1')">第一列</el-button>
          <el-button @click="pro_for('2')">第二列</el-button>
          <el-button @click="pro_for('3')">第三列</el-button>
          <el-button @click="pro_for('4')">第四列</el-button>
          <el-button @click="pro_for('5')">第五列</el-button>
        </div>
      </div>
    </div>


    <div style="margin-left: 3%; width: 95%; box-sizing: border-box" v-for="(item, idx) in (contents)" :key="idx">
      <div v-if="item.flag===1" style="display: flex;">
        <div v-if="idx%2===0" class="ceil_28_30_1" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-else class="ceil_28_30_2" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
        </div>
      </div>
      <div v-else style="display: flex;">
        <div v-if="idx%2===0" class="ceil_28_50_1" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-else class="ceil_28_50_2" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
        </div>
      </div>
    </div>

    <div style="width: 100%; height: 30px; box-sizing: border-box; margin-top: 20px; font-size: 20px; display: flex; justify-content: space-around">
      <div>检查医生签名: <input style="width: 300px;" v-model="pros.pro_physician_signature"></div>
      <div>
        填写日期:
        <input  type="date" v-model="pros.pro_date">
      </div>
    </div>

  </div>
</template>

<style scoped>
.ceil_28_30_1 {
  width: 28%;
  height: 35px;
  padding-left:10px;
  padding-right: 10px;
  background-color:#f8f4eb;;
  box-sizing: border-box;
}
.ceil_28_30_2 {
  width: 28%;
  height: 35px;
  padding-left:10px;
  padding-right: 10px;
  background-color:#e8e8e8;
  box-sizing: border-box;
}
.ceil_28_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #efe8da;*/
}
.ceil_28_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #cdc8c8;*/
}
.ceil_14_30_1 {
  width: 14%;
  height: 35px;
  padding-left:10px;
  background-color:#f8f4eb;;
  box-sizing: border-box;
}
.ceil_14_30_2 {
  width: 14%;
  height: 35px;
  padding-left:10px;
  background-color:#e8e8e8;
  box-sizing: border-box;
}
.ceil_14_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #efe8da;*/
}
.ceil_14_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #cdc8c8;*/
}
.ceil_28_50_1 {
  width: 28%;
  height: 60px;
  padding-left:10px;
  padding-right: 10px;
  background-color:#f8f4eb;
  box-sizing: border-box;
}
.ceil_28_50_2 {
  width: 28%;
  height: 60px;
  padding-left:10px;
  padding-right: 10px;
  background-color:#e8e8e8;
  box-sizing: border-box;
}
.ceil_28_50_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #efe8da;*/
}
.ceil_28_50_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #cdc8c8;*/
}
.ceil_14_50_1 {
  width: 14%;
  height: 60px;
  padding-left:10px;
  background-color:#f8f4eb;;
  box-sizing: border-box;
}
.ceil_14_50_2 {
  width: 14%;
  height: 60px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_14_50_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #efe8da;*/
}
.ceil_14_50_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: #cdc8c8;*/
}
/*隐藏原始单选框*/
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
  top: 50%;
  left: 50%;
  transform: translate(-40%, -80%);
}

input {
  font-size: 18px;
  background-color: #f8f4eb;
  border: 2px solid  #aab5b4;
  border-radius: 5px;
}

div {
  font-size: 18px;
}
</style>