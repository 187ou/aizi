<style scoped>
body {
  font-family: Arial, sans-serif;
  background-color: #f5f4f0;
  background-repeat: repeat;
  background-attachment: fixed;
  color: #333;
  margin: 0;
  padding: 0;
}

</style>

<script>

export default {
  name: "fiv_patient_baseim",
  data() {
    return {
      patientfvr:{
        tcm_sdac_tre: '',
        fvr_id: '',
        name: '',
        created_by: '',
        created_time: '',
        gender: '',
        age: '',
        birthday: '',
        nation: '',
        marital_status: '',
        occupation: '',
        educational_level: '',
        telephone: '',
        email: '',
        medical_history_provider: '',
        identification_card: '',
        mailing_address: '',
        postal_code: '',
        first_visit_time: '',
        hiv_antibody_diagnosis: '',
        detection_time: '',
        possible_time_of_infection: '',
        possible_route_of_infection_blood_transfusion: '',
        possible_route_of_infection_drugs: '',
        possible_route_of_infection_sex: '',
        possible_route_of_infection_blood_donation: '',
        possible_route_of_infection_other: '',
        possible_route_of_infection_mact: '',
        cardinal_symptom: '',
        history_of_present_illness: '',
        past_medical_history: '',
        personal_history: '',
        family_history: '',
        marital_history: '',
        aids_medication_history_whether: '',
        aids_medication_history_type: '',
        aids_medication_history_drug_name: '',
        aids_medication_history_drug_date: '',
        aids_medication_history_dose: '',
        temprature: '',
        respiration: '',
        pulse: '',
        blood_pressure: '',
        physique: '',
        nourishment: '',
        consciousness: '',
        skin_condition: '',
        mucosa: '',
        head_and_neck_enlarged_lymph_nodes: '',
        underarm_enlarged_lymph_nodes: '',
        groin_enlarged_lymph_nodes: '',
        chest_including_heart_and_lung: '',
        abdomen_including_liver_and_spleen: '',
        limbs: '',
        tongue_image: '',
        pulse_pattern: '',
        diagnosis: '',
        other_diseases: '',
        tcm_sdac: '',
      },
      adminuser:{
        name:""
      },
      tcm_sdac_arr: {
        evidence_of_heat_poisoning_1_other: '其他',
        evidence_of_heat_poisoning_2_other: '其他',
        evidence_of_heat_poisoning: {
          evidence_of_heat_poisoning_1: ["大黄黄连泻心汤", "白虎汤+千金苇茎汤+泻心汤"],
          evidence_of_heat_poisoning_2: ["益艾康胶囊", "唐草片", "牛黄解毒丸", "防风通圣丸"],
          evidence_of_heat_poisoning_3: ["针灸", "艾灸", "穴位注射", "其他"],
          evidence_of_heat_poisoning_4: ["舌质红、苔黄腻"],
          evidence_of_heat_poisoning_5: ["脉滑数"],
        },
        liver_stagnation_and_qi_stagnation_1_other: '其他',
        liver_stagnation_and_qi_stagnation_2_other: '其他',
        liver_stagnation_and_qi_stagnation: {
          liver_stagnation_and_qi_stagnation_1: ["柴胡加龙骨牡蛎汤", "小柴胡汤", "四逆散"],
          liver_stagnation_and_qi_stagnation_2: ["加味逍遥丸"],
          liver_stagnation_and_qi_stagnation_3: ["针灸", "艾灸", "穴位注射", "其他"],
          liver_stagnation_and_qi_stagnation_4: ["舌苔薄白"],
          liver_stagnation_and_qi_stagnation_5: ["脉弦"],
        },
        lung_and_spleen_deficiency_syndrome_1_other: '其他',
        lung_and_spleen_deficiency_syndrome_2_other: '其他',
        lung_and_spleen_deficiency_syndrome: {
          lung_and_spleen_deficiency_syndrome_1: ["薯蓣散", "玉屏风散", "参苓白术散"],
          lung_and_spleen_deficiency_syndrome_2: ["益艾康胶囊", "参苓白术丸", "人参健脾丸"],
          lung_and_spleen_deficiency_syndrome_3: ["针灸", "艾灸", "穴位注射", "其他"],
          lung_and_spleen_deficiency_syndrome_4: ["舌淡、苔白滑"],
          lung_and_spleen_deficiency_syndrome_5: ["脉弱"],
        },
        qi_deficiency_and_blood_stasis_syndrome_1_other: '其他',
        qi_deficiency_and_blood_stasis_syndrome_2_other: '其他',
        qi_deficiency_and_blood_stasis_syndrome: {
          qi_deficiency_and_blood_stasis_syndrome_1: ["理中汤+当归芍药散+抵挡汤"],
          qi_deficiency_and_blood_stasis_syndrome_2: ["补中益气丸"],
          qi_deficiency_and_blood_stasis_syndrome_3: ["针灸", "艾灸", "穴位注射", "其他"],
          qi_deficiency_and_blood_stasis_syndrome_4: ["舌暗红、瘀点斑"],
          qi_deficiency_and_blood_stasis_syndrome_5: ["脉沉涩"],
        },
        yin_deficiency_and_internal_heat_syndrome_1_other: '其他',
        yin_deficiency_and_internal_heat_syndrome_2_other: '其他',
        yin_deficiency_and_internal_heat_syndrome: {
          yin_deficiency_and_internal_heat_syndrome_1: ["百合地黄汤+胶艾汤+瓜蒌牡蛎散", "百合固金汤"],
          yin_deficiency_and_internal_heat_syndrome_2: ["养阴清肺丸", "麦味地黄丸", "青蒿鳖甲丸"],
          yin_deficiency_and_internal_heat_syndrome_3: ["针灸", "艾灸", "穴位注射", "其他"],
          yin_deficiency_and_internal_heat_syndrome_4: ["舌质淡红、少苔"],
          yin_deficiency_and_internal_heat_syndrome_5: ["脉细数"],
        },
        qi_and_yin_deficiency_evidence_1_other: '其他',
        qi_and_yin_deficiency_evidence_2_other: '其他',
        qi_and_yin_deficiency_evidence: {
          qi_and_yin_deficiency_evidence_1: ["竹叶石膏汤"],
          qi_and_yin_deficiency_evidence_2: ["六味地黄丸", "十全大补丸"],
          qi_and_yin_deficiency_evidence_3: ["针灸", "艾灸", "穴位注射", "其他"],
          qi_and_yin_deficiency_evidence_4: ["舌质淡、苔少"],
          qi_and_yin_deficiency_evidence_5: ["脉虚细数无力"],
        },
        spleen_and_kidney_yang_deficiency_syndrome_1_other: '其他',
        spleen_and_kidney_yang_deficiency_syndrome_2_other: '其他',
        spleen_and_kidney_yang_deficiency_syndrome: {
          spleen_and_kidney_yang_deficiency_syndrome_1: ["真武汤+理中汤", "金匮肾气汤"],
          spleen_and_kidney_yang_deficiency_syndrome_2: ["金匮肾气丸", "理中丸"],
          spleen_and_kidney_yang_deficiency_syndrome_3: ["针灸", "艾灸", "穴位注射", "其他"],
          spleen_and_kidney_yang_deficiency_syndrome_4: ["舌质淡、苔白滑"],
          spleen_and_kidney_yang_deficiency_syndrome_5: ["脉沉迟细弱"],
        },
        mixed_evidence_of_cold_and_heat_1_other: '其他',
        mixed_evidence_of_cold_and_heat_2_other: '其他',
        mixed_evidence_of_cold_and_heat: {
          mixed_evidence_of_cold_and_heat_1: ["半夏泻心汤", "甘草泻心汤", "乌梅汤", ],
          mixed_evidence_of_cold_and_heat_2: ["乌梅丸"],
          mixed_evidence_of_cold_and_heat_3: ["针灸", "艾灸", "穴位注射", "其他"],
          mixed_evidence_of_cold_and_heat_4: ["舌淡、苔薄白"],
          mixed_evidence_of_cold_and_heat_5: ["脉弦数"],
        },
        other: {
          other_1: ["其他"],
          other_2: ["其他"],
          other_3: ["其他"],
          other_4: ["其他"],
          other_5: ["其他"],
          other_6: ["其他"],
        }
      },
      informed_consent: {
        fvr_id: '',
        patient_signature: '',
        patient_signature_date: '',
        physician_signature: '',
        physician_signature_date: ''
      },
      possible_route_arr: {
        possible_route_of_infection_blood_transfusion: false,
        possible_route_of_infection_drugs: false,
        possible_route_of_infection_sex: false,
        possible_route_of_infection_blood_donation: false,
        possible_route_of_infection_other: false,
        possible_route_of_infection_mact: false,
      },
      occupation_select: '',
      nation_select: '',
      aids_medication_history_drug_name_select: '',
      mysql_identification_card_judge_flag: '',
      request_type_judge: '保存',
      tcm_sdac_other: '',
      search_content_datalists: [],
      recept_data: [],
      create_flag: 0,
      search_content: '',
      search_placeholder: '请输入姓名',
      com_style_1: 'border: 1px solid #aab5b4; color:#a6a6a6;',
      border_style: '1px solid #aab5b4',
      all_color_hover: '#c71c1c',
      all_background_color_hover: '#bfb8b8',
    }
  },
  methods: {
    //对tcm_sadc_tre进行解绑
    tcm_sdac_str_dispose() {
      if(!this.content_judge(this.patientfvr.tcm_sdac)) {
        if(this.patientfvr.tcm_sdac==='热毒内蕴证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('evidence_of_heat_poisoning_1_other').checked=true;
                      this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('evidence_of_heat_poisoning_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('evidence_of_heat_poisoning_2_other').checked=true;
                      this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('evidence_of_heat_poisoning_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('evidence_of_heat_poisoning_3'+idx).checked=true;
                    this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('evidence_of_heat_poisoning_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('evidence_of_heat_poisoning_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('evidence_of_heat_poisoning_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('evidence_of_heat_poisoning_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='肝郁气滞证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('liver_stagnation_and_qi_stagnation_1_other').checked=true;
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('liver_stagnation_and_qi_stagnation_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('liver_stagnation_and_qi_stagnation_2_other').checked=true;
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('liver_stagnation_and_qi_stagnation_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('liver_stagnation_and_qi_stagnation_3'+idx).checked=true;
                    this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('liver_stagnation_and_qi_stagnation_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('liver_stagnation_and_qi_stagnation_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('liver_stagnation_and_qi_stagnation_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('liver_stagnation_and_qi_stagnation_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='肺脾两虚证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('lung_and_spleen_deficiency_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('lung_and_spleen_deficiency_syndrome_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('lung_and_spleen_deficiency_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('lung_and_spleen_deficiency_syndrome_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('lung_and_spleen_deficiency_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='气虚血瘀证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('qi_deficiency_and_blood_stasis_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('qi_deficiency_and_blood_stasis_syndrome_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_deficiency_and_blood_stasis_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('qi_deficiency_and_blood_stasis_syndrome_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_deficiency_and_blood_stasis_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='阴虚内热证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('yin_deficiency_and_internal_heat_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('yin_deficiency_and_internal_heat_syndrome_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('yin_deficiency_and_internal_heat_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('yin_deficiency_and_internal_heat_syndrome_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('yin_deficiency_and_internal_heat_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='气阴两虚证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('qi_and_yin_deficiency_evidence_1_other').checked=true;
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_and_yin_deficiency_evidence_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('qi_and_yin_deficiency_evidence_2_other').checked=true;
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_and_yin_deficiency_evidence_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('qi_and_yin_deficiency_evidence_3'+idx).checked=true;
                    this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('qi_and_yin_deficiency_evidence_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_and_yin_deficiency_evidence_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('qi_and_yin_deficiency_evidence_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_and_yin_deficiency_evidence_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='脾肾阳虚证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='寒热错杂证') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('mixed_evidence_of_cold_and_heat_1_other').checked=true;
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('mixed_evidence_of_cold_and_heat_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('mixed_evidence_of_cold_and_heat_2_other').checked=true;
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other='';
                      for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                        if(this.patientfvr.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other+=this.patientfvr.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('mixed_evidence_of_cold_and_heat_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.patientfvr.tcm_sdac_tre[j]==='#') {
                    let idx = this.patientfvr.tcm_sdac_tre[j + 1];
                    document.getElementById('mixed_evidence_of_cold_and_heat_3'+idx).checked=true;
                    this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx-1]='';
                    for(let k = j + 2; k < this.patientfvr.tcm_sdac_tre.length; k ++) {
                      if (this.patientfvr.tcm_sdac_tre[k] === '/' || this.patientfvr.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx-1]+=this.patientfvr.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                document.getElementById('mixed_evidence_of_cold_and_heat_41').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('mixed_evidence_of_cold_and_heat_41').checked = true;
                }
              }
              if(num === 5) {
                document.getElementById('mixed_evidence_of_cold_and_heat_51').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('mixed_evidence_of_cold_and_heat_51').checked = true;
                }
              }
            }
          }
        }
        if(this.patientfvr.tcm_sdac==='其他型') {
          let num = 0;
          for(let i = 0; i < this.patientfvr.tcm_sdac_tre.length; i ++) {
            if(this.patientfvr.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_1_other').checked = true;
                  this.tcm_sdac_arr.other.other_1='';
                  for(let j = i + 2; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                    if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_1+=this.patientfvr.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 2) {
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_2_other').checked = true;
                  this.tcm_sdac_arr.other.other_2='';
                  for(let j = i + 2; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                    if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_2+=this.patientfvr.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 3) {
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_3_other').checked = true;
                  this.tcm_sdac_arr.other.other_3='';
                  for(let j = i + 2; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                    if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_3+=this.patientfvr.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 4) {
                document.getElementById('other_4_other').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_4_other').checked = true;
                  this.tcm_sdac_arr.other.other_4='';
                  for(let j = i + 2; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                    if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_4+=this.patientfvr.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 5) {
                document.getElementById('other_5_other').checked = false;
                if(this.patientfvr.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_5_other').checked = true;
                  this.tcm_sdac_arr.other.other_5='';
                  for(let j = i + 2; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                    if(this.patientfvr.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_5+=this.patientfvr.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 6) {
                this.tcm_sdac_arr.other.other_6='';
                for(let j = i + 1; j < this.patientfvr.tcm_sdac_tre.length; j ++) {
                  this.tcm_sdac_arr.other.other_6+=this.patientfvr.tcm_sdac_tre[j];
                }
              }
            }
          }
        }
      }
    },

    //对可能感染路径进行处理
    possible_route_dispose() {
      for(let key in this.possible_route_arr) {
        if(this.patientfvr[key]!=='') this.possible_route_arr[key]=true;
        else this.possible_route_arr[key]=false;
      }
    },

    //清除中医弹窗记录
    tcm_clean(value) {
      if(this.patientfvr.tcm_sdac!==value) {
        if(this.patientfvr.tcm_sdac==='热毒内蕴证') {
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other="其他";
          this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other="其他";
          this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[0]="针灸";
          this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[1]="艾灸";
          this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[2]="穴位注射";
          this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[3]="其他"
          document.getElementById('evidence_of_heat_poisoning_1_other').checked=false;
          document.getElementById('evidence_of_heat_poisoning_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='肝郁气滞证') {
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other="其他";
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other="其他";
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[0]="针灸";
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[1]="艾灸";
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[2]="穴位注射";
          this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[3]="其他"
          document.getElementById('liver_stagnation_and_qi_stagnation_1_other').checked=false;
          document.getElementById('liver_stagnation_and_qi_stagnation_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='肺脾两虚证') {
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other="其他";
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other="其他";
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[0]="针灸";
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[1]="艾灸";
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[2]="穴位注射";
          this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[3]="其他"
          document.getElementById('lung_and_spleen_deficiency_syndrome_1_other').checked=false;
          document.getElementById('lung_and_spleen_deficiency_syndrome_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='气虚血瘀证') {
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other="其他";
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other="其他";
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[0]="针灸";
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[1]="艾灸";
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[2]="穴位注射";
          this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[3]="其他"
          document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1_other').checked=false;
          document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='阴虚内热证') {
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other="其他";
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other="其他";
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[0]="针灸";
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[1]="艾灸";
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[2]="穴位注射";
          this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[3]="其他"
          document.getElementById('yin_deficiency_and_internal_heat_syndrome_1_other').checked=false;
          document.getElementById('yin_deficiency_and_internal_heat_syndrome_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='气阴两虚证') {
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other="其他";
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other="其他";
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[0]="针灸";
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[1]="艾灸";
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[2]="穴位注射";
          this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[3]="其他"
          document.getElementById('qi_and_yin_deficiency_evidence_1_other').checked=false;
          document.getElementById('qi_and_yin_deficiency_evidence_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='脾肾阳虚证') {
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other="其他";
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other="其他";
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[0]="针灸";
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[1]="艾灸";
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[2]="穴位注射";
          this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[3]="其他"
          document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1_other').checked=false;
          document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='寒热错杂证') {
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_1${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_2${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_3${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_4${i + 1}`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_5${i + 1}`).checked=true;
          }
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other="其他";
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other="其他";
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[0]="针灸";
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[1]="艾灸";
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[2]="穴位注射";
          this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[3]="其他"
          document.getElementById('mixed_evidence_of_cold_and_heat_1_other').checked=false;
          document.getElementById('mixed_evidence_of_cold_and_heat_2_other').checked=false;
        }
        if(this.patientfvr.tcm_sdac==='其他型') {
          for(let i = 0; i < this.tcm_sdac_arr.other.other_1.length; i ++) {
            document.getElementById(`other_1_other`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.other.other_2.length; i ++) {
            document.getElementById(`other_2_other`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.other.other_3.length; i ++) {
            document.getElementById(`other_3_other`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.other.other_4.length; i ++) {
            document.getElementById(`other_4_other`).checked=true;
          }
          for(let i = 0; i < this.tcm_sdac_arr.other.other_5.length; i ++) {
            document.getElementById(`other_5_other`).checked=true;
          }
          this.tcm_sdac_arr.other.other_1="其他";
          this.tcm_sdac_arr.other.other_2="其他";
          this.tcm_sdac_arr.other.other_3="其他";
          this.tcm_sdac_arr.other.other_4="其他";
          this.tcm_sdac_arr.other.other_5="其他";
          this.tcm_sdac_arr.other.other_6="其他";
        }
      }
    },

    //中医弹窗最后结果的处理
    tcm_dispose() {
      if(this.content_judge(this.patientfvr.tcm_sdac)) {
        this.notification_all("关联失败:症状未选择")
        return ;
      }
      //this.patientfvr.aids_medication_history_drug_name='';
      if(this.patientfvr.tcm_sdac==='热毒内蕴证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1[i];
            //this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1[i] + " ";
          }
        }

        if(document.getElementById('evidence_of_heat_poisoning_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2[i] + " ";
          }
        }

        if(document.getElementById('evidence_of_heat_poisoning_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5[i]
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='肝郁气滞证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1[i] + " ";
          }
        }

        if(document.getElementById('liver_stagnation_and_qi_stagnation_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2[i] + " ";
          }
        }

        if(document.getElementById('liver_stagnation_and_qi_stagnation_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='肺脾两虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1[i] + " ";
          }
        }

        if(document.getElementById('lung_and_spleen_deficiency_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2[i] + " ";
          }
        }

        if(document.getElementById('lung_and_spleen_deficiency_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='气虚血瘀证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1[i] + " ";
          }
        }

        if(document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2[i] + " ";
          }
        }

        if(document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='阴虚内热证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1[i] + " ";
          }
        }

        if(document.getElementById('yin_deficiency_and_internal_heat_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2[i] + " ";
          }
        }

        if(document.getElementById('yin_deficiency_and_internal_heat_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='气阴两虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1[i] + " ";
          }
        }

        if(document.getElementById('qi_and_yin_deficiency_evidence_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2[i] + " ";
          }
        }

        if(document.getElementById('qi_and_yin_deficiency_evidence_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='脾肾阳虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1[i] + " ";
          }
        }

        if(document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2[i] + " ";
          }
        }

        if(document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='寒热错杂证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1[i] + " ";
          }
        }

        if(document.getElementById('mixed_evidence_of_cold_and_heat_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2[i];
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2[i] + " ";
          }
        }

        if(document.getElementById('mixed_evidence_of_cold_and_heat_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other;
          // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other + " ";
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_3${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_4${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4[i];
            this.patientfvr.tongue_image=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5[i];
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5[i];
          }
        }

        this.patientfvr.tcm_sdac_tre=str;
      }
      if(this.patientfvr.tcm_sdac==='其他型')  {
        let str = '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_1_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_1;
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.other_1 + " ";
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_2_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_2;
            // this.patientfvr.aids_medication_history_drug_name+=this.tcm_sdac_arr.other_2 + " ";
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_3_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_3;
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_4_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_4;
            this.patientfvr.tongue_image=this.tcm_sdac_arr.other.other_4;
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_5_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_5;
            this.patientfvr.pulse_pattern=this.tcm_sdac_arr.other.other_5;
          }
        }
        str += '/';
        str += this.tcm_sdac_arr.other.other_6;
        this.patientfvr.tcm_sdac_tre=str;
      }

      this.notification_all("关联数据成功");
    },

    pop_ups_content_1() {
      this.search_placeholder='请输入姓名'
      this.search_content='';
      document.getElementById('pop-ups').style.display='none';
    },
    pop_ups_content_2() {
      this.search_placeholder='请输入身份证号码'
      this.search_content='';
      document.getElementById('pop-ups').style.display='none';
    },
    display_change() {
      document.getElementById('pop-ups').style.display='block';
    },
    pop_ups_mouseleave(id) {
      document.getElementById('expend').style.height=0;
      document.getElementById(id).style.display='none';
    },
    all_background_color_mouseenter(id) {
      document.getElementById(id).style.backgroundColor = this.all_background_color_hover;
    },
    all_background_color_mouseleave(id) {
      document.getElementById(id).style.backgroundColor='#f8f4eb'
    },

    //点击绑定
    click1(id, value) {
      let flag = document.getElementById(id).checked;

      //淋巴结肿大点击连接
      if(flag===true) {
        if(id==='head_and_neck_enlarged_lymph_nodes_option1') {
          this.patientfvr.head_and_neck_enlarged_lymph_nodes=value;
        } else if(id === 'groin_enlarged_lymph_nodes_option1') {
          this.patientfvr.groin_enlarged_lymph_nodes=value;
        } else if(id === 'underarm_enlarged_lymph_nodes_option1') {
          this.patientfvr.underarm_enlarged_lymph_nodes=value;
        }
      }
      else {
        if(id==='head_and_neck_enlarged_lymph_nodes_option1') {
          this.patientfvr.head_and_neck_enlarged_lymph_nodes='';
        } else if(id ==='groin_enlarged_lymph_nodes_option1') {
          this.patientfvr.groin_enlarged_lymph_nodes='';
        } else if(id === 'underarm_enlarged_lymph_nodes_option1') {
          this.patientfvr.underarm_enlarged_lymph_nodes='';
        }
      }

      if(id==='AIDS_medication_history_whether_option2') {
        if(flag===true) {
          this.patientfvr.aids_medication_history_type = '';
          document.getElementById('AIDS_medication_history_type_option1').checked = false;
          document.getElementById('AIDS_medication_history_type_option2').checked = false;
          document.getElementById('AIDS_medication_history_type_option3').checked = false;
        }
      }
    },

    // 返回当前日期（格式：yyyy-mm-dd）
    getCurrentDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = (today.getMonth() + 1).toString().padStart(2, '0'); // 月份从 0 开始，需要加 1 并补充 0
      const dd = today.getDate().toString().padStart(2, '0'); // 补充 0
      return `${yyyy}-${mm}-${dd}`;
    },

    //可能感染途径点击
    possible_routes(id, key, value) {
      if(document.getElementById(id).checked) {
        this.patientfvr[key]=value;
      } else {
        this.patientfvr[key]='';
      }
    },

    //搜素点击
    async search_click() {
      if(this.search_content.length > 0) {
        for(let key in this.patientfvr) {
          this.patientfvr[key] = '';
        }

        this.init();

        await this.request_connect_search(this.search_placeholder, this.search_content);

        this.possible_route_dispose();

        if(this.patientfvr.head_and_neck_enlarged_lymph_nodes==='') {
          document.getElementById('head_and_neck_enlarged_lymph_nodes_option1').checked=false;
        }
        if(this.patientfvr.underarm_enlarged_lymph_nodes==='') {
          document.getElementById('underarm_enlarged_lymph_nodes_option1').checked=false;
        }
        if(this.patientfvr.groin_enlarged_lymph_nodes==='') {
          document.getElementById('groin_enlarged_lymph_nodes_option1').checked=false;
        }


        if(this.search_placeholder==='请输入姓名') {
          let num = this.search_content_datalists.length * 30;
          document.getElementById('expend').style.height= num.toString() + "px";
          document.getElementById('search_results_pop_up').style.display='block';
        } else {
          if(this.search_content_datalists.length > 0) {
            this.create_flag = 1;
            this.request_type_judge='保存';
          }
        }

        if(this.search_content_datalists.length === 0) {
          if(this.search_placeholder==='请输入姓名') {
            this.notification_all("没有姓名为: " + this.search_content + " 的病人");
          } else {
            this.notification_all("没有身份证号为: " + this.search_content + " 的病人");
          }
        }
      } else {
        this.notification_all("搜索框为空");
      }
    },

    //搜素内容点击
    async search_content_datalist_click (identification_card) {
      this.request_type_judge="保存";

      document.getElementById('expend').style.height= 0;
      document.getElementById('search_results_pop_up').style.display='none';
      this.create_flag=1;
      await this.request_connect_search('请输入身份证号码', identification_card);
      this.tcm_sdac_str_dispose();
    },

    //判断数据中该身份证是否已存在
    async mysql_identification_card_judge(identification_card) {
      await this.$request.get("/patientfvr/fvr_select_identification_card/" + identification_card)
          .then(res=> {
            this.mysql_identification_card_judge_flag = (res.data !== null);
          })
    },

    //搜素请求连接
    async request_connect_search(content, value) {
      //按姓名请求
      if(content === '请输入姓名') {

        await this.$request.get("/patientfvr/fvr_select_name/" + value)
            .then(res => {
              while(this.search_content_datalists.length > 0) {
                this.search_content_datalists.pop();
              }

              for(let i = 0; i < res.data.length; i ++) {
                this.search_content_datalists.push({fvr_id: res.data[i].fvr_id, name: res.data[i].name, identification_card: res.data[i].identification_card});
              }
            })
      }

      //按身份证请求
      if(content === '请输入身份证号码') {
        await this.$request.get("/patientfvr/fvr_select_identification_card/" + value)
            .then(res=> {
              this.recept_data=res.data;
              while(this.search_content_datalists.length > 0) {
                this.search_content_datalists.pop();
              }
              if(res.data===null) {
                return ;
              }
              this.search_content_datalists.push({fvr_id: res.data.fvr_id, name: res.data.name, identification_card: res.data.identification_card});
              this.recept_data_dispose();
            })
      }

      return true;
    },

    //判断是否为空为null
    content_judge(value) {
      return value === null || value === '';
    },

    //接收数据的处理
    recept_data_dispose() {
      for(let key in this.recept_data) {
        if(!this.content_judge(this.recept_data[key])) {
          this.patientfvr[key] = this.recept_data[key];
        }
      }

      this.$store.dispatch('updatepatientfivuse', this.patientfvr.fvr_id);

      //获取身份证上相关的信息
      if(!this.content_judge(this.patientfvr.identification_card)) {
        let value = this.patientfvr.identification_card;
        this.patientfvr.birthday=value.substring(6, 10)+'-'+value.substring(10,12)+'-'+value.substring(12,14);
        let current_date = this.getCurrentDate();
        let birthday = this.patientfvr.birthday;
        let year = current_date.substring(0, 4) - birthday.substring(0, 4);
        let month = current_date.substring(5, 7) - birthday.substring(5, 7);
        let day = current_date.substring(8, 10) - birthday.substring(8, 10);
        this.patientfvr.age = year - (month + day !== 2);
        if(this.patientfvr.identification_card[16]%2===0) {
          this.patientfvr.gender='女'
        } else {
          this.patientfvr.gender='男'
        }
      }

      //中医辩证分型其他型
      if(!this.content_judge(this.patientfvr.tcm_sdac) && this.patientfvr.tcm_sdac.length > 3 && this.patientfvr.tcm_sdac[2]==='型') {
        this.tcm_sdac_other = this.patientfvr.tcm_sdac.substring(3, this.patientfvr.tcm_sdac.length);
        this.patientfvr.tcm_sdac = this.patientfvr.tcm_sdac.substring(0, 3);
        document.getElementById('TCM_sdac_other').style.display='block';
      }

      //淋巴结肿大
      if(!this.content_judge(this.patientfvr.head_and_neck_enlarged_lymph_nodes)) {
        document.getElementById('head_and_neck_enlarged_lymph_nodes_option1').checked=true;
      }
      if(!this.content_judge(this.patientfvr.groin_enlarged_lymph_nodes)) {
        document.getElementById('groin_enlarged_lymph_nodes_option1').checked=true;
      }
      if(!this.content_judge(this.patientfvr.underarm_enlarged_lymph_nodes)) {
        document.getElementById('underarm_enlarged_lymph_nodes_option1').checked=true;
      }

//       this.patientfvr.fvr_id=this.recept_data.fvr_id;
//       this.patientfvr.name=this.recept_data.name;
//       this.patientfvr.create_by = this.recept_data.create_by;
//       this.patientfvr.create_time = this.recept_data.create_time;
//       this.patientfvr.gender = this.recept_data.gender;
//       this.patientfvr.age = this.recept_data.age;
//       this.patientfvr.birthday = this.recept_data.birthday;
//       this.patientfvr.nation = this.recept_data.nation;
//       this.patientfvr.marital_status = this.recept_data.marital_status;
//       this.patientfvr.occupation = this.recept_data.occupation;
//       this.patientfvr.educational_level = this.recept_data.educational_level;
//       this.patientfvr.telephone = this.recept_data.telephone;
//       this.patientfvr.email = this.recept_data.email;
//       this.patientfvr.medical_history_provider = this.recept_data.medical_history_provider;
//       this.patientfvr.identification_card = this.recept_data.identification_card;
//       this.patientfvr.mailing_address = this.recept_data.mailing_address;
//       this.patientfvr.Postal_code = this.recept_data.Postal_code;
//       this.patientfvr.first_visit_time = this.recept_data.first_visit_time;
//       this.patientfvr.hiv_antibody_diagnosis = this.recept_data.hiv_antibody_diagnosis;
//       this.patientfvr.detection_time = this.recept_data.detection_time;
//       this.patientfvr.possible_time_of_infection = this.recept_data.possible_time_of_infection;
//       this.patientfvr.possible_route_of_infection_blood_transfusion = this.recept_data.possible_route_of_infection_blood_transfusion;
//       this.patientfvr.possible_route_of_infection_drugs = this.recept_data.possible_route_of_infection_drugs;
//       this.patientfvr.possible_route_of_infection_sex = this.recept_data.possible_route_of_infection_sex;
//       this.patientfvr.possible_route_of_infection_blood_donation = this.recept_data.possible_route_of_infection_blood_donation;
//       this.patientfvr.possible_route_of_infection_other = this.recept_data.possible_route_of_infection_other;
//       this.patientfvr.possible_route_of_infection_mact = this.recept_data.possible_route_of_infection_mact;
//       this.patientfvr.cardinal_symptom = this.recept_data.cardinal_symptom;
//       this.patientfvr.history_of_present_illness = this.recept_data.history_of_present_illness;
//       this.patientfvr.past_medical_history = this.recept_data.past_medical_history;
//       this.patientfvr.personal_history = this.recept_data.personal_history;
//       this.patientfvr.family_history = this.recept_data.family_history;
//       this.patientfvr.marital_history = this.recept_data.marital_history;
//       this.patientfvr.aids_medication_history_whether = this.recept_data.aids_medication_history_whether;
//       this.patientfvr.aids_medication_history_type = this.recept_data.aids_medication_history_type;
//       this.patientfvr.aids_medication_history_drug_name = this.recept_data.aids_medication_history_drug_name;
//       this.patientfvr.aids_medication_history_drug_date = this.recept_data.aids_medication_history_drug_date;
//       this.patientfvr.aids_medication_history_dose = this.recept_data.aids_medication_history_dose;
//       this.patientfvr.temprature = this.recept_data.temprature;
//       this.patientfvr.respiration = this.recept_data.respiration;
//       this.patientfvr.pulse = this.recept_data.pulse;
//       this.patientfvr.blood_pressure = this.recept_data.blood_pressure;
//       this.patientfvr.physique = this.recept_data.physique;
//       this.patientfvr.nourishment = this.recept_data.nourishment;
//       this.patientfvr.consciousness = this.recept_data.consciousness;
//       this.patientfvr.skin_condition = this.recept_data.skin_condition;
//       this.patientfvr.mucosa = this.recept_data.mucosa;
//       this.patientfvr.head_and_neck_enlarged_lymph_nodes = this.recept_data.head_and_neck_enlarged_lymph_nodes;
//       this.patientfvr.underarm_enlarged_lymph_nodes = this.recept_data.underarm_enlarged_lymph_nodes;
//       this.patientfvr.groin_enlarged_lymph_nodes = this.recept_data.groin_enlarged_lymph_nodes;
//       this.patientfvr.chest_including_heart_and_lung = this.recept_data.chest_including_heart_and_lung;
//       this.patientfvr.abdomen_including_liver_and_spleen = this.recept_data.abdomen_including_liver_and_spleen;
//       this.patientfvr.limbs = this.recept_data.limbs;
//       this.patientfvr.tongue_image = this.recept_data.tongue_image;
//       this.patientfvr.pulse_pattern = this.recept_data.pulse_pattern;
//       this.patientfvr.diagnosis = this.recept_data.diagnosis;
//       this.patientfvr.other_diseases = this.recept_data.other_diseases;
//       this.patientfvr.tcm_sdac = this.recept_data.tcm_sdac;
    },

    //失去焦点1
    blur1(id, value) {
      //身份证输入连接
      if(id==='fvr_Identification_card' && value.length===18) {
        this.patientfvr.birthday=value.substring(6, 10)+'-'+value.substring(10,12)+'-'+value.substring(12,14);
        let current_date = this.getCurrentDate();
        let birthday = this.patientfvr.birthday;
        let year = current_date.substring(0, 4) - birthday.substring(0, 4);
        let month = current_date.substring(5, 7) - birthday.substring(5, 7);
        let day = current_date.substring(8, 10) - birthday.substring(8, 10);
        this.patientfvr.age = year - (month + day !== 2);
        if(this.patientfvr.identification_card[16]%2===0) {
          this.patientfvr.gender='女'
        } else {
          this.patientfvr.gender='男'
        }
      }

      //淋巴结肿大输入连接
      if(id==='fvr_head_and_neck_enlarged_lymph_nodes' && this.patientfvr.head_and_neck_enlarged_lymph_nodes.length > 0) {
        document.getElementById('head_and_neck_enlarged_lymph_nodes_option1').checked = true;
      }
      if(id==='fvr_underarm_enlarged_lymph_nodes' && this.patientfvr.underarm_enlarged_lymph_nodes.length > 0) {
        document.getElementById('underarm_enlarged_lymph_nodes_option1').checked = true;
      }
      if(id==='fvr_groin_enlarged_lymph_nodes' && this.patientfvr.groin_enlarged_lymph_nodes.length > 0) {
        document.getElementById('groin_enlarged_lymph_nodes_option1').checked = true;
      }

      //初诊时间关联
      if(id==='first_visit_time_input') {
        this.patientfvr.detection_time=this.patientfvr.first_visit_time;
        this.patientfvr.aids_medication_history_drug_date=this.patientfvr.first_visit_time;
        this.patientfvr.possible_time_of_infection=this.patientfvr.first_visit_time;
      }

      //民族
      if(id==='nation_select') {
        this.nation_select=this.patientfvr.nation;
      }

      //职业
      if(id==='occupation_select') {
        this.occupation_select=this.patientfvr.occupation
      }

      //药物名称
      if(id==='aids_medication_history_drug_name_select') {
        this.aids_medication_history_drug_name_select=this.patientfvr.aids_medication_history_drug_name
      }
    },

    //初始化
    init() {
      this.adminuser.name = this.$store.getters.getadminuser;
      // this.tcm_sdac_click("TCM_sdac_option1");
      // // document.getElementById('TCM_sdac_other').style.display='none';
      // // document.getElementById('TCM_sdac_other').style.display='none';

      if(this.patientfvr.nation==='') {
        this.patientfvr.nation='汉族'
        this.nation_select='汉族'
      }
      if(this.patientfvr.first_visit_time === '') {
        this.patientfvr.first_visit_time = this.getCurrentDate();
      }

      if(this.patientfvr.created_time==='') {
        this.patientfvr.created_time = this.getCurrentDate();
      }

      if(this.patientfvr.detection_time==='') {
        this.patientfvr.detection_time=this.getCurrentDate();
      }
      if(this.patientfvr.possible_time_of_infection==='') {
        this.patientfvr.possible_time_of_infection=this.getCurrentDate();
      }
      if(this.patientfvr.aids_medication_history_drug_date==='') {
        this.patientfvr.aids_medication_history_drug_date=this.getCurrentDate();
      }
      if(this.patientfvr.created_by === '') {
        this.patientfvr.created_by=this.adminuser.name;
      }
    },

    // //中医辩证分型其他型弹窗
    // tcm_sdac_click(id) {
    //   if(id === 'TCM_sdac_option8') {
    //     document.getElementById('TCM_sdac_other').style.display='block';
    //   } else {
    //     document.getElementById('TCM_sdac_other').style.display='none';
    //     this.tcm_sdac_other='';
    //   }
    // },

    //通知处理
    notification_dispose(key, value, len) {
      if(!this.content_judge(this.patientfvr[key]) && this.patientfvr[key].length > len) {
        this.notification_all("保存失败:"+value+"字段长度超过"+len+"位");
        return true;
      }
      return false;
    },

    //日期通知处理
    notification_date_dispose(key, value, len) {
      if(!this.content_judge(this.patientfvr[key]) && this.patientfvr[key].length > len) {
        this.notification_all("保存失败:"+value+"，年份长度可能超过4位，月份长度可能超过2位，日期长度可能超过2位");
        return true;
      }
      return false;
    },

    //保存点击
    async save_click() {
      if(this.create_flag===0) {
        this.notification_all("保存失败:还未新建或者查询");
        return ;
      }

      if(this.patientfvr.identification_card.length !== 18) {
        this.notification_all("保存失败:身份证长度不等于18位");
        return ;
      }

      if(this.notification_dispose("nation", "民族", 16)) {return ;}
      if(this.notification_dispose("name", "病人姓名", 16)) {return ;}
      if(this.notification_dispose("age", "年龄", 3)) {return ;}
      if(this.notification_date_dispose("birthday", "出生日期", 10)) {return ;}
      if(this.notification_dispose("occupation", "职业", 16)) {return ;}
      if(this.notification_dispose("telephone", "电话", 11)) {return ;}
      if(this.notification_dispose("email", "邮箱", 32)) {return ;}
      if(this.notification_dispose("mailing_address", "通讯地址", 32)) {return ;}
      if(this.notification_dispose("postal_code", "邮编", 32)) {return ;}
      if(this.notification_dispose("cardinal_symptom", "主诉", 32)) {return ;}
      if(this.notification_dispose("history_of_present_illness", "现病史", 128)) {return ;}
      if(this.notification_dispose("past_medical_history", "既往史", 128)) {return ;}
      if(this.notification_dispose("personal_history", "个人史", 128)) {return ;}
      if(this.notification_dispose("family_history", "家族史", 128)) {return ;}
      if(this.notification_dispose("marital_history", "婚姻史", 128)) {return ;}
      if(this.notification_dispose("aids_medication_history_drug_name", "艾滋病用药史(药物名称)", 64)) {return ;}
      if(this.notification_dispose("aids_medication_history_dose", "艾滋病用药史(用药剂量)", 32)) {return ;}
      if(this.notification_dispose("temprature", "T(体温)", 5)) {return ;}
      if(this.notification_dispose("respiration", "R(呼吸)", 8)) {return ;}
      if(this.notification_dispose("pulse", "P(脉搏)", 8)) {return ;}
      if(this.notification_dispose("blood_pressure", "BP(血压)", 8)) {return ;}
      if(this.notification_dispose("tongue_image", "舌象", 16)) {return ;}
      if(this.notification_dispose("pulse_pattern", "脉象", 16)) {return ;}
      if(this.notification_dispose("other_diseases", "其他疾病", 32)) {return ;}
      if(this.notification_date_dispose("first_visit_time", "初诊时间", 10)) {return ;}
      if(this.notification_date_dispose("detection_time", "检出时间", 10)) {return ;}
      if(this.notification_date_dispose("possible_time_of_infection", "可能感染时间", 10)) {return ;}
      if(this.notification_date_dispose("aids_medication_history_drug_date", "艾滋病用药史(药物时间)", 10)) {return ;}

      this.patientfvr.tcm_sdac=this.patientfvr.tcm_sdac+this.tcm_sdac_other;
      if(this.patientfvr.tcm_sdac.length > 16) {
        this.notification_all("保存失败:中医辩证分型（其他型）长度超过13");
      }

      if(this.request_type_judge==="保存") {
        await this.$request.put("/patientfvr/fvr_select_update", this.patientfvr)
            .then((res)=> {
              this.notification_all("保存成功");
            })

        this.informed_consent.fvr_id=this.patientfvr.fvr_id;
        this.informed_consent.patient_signature=this.patientfvr.name;

        await this.$request.put("/informedConsent/informed_consent_update", this.informed_consent)
            .then((res) => {
              console.log(res);
            })
      }

      if(this.request_type_judge==='新建') {
        await this.mysql_identification_card_judge(this.patientfvr.identification_card)
        if(this.mysql_identification_card_judge_flag) {
          this.notification_all("该身份证号码已存在")
          return ;
        }

        this.request_type_judge='保存';
        await this.$request.post("/patientfvr/fvr_select_add", this.patientfvr)
            .then((res) => {
              this.notification_all("保存成功");
            })

        await this.$request.get("/patientfvr/fvr_select_identification_card/" + this.patientfvr.identification_card)
            .then(res=> {
              this.patientfvr.fvr_id=res.data.fvr_id;
              this.informed_consent.fvr_id=res.data.fvr_id;
              this.informed_consent.patient_signature=res.data.name;
              this.$store.dispatch('updatepatientfivuse', this.patientfvr.fvr_id);
            })

        await this.$request.post("/informedConsent/informed_consent_add", this.informed_consent)
            .then((res) => {
            })
      }

      if(!this.content_judge(this.patientfvr.tcm_sdac) && this.patientfvr.tcm_sdac.length > 3 && this.patientfvr.tcm_sdac[2]==='型') {
        this.tcm_sdac_other = this.patientfvr.tcm_sdac.substring(3, this.patientfvr.tcm_sdac.length);
        this.patientfvr.tcm_sdac = this.patientfvr.tcm_sdac.substring(0, 3);
      }
    },

    //新建点击
    async create_click() {
      this.create_flag=1;
      this.request_type_judge="新建";

      for(let key in this.patientfvr) {
        this.patientfvr[key] = '';
      }

      this.init();

      this.notification_all("新建成功");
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

    //职业选择
    occupation_select_click() {
      this.patientfvr.occupation=this.occupation_select;
    },

    //民族选择
    nation_select_click() {
      this.patientfvr.nation=this.nation_select;
    },

    //药物名称选择
    aids_medication_history_drug_name_select_click() {
      this.patientfvr.aids_medication_history_drug_name=this.aids_medication_history_drug_name_select;
    },

  },
  mounted() {

  },
  async created() {
    this.patientfvr.fvr_id=this.$store.getters.getpatientfivuse.id;
    this.init();

    if(this.content_judge(this.patientfvr.fvr_id)) {
      return ;
    }

    this.create_flag=1;
    await this.$request.get("/patientfvr/fvr_select_fvr_id/" + this.patientfvr.fvr_id)
        .then((res) => {
          for(let key in this.patientfvr) {
            if(!this.content_judge(res.data[key])) {
              this.patientfvr[key]=res.data[key]
            }
          }
        })

    if(!this.content_judge(this.patientfvr.occupation)) {
      this.occupation_select=this.patientfvr.occupation;
    }
    if(this.patientfvr.head_and_neck_enlarged_lymph_nodes!=='') {
      document.getElementById('head_and_neck_enlarged_lymph_nodes_option1').checked=true;
    }
    if(this.patientfvr.underarm_enlarged_lymph_nodes!=='') {
      document.getElementById('underarm_enlarged_lymph_nodes_option1').checked=true;
    }
    if(this.patientfvr.groin_enlarged_lymph_nodes!=='') {
      document.getElementById('groin_enlarged_lymph_nodes_option1').checked=true;
    }

    this.possible_route_dispose();

    this.tcm_sdac_str_dispose();
  }
}
</script>

<template>
  <div>
    <!--    搜素栏-->
    <div style="width: 100%; height: 50px; display: flex; align-items: center">
      <div style="display: flex; width: 320px; height: 30px; border-radius: 15px; border: 2px solid #aab5b4; margin-left: 50px; align-items: center; ">
        <input style="width: 280px; margin-left: 10px; border: none; outline: none;" name="search_content2"
               :placeholder="search_placeholder" v-model="search_content" @blur="blur1('search_content2', search_content)">
      </div>

      <div style="width: 200px; box-sizing: border-box; height: 50px; padding-left: 50px; margin-top: 10px;"  @mouseleave="pop_ups_mouseleave('search_results_pop_up')">
        <el-button class="el-icon-search" style="background-color: #e8e8e8" @click="search_click"></el-button>

        <!--    搜索结果弹窗-->
        <div style="width:350px; margin-top: 10px" id="search_results_pop_up">
          <div style="width: 350px; height: 30px; font-size: 18px; padding-left: 10px; box-sizing: border-box;
               background-color: #f8f4eb; display: flex; align-items: center; justify-content: space-around"
               :style="{border: border_style}" v-for="(item, idx) in search_content_datalists" :key="idx"
               :id="'search_results_pop_up'+idx" @click="search_content_datalist_click(item.identification_card)"
               @mouseleave="all_background_color_mouseleave('search_results_pop_up'+idx)"
               @mouseenter="all_background_color_mouseenter('search_results_pop_up'+idx)">
            {{item.identification_card}}
            <div style="width:10px"></div>
            {{item.name}}
          </div>
        </div>
      </div>

      <div style="width:300px; height: 50px; display: flex;" @mouseleave="pop_ups_mouseleave('pop-ups')">
        <el-button style="width: 100px; background-color: #e8e8e8; border-radius: 25px; font-size: 16px;" @click="display_change">查询方法</el-button>
        <!--弹窗-->
        <div class="pop-ups" style="width: 200px;" :style="{border:border_style}" id="pop-ups">
          <div :style="com_style_1" style="width:100%;height:50%;padding-left:20px;box-sizing:border-box" @click="pop_ups_content_1" @mouseleave="all_background_color_mouseleave('pop_ups_content_1')"
               @mouseenter="all_background_color_mouseenter('pop_ups_content_1')" id="pop_ups_content_1">请输入姓名</div>
          <div :style="com_style_1" style="width:100%;height:50%;padding-left:20px;box-sizing:border-box" @click="pop_ups_content_2" @mouseleave="all_background_color_mouseleave('pop_ups_content_2')"
               @mouseenter="all_background_color_mouseenter('pop_ups_content_2')" id="pop_ups_content_2">请输入身份证号码</div>
        </div>
      </div>

      <div style="width: 300px; display: flex; justify-content: space-around">
        <el-button type="primary" @click="save_click">保存</el-button>
        <el-button type="primary" @click="create_click">新建</el-button>
      </div>
    </div>

    <div style="width: 100%;" id="expend"></div>
    <div style="margin-left: 50px; font-size: 20px; color: red;" v-if="create_flag===0">还未查到或新建病人信息</div>

    <!--表格-->
    <div style="margin-top:10px; margin-left:2%; width:95%;" :style="{border:border_style}">
      <div style="display:flex; align-items:center;">
        <div class="ceil_33_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          姓名: <input style="width:80%;" v-model="patientfvr.name"  placeholder="请输入姓名">
        </div>

        <div class="ceil_33_30_1" :style="{border:border_style}" style="display:flex;align-items:center;">
          性别:
          <div style="width:80%; display:flex; align-items:center; ">
            <div style="width: 2%"></div>
            <div style="width: 28%;display:flex; align-items:center;">
              <label for="option1">男</label>
              <div style="width: 5px"></div>
              <input type="radio" name="gender" id="option1" value="男" v-model="patientfvr.gender">
              <label for="option1"></label>
            </div>
            <div style="width: 30%; display:flex; align-items:center;">
              <label for="option2">女</label>
              <div style="width: 5px"></div>
              <input type="radio" name="gender" id="option2" value="女" v-model="patientfvr.gender">
              <label for="option2"></label>
            </div>

            <div style="width: 40%; display:flex; align-items:center;">
              <label for="option3">不确定</label>
              <div style="width: 5px"></div>
              <input type="radio" name="gender" id="option3" value="不确定" v-model="patientfvr.gender">
              <label for="option3"></label>
            </div>

          </div>
        </div>

        <div class="ceil_34_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          年龄:<input style="width:40px;" v-model="patientfvr.age">岁
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          出生日期:<input type="date" v-model="patientfvr.birthday">
        </div>
        <div  class="ceil_33_30_2" :style="{border:border_style}" style="display: flex; align-items: center">
          民族:<input style="width:60%; height: 70%;" v-model="patientfvr.nation" @blur="blur1('nation_select')">
          <select style="height: 80%; background-color: #f8f4eb; width: 15%;" name="nationn_select" id="nation_select_option1" v-model="nation_select" @click="nation_select_click">
            <option value=""></option>
            <option value="汉族">汉族</option>
            <option value="蒙古族">蒙古族</option>
            <option value="回族">回族</option>
            <option value="藏族">藏族</option>
            <option value="维吾尔族">维吾尔族</option>
            <option value="苗族">苗族</option>
            <option value="彝族">彝族</option>
            <option value="壮族">壮族</option>
            <option value="布依族">布依族</option>
            <option value="朝鲜族">朝鲜族</option>
            <option value="满族">满族</option>
            <option value="侗族">侗族</option>
            <option value="瑶族">瑶族</option>
            <option value="白族">白族</option>
            <option value="土家族">土家族</option>
            <option value="哈尼族">哈尼族</option>
            <option value="哈萨克族">哈萨克族</option>
            <option value="傣族">傣族</option>
            <option value="黎族">黎族</option>
            <option value="僳僳族">僳僳族</option>
            <option value="佤族">佤族</option>
            <option value="俄罗斯族">俄罗斯族</option>
            <option value="鄂温克族">鄂温克族</option>
            <option value="德昂族">德昂族</option>
            <option value="保安族">保安族</option>
            <option value="裕固族">裕固族</option>
            <option value="京族">京族</option>
            <option value="塔塔尔族">塔塔尔族</option>
            <option value="独龙族">独龙族</option>
            <option value="鄂伦春族">鄂伦春族</option>
            <option value="赫哲族">赫哲族</option>
            <option value="门巴族">门巴族</option>
            <option value="珞巴族">珞巴族</option>
            <option value="基诺族">基诺族</option>
            <option value="仫佬族">仫佬族</option>
            <option value="羌族">羌族</option>
            <option value="布朗族">布朗族</option>
            <option value="撒拉族">撒拉族</option>
            <option value="毛南族">毛南族</option>
            <option value="仡佬族">仡佬族</option>
            <option value="锡伯族">锡伯族</option>
            <option value="阿昌族">阿昌族</option>
            <option value="普米族">普米族</option>
            <option value="塔吉克族">塔吉克族</option>
            <option value="怒族">怒族</option>
            <option value="乌孜别克族">乌孜别克族</option>
            <option value="畲族">畲族</option>
            <option value="高山族">高山族</option>
            <option value="拉祜族">拉祜族</option>
            <option value="水族">水族</option>
            <option value="东乡族">东乡族</option>
            <option value="纳西族">纳西族</option>
            <option value="景颇族">景颇族</option>
            <option value="柯尔克孜族">柯尔克孜族</option>
            <option value="土族">土族</option>
            <option value="达斡尔族">达斡尔族</option>
          </select>

        </div>
        <div  class="ceil_34_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          婚状:
          <div style="width:80%; display: flex;justify-content: space-around">

            <div style="width: 25%; display:flex; align-items:center;">
              <label for="marital_status_option1">已婚</label>
              <div style="width: 5px"></div>
              <input type="radio" name="marital_status" id="marital_status_option1" value="已婚" v-model="patientfvr.marital_status">
              <label for="marital_status_option1"></label>
            </div>

            <div style="width: 25%; display:flex; align-items:center;">
              <label for="marital_status_option2">未婚</label>
              <div style="width: 5px"></div>
              <input type="radio" name="marital_status" id="marital_status_option2" value="未婚" v-model="patientfvr.marital_status">
              <label for="marital_status_option2"></label>
            </div>

            <div style="width: 25%; display:flex; align-items:center;">
              <label for="marital_status_option3">离异</label>
              <div style="width: 5px"></div>
              <input type="radio" name="marital_status" id="marital_status_option3" value="离异" v-model="patientfvr.marital_status">
              <label for="marital_status_option3"></label>
            </div>

            <div style="width: 25%;display:flex; align-items:center;">
              <label for="marital_status_option4">丧偶</label>
              <div style="width: 5px"></div>
              <input type="radio" name="marital_status" id="marital_status_option4" value="丧偶" v-model="patientfvr.marital_status">
              <label for="marital_status_option4"></label>
            </div>
          </div>
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_1" :style="{border:border_style}" style="display: flex; align-items: center">
          职业: <input style="width:60%; height: 70%;" v-model="patientfvr.occupation" @blur="blur1('occupation_select')">
          <select style="height: 80%; background-color: #f8f4eb; width: 15%;" name="occupation_select" id="occupation_select_option1" v-model="occupation_select" @click="occupation_select_click">
            <option value=""></option>
            <option value="学生">学生</option>
            <option value="老师">老师</option>
            <option value="医生">医生</option>
            <option value="护士">护士</option>
            <option value="工人">工人</option>
            <option value="军人">军人</option>
            <option value="农民">农民</option>
            <option value="警察">警察</option>
            <option value="外卖员">外卖员</option>
          </select>
        </div>
        <div  class="ceil_33_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          电话: <input style="width:80%;" v-model="patientfvr.telephone">
        </div>
        <div  class="ceil_34_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          身份证: <input style="width:76%;" id="fvr_Identification_card" v-model="patientfvr.identification_card" @blur="blur1('fvr_Identification_card', patientfvr.identification_card)">
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          邮箱: <input style="width:80%;" v-model="patientfvr.email">
        </div>
        <div  class="ceil_33_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          邮编: <input style="width:80%;" v-model="patientfvr.postal_code">
        </div>
        <div  class="ceil_34_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          通讯地址: <input style="width:70%;" v-model="patientfvr.mailing_address">
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          病史提供人:
          <div style="width:65%; display: flex; justify-content: space-around">
            <div style="width: 33%; display:flex; align-items:center;">
              <label for="Medical_history_provider_option1">本人</label>
              <div style="width: 5px"></div>
              <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option1" value="本人" v-model="patientfvr.medical_history_provider">
              <label for="Medical_history_provider_option1"></label>
            </div>

            <div style="width: 33%; display:flex; align-items:center;">
              <label for="Medical_history_provider_option2">亲属</label>
              <div style="width: 5px"></div>
              <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option2" value="亲属" v-model="patientfvr.medical_history_provider">
              <label for="Medical_history_provider_option2"></label>
            </div>

            <div style="width: 34%; display:flex; align-items:center;">
              <label for="Medical_history_provider_option3">他人</label>
              <div style="width: 5px"></div>
              <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option3" value="他人" v-model="patientfvr.medical_history_provider">
              <label for="Medical_history_provider_option3"></label>
            </div>
          </div>
        </div>

        <div  class="ceil_67_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          文化程度:
          <div style="width:83%; display: flex; justify-content: space-around">

            <div style="width: 22%; display: flex">
              <label for="educational_level_option1">大专以上</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option1" value="大专以上" v-model="patientfvr.educational_level">
              <label for="educational_level_option1"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="educational_level_option2">高中</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option2" value="高中" v-model="patientfvr.educational_level">
              <label for="educational_level_option2"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="educational_level_option3">初中</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option3" value="初中" v-model="patientfvr.educational_level">
              <label for="educational_level_option3"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="educational_level_option4">小学</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option4" value="小学" v-model="patientfvr.educational_level">
              <label for="educational_level_option4"></label>
            </div>

            <div style="width: 20%; display: flex">
              <label for="educational_level_option5">学龄前</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option5" value="学龄前" v-model="patientfvr.educational_level">
              <label for="educational_level_option5"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="educational_level_option6">文盲</label>
              <div style="width: 5px"></div>
              <input type="radio" name="educational_level" id="educational_level_option6" value="文盲" v-model="patientfvr.educational_level">
              <label for="educational_level_option6"></label>
            </div>

          </div>
        </div>
      </div>

      <div style="display:flex; align-items:center;">
        <div  class="ceil_33_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          初诊时间: <input type="date" id="first_visit_time_input" v-model="patientfvr.first_visit_time" @blur="blur1('first_visit_time_input', '0')">
        </div>
        <div  class="ceil_67_30_2" :style="{border:border_style}" style="display:flex; align-items:center;">
          HIV抗体诊断:
          <div style="width:30%; display: flex;justify-content: space-around">

            <div style="width: 40%; display: flex">
              <label for="HIV_antibody_diagnosis_option1">初筛</label>
              <div style="width: 5px"></div>
              <input type="radio" name="HIV_antibody_diagnosis" id="HIV_antibody_diagnosis_option1" value="初筛" v-model="patientfvr.hiv_antibody_diagnosis">
              <label for="HIV_antibody_diagnosis_option1"></label>
            </div>

            <div style="width: 40%; display: flex">
              <label for="HIV_antibody_diagnosis_option2">确认 </label>
              <div style="width: 5px"></div>
              <input type="radio" name="HIV_antibody_diagnosis" id="HIV_antibody_diagnosis_option2" value="确认" v-model="patientfvr.hiv_antibody_diagnosis">
              <label for="HIV_antibody_diagnosis_option2"></label>
            </div>
          </div>

          <div style="width:7%"></div>

          <div>检出时间: <input type="date" v-model="patientfvr.detection_time"></div>
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          可能感染时间: <input type="date" v-model="patientfvr.possible_time_of_infection">
        </div>
        <div  class="ceil_67_30_1" :style="{border:border_style}" style="display:flex; align-items:center;">
          可能感染途径:
          <div style="width:82%; display: flex;justify-content: space-around">
            <div style="width: 13%; display: flex">
              <label for="Possible_route_of_infection_blood_transfusion_option1">输血 </label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_blood_transfusion" id="Possible_route_of_infection_blood_transfusion_option1" v-model="possible_route_arr.possible_route_of_infection_blood_transfusion" @click="possible_routes('Possible_route_of_infection_blood_transfusion_option1', 'possible_route_of_infection_blood_transfusion', '输血')">
              <label for="Possible_route_of_infection_blood_transfusion_option1"></label>
            </div>

            <div style="width: 13%; display: flex">
              <label for="Possible_route_of_infection_drugs_option1">吸毒</label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_drugs" id="Possible_route_of_infection_drugs_option1" v-model="possible_route_arr.possible_route_of_infection_drugs" @click="possible_routes('Possible_route_of_infection_drugs_option1', 'possible_route_of_infection_drugs', '吸毒')">
              <label for="Possible_route_of_infection_drugs_option1"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="Possible_route_of_infection_sex_option1">性接触</label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_sex" id="Possible_route_of_infection_sex_option1" v-model="possible_route_arr.possible_route_of_infection_sex" @click="possible_routes('Possible_route_of_infection_sex_option1', 'possible_route_of_infection_sex', '性接触')">
              <label for="Possible_route_of_infection_sex_option1"></label>
            </div>

            <div style="width: 20%; display: flex">
              <label for="Possible_route_of_infection_mact_option1">母婴传播</label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_mact" id="Possible_route_of_infection_mact_option1" v-model="possible_route_arr.possible_route_of_infection_mact" @click="possible_routes('Possible_route_of_infection_mact_option1', 'possible_route_of_infection_mact', '母婴传播')">
              <label for="Possible_route_of_infection_mact_option1"></label>
            </div>

            <div style="width: 20%; display: flex">
              <label for="Possible_route_of_infection_blood_donation_option1">有偿供血</label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_blood_donation" id="Possible_route_of_infection_blood_donation_option1" v-model="possible_route_arr.possible_route_of_infection_blood_donation" @click="possible_routes('Possible_route_of_infection_blood_donation_option1', 'possible_route_of_infection_blood_donation', '有偿供血')">
              <label for="Possible_route_of_infection_blood_donation_option1"></label>
            </div>

            <div style="width: 16%; display: flex">
              <label for="Possible_route_of_infection_other_option1">不明</label>
              <div style="width: 5px"></div>
              <input type="checkbox" name="Possible_route_of_infection_other" id="Possible_route_of_infection_other_option1" v-model="possible_route_arr.possible_route_of_infection_other" @click="possible_routes('Possible_route_of_infection_other_option1', 'possible_route_of_infection_other', '不明')">
              <label for="Possible_route_of_infection_other_option1"></label>
            </div>

          </div>
        </div>
      </div>

      <div>
        <div class="ceil_100_30_2" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">主诉:</div>
        <div  class="ceil_100_50_2" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" v-model="patientfvr.cardinal_symptom"></textarea>
        </div>
      </div>

      <div>
        <div class="ceil_100_30_1" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">现病史:（包括发病时间、病因、病程、治疗、病情进展）</div>
        <div  class="ceil_100_50_1" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" v-model="patientfvr.history_of_present_illness"></textarea>
        </div>
      </div>

      <div>
        <div class="ceil_100_30_2" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">既往史:（包括肝炎、结核、伤寒、性病、疟疾及其它疾病等）</div>
        <div  class="ceil_100_50_2" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" v-model="patientfvr.past_medical_history"></textarea>
        </div>
      </div>

      <div>
        <div class="ceil_100_30_1" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">个人史:（同性恋、异性恋、双性恋、吸毒、输血、卖血等）</div>
        <div  class="ceil_100_50_1" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" v-model="patientfvr.personal_history"></textarea>
        </div>
      </div>

      <div style="display: flex">
        <div style="width: 8%; font-size: 20px; padding-left: 10px; box-sizing: border-box; background-color:  #f8f4eb; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">家族史: </div>
        <div class="ceil_100_50_2" style="width:94%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" v-model="patientfvr.family_history"></textarea>
        </div>
      </div>

      <div style="display: flex">
        <div style="width: 8%; font-size: 20px; padding-left: 10px; box-sizing: border-box; background-color: #e8e8e8; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">婚姻史: </div>
        <div class="ceil_100_50_1" style="width:94%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea style="margin-top: 3px; font-size: 20px; font-weight: 700" placeholder="(配偶和子女情况)" v-model="patientfvr.marital_history"></textarea>
        </div>
      </div>

      <div class="ceil_100_50_2" :style="{border:border_style}">
        <div style="height:50%; display: flex; justify-content: space-around; align-items: center">
          <div style="width: 15%;">艾滋病用药史:</div>

          <div style="width: 85%; display: flex; justify-content: space-around">
            <div style="width: 10%; display: flex; align-items: center">
              <label for="AIDS_medication_history_whether_option1">是</label>
              <div style="width: 5px"></div>
              <input type="radio" name="AIDS_medication_history_whether" id="AIDS_medication_history_whether_option1" value="是" v-model="patientfvr.aids_medication_history_whether">
              <label for="AIDS_medication_history_whether_option1"></label>
            </div>

            <div style="width: 10%;display: flex; align-items: center">
              <label for="AIDS_medication_history_whether_option2">否</label>
              <div style="width: 5px"></div>
              <input type="radio" name="AIDS_medication_history_whether" id="AIDS_medication_history_whether_option2" value="否" v-model="patientfvr.aids_medication_history_whether" @click="click1('AIDS_medication_history_whether_option2', patientfvr.aids_medication_history_whether)">
              <label for="AIDS_medication_history_whether_option2"></label>
            </div>

            <div style="width: 16%; display: flex; align-items: center">
              <label for="AIDS_medication_history_type_option1">(中药</label>
              <div style="width: 5px"></div>
              <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option1" value="中药" v-model="patientfvr.aids_medication_history_type">
              <label for="AIDS_medication_history_type_option1"></label>
            </div>

            <div style="width: 16%; display: flex; align-items: center">
              <label for="AIDS_medication_history_type_option2">西药</label>
              <div style="width: 5px"></div>
              <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option2" value="西药" v-model="patientfvr.aids_medication_history_type">
              <label for="AIDS_medication_history_type_option2"></label>
            </div>

            <div style="width: 16%; display: flex; align-items: center">
              <label for="AIDS_medication_history_type_option3">草药</label>
              <div style="width: 5px"></div>
              <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option3"  value="草药" v-model="patientfvr.aids_medication_history_type">
              <label for="AIDS_medication_history_type_option3"></label>）
            </div>

          </div>
        </div>

        <div style="height:50%; display: flex; align-items: center">
          <div style="width: 50%; height: 100%; display: flex; align-items: center">
            药物名称: <input style="width: 25%; height: 70%;" v-model="patientfvr.aids_medication_history_drug_name" @blur="blur1('aids_medication_history_drug_name_select')">
            <select style="height: 80%; background-color: #f8f4eb; width: 25%;" name="aids_medication_history_drug_name_select" id="aids_medication_history_drug_name_select_option1" v-model="aids_medication_history_drug_name_select" @click="aids_medication_history_drug_name_select_click">
              <option value=""></option>
              <option value="3TC/DTG">3TC/DTG</option>
              <option value="3TC+TDF+EFV">3TC+TDF+EFV</option>
              <option value="3TC+AZT+EFV">3TC+AZT+EFV</option>
              <option value="3TC+ABC+EFV">3TC+ABC+EFV</option>
              <option value="3TC+ABC+LPV/r">3TC+ABC+LPV/r</option>
              <option value="3TC+DTG+TDF">3TC+DTG+TDF</option>
              <option value="3TC+LPV/r">3TC+LPV/r</option>
              <option value="3TC+NVP+TDF">3TC+NVP+TDF</option>
              <option value="3TC+TDF+ANV">3TC+TDF+ANV</option>
              <option value="3TC+TDF+LPV/r">3TC+TDF+LPV/r</option>
              <option value="3TC/DTG+LPV/r">3TC/DTG+LPV/r</option>
              <option value="AZT/3TC+ANV">AZT/3TC+ANV</option>
              <option value="AZT/3TC+LPV/r">AZT/3TC+LPV/r</option>
              <option value="AZT/3TC+NVP">AZT/3TC+NVP</option>
              <option value="BIC/FTC/TAF">BIC/FTC/TAF</option>
              <option value="ANV/3TC/TDF">ANV/3TC/TDF</option>
            </select>

          </div>
          <div style="width: 25%; height: 100%; display: flex; align-items: center">
            用药时间: <input type="date" v-model="patientfvr.aids_medication_history_drug_date">
          </div>
          <div style="width: 25%; height: 100%; display: flex; align-items: center">
            用药剂量: <input style="width: 50%" v-model="patientfvr.aids_medication_history_dose">
          </div>
        </div>
      </div>

      <div style="display: flex">
        <div style="width: 10%; padding-left: 10px;display: flex; align-items: center; font-size: 20px; box-sizing: border-box; background-color: #e8e8e8; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4;">体格检查: </div>
        <div class="ceil_100_30_1" style="box-sizing: border-box; display: flex; align-items: center; width:92%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex; justify-content: space-around">
          <div>T:<input style="width:40px;margin-top: 2px;" v-model="patientfvr.temprature">°c</div>
          <div>R:<input style="width:40px;margin-top: 2px;" v-model="patientfvr.respiration">次/<sub>分</sub></div>
          <div>P:<input style="width:40px;margin-top: 2px;" v-model="patientfvr.pulse">次/<sub>分</sub></div>
          <div>BP:<input style="width:40px;margin-top: 2px;" v-model="patientfvr.blood_pressure"> /<input style="width:40px;"> mmHg</div>
        </div>
      </div>


      <div style="display: flex">
        <div  class="ceil_100_30_2" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4;">
          一般情况:
          <div style="width:85%; display: flex; justify-content: space-around">
            <div style="width: 35%; display: flex; justify-content: space-around">
              <div>形体:</div>

              <div style="width: 22%; display: flex; align-items: center">
                <label for="physique_option1">瘦小</label>
                <div style="width: 5px"></div>
                <input type="radio" name="physique" id="physique_option1" value="瘦小" v-model="patientfvr.physique">
                <label for="physique_option1"></label>
              </div>

              <div style="width: 22%; display: flex; align-items: center">
                <label for="physique_option2">中等</label>
                <div style="width: 5px"></div>
                <input type="radio" name="physique" id="physique_option2" value="中等" v-model="patientfvr.physique">
                <label for="physique_option2"></label>
              </div>

              <div style="width: 22%; display: flex; align-items: center">
                <label for="physique_option3">肥胖</label>
                <div style="width: 5px"></div>
                <input type="radio" name="physique" id="physique_option3" value="肥胖" v-model="patientfvr.physique">
                <label for="physique_option3"></label>
              </div>
            </div>

            <div style="width: 35%; display: flex; align-items: center; justify-content: space-around">
              营养:

              <div style="width: 22%; display: flex; align-items: center">
                <label for="nourishment_option1">良好 </label>
                <div style="width: 5px"></div>
                <input type="radio" name="nourishment" id="nourishment_option1" value="良好" v-model="patientfvr.nourishment">
                <label for="nourishment_option1"></label>
              </div>

              <div style="width: 22%; display: flex; align-items: center">
                <label for="nourishment_option2">中等</label>
                <div style="width: 5px"></div>
                <input type="radio" name="nourishment" id="nourishment_option2" value="中等" v-model="patientfvr.nourishment">
                <label for="nourishment_option2"></label>
              </div>

              <div style="width: 22%; display: flex; align-items: center">
                <label for="nourishment_option3">不良</label>
                <div style="width: 5px"></div>
                <input type="radio" name="nourishment" id="nourishment_option3" value="不良" v-model="patientfvr.nourishment">
                <label for="nourishment_option3"></label>
              </div>

            </div>

            <div style="width: 25%; display: flex; align-items: center; justify-content: space-around">
              神志:
              <div style="width: 35%; display: flex; align-items: center">
                <label for="consciousness_option1">清楚</label>
                <div style="width: 5px"></div>
                <input type="radio" name="consciousness" id="consciousness_option1" value="清楚" v-model="patientfvr.consciousness">
                <label for="consciousness_option1"></label>
              </div>

              <div style="width: 35%; display: flex; align-items: center">
                <label for="consciousness_option2">异常</label>
                <div style="width: 5px"></div>
                <input type="radio" name="consciousness" id="consciousness_option2" value="异常" v-model="patientfvr.consciousness">
                <label for="consciousness_option2"></label>
              </div>

            </div>
          </div>
        </div>
      </div>

      <div style="display: flex">
        <div  class="ceil_33_30_1" :style="{border:border_style}" style="display: flex; align-items: center">
          黏膜:
          <div style="width:80%; display: flex;justify-content: space-around">

            <div style="width: 30%; display: flex; align-items: center">
              <label for="mucosa_option1">正常 </label>
              <div style="width: 5px"></div>
              <input type="radio" name="mucosa" id="mucosa_option1" value="正常" v-model="patientfvr.mucosa">
              <label for="mucosa_option1"></label>
            </div>

            <div style="width: 30%; display: flex; align-items: center">
              <label for="mucosa_option2">异常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="mucosa" id="mucosa_option2" value="异常" v-model="patientfvr.mucosa">
              <label for="mucosa_option2"></label>
            </div>

          </div>
        </div>

        <div  class="ceil_67_30_1" :style="{border:border_style}" style="display: flex; align-items: center">
          皮肤:(皮疹、出血点、紫癜、KS部位等)
          <div style="width:50%; display: flex;justify-content: space-evenly">

            <div style="width: 25%; display: flex; align-items: center">
              <label for="skin_condition_option1">正常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="skin_condition" id="skin_condition_option1" value="正常" v-model="patientfvr.skin_condition">
              <label for="skin_condition_option1"></label>
            </div>


            <div style="width: 25%; display: flex; align-items: center">
              <label for="skin_condition_option2">异常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="skin_condition" id="skin_condition_option2" value="异常" v-model="patientfvr.skin_condition">
              <label for="skin_condition_option2"></label>
            </div>

          </div>
        </div>
      </div>

      <div style="display: flex">
        <div class="ceil_33_30_2" :style="{border:border_style}" style="display:flex;align-items:center;">
          胸部:（包括心肺）
          <div style="width:50%; display: flex; align-items: center; justify-content: space-around">
            <div style="width: 50%; display: flex; align-items: center;">
              <label for="chest_including_heart_and_lung_option1">正常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="chest_including_heart_and_lung" id="chest_including_heart_and_lung_option1" value="正常" v-model="patientfvr.chest_including_heart_and_lung">
              <label for="chest_including_heart_and_lung_option1"></label>
            </div>

            <div style="width: 50%; display: flex; align-items: center;">
              <label for="chest_including_heart_and_lung_option2">异常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="chest_including_heart_and_lung" id="chest_including_heart_and_lung_option2" value="异常" v-model="patientfvr.chest_including_heart_and_lung">
              <label for="chest_including_heart_and_lung_option2"></label>
            </div>
          </div>
        </div>

        <div class="ceil_33_30_2" :style="{border:border_style}" style="display: flex; align-items: center;align-items:center;">
          腹部:（包括肝脾）
          <div style="width:50%; display: flex; align-items: center;justify-content: space-around">
            <div style="width: 50%; display: flex; align-items: center;">
              <label for="abdomen_including_liver_and_spleen_option1">正常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="abdomen_including_liver_and_spleen" id="abdomen_including_liver_and_spleen_option1" value="正常" v-model="patientfvr.abdomen_including_liver_and_spleen">
              <label for="abdomen_including_liver_and_spleen_option1"></label>
            </div>

            <div style="width: 50%; display: flex; align-items: center;">
              <label for="abdomen_including_liver_and_spleen_option2">异常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="abdomen_including_liver_and_spleen" id="abdomen_including_liver_and_spleen_option2" value="异常" v-model="patientfvr.abdomen_including_liver_and_spleen">
              <label for="abdomen_including_liver_and_spleen_option2"></label>
            </div>
          </div>
        </div>

        <div class="ceil_34_30_2" :style="{border:border_style}" style="display:flex;align-items:center;">
          四肢:
          <div style="width:80%; display: flex; align-items: center;justify-content: space-around">
            <div style="display: flex">
              <label for="limbs_option1">正常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="limbs" id="limbs_option1" value="正常" v-model="patientfvr.limbs">
              <label for="limbs_option1"></label>
            </div>

            <div style="display: flex; align-items: center;">
              <label for="limbs_option2">异常</label>
              <div style="width: 5px"></div>
              <input type="radio" name="limbs" id="limbs_option2" value="异常" v-model="patientfvr.limbs">
              <label for="limbs_option2"></label>
            </div>

          </div>
        </div>
      </div>

      <div style="display: flex; align-items: center;">
        <div  class="ceil_100_30_1" style="display: flex; align-items: center;">
          淋巴结肿大:（大小、部位）
          <div style="width: 3%"></div>
          <div style="width:70%; display: flex; align-items: center; justify-content: space-around">
            <div style="width: 35%; display: flex; align-items: center;">
              <label style="width: 25%" for="head_and_neck_enlarged_lymph_nodes_option1">头颈部</label>
              <input type="checkbox" name="head_and_neck_enlarged_lymph_nodes" id="head_and_neck_enlarged_lymph_nodes_option1" @click="click1('head_and_neck_enlarged_lymph_nodes_option1', '大')">
              <label for="head_and_neck_enlarged_lymph_nodes_option1"></label>
              <div style="width: 5%;"></div>
              <div style="width: 40%;">
                大小: <input style="width: 20%" id="fvr_head_and_neck_enlarged_lymph_nodes" v-model="patientfvr.head_and_neck_enlarged_lymph_nodes" @blur="blur1('fvr_head_and_neck_enlarged_lymph_nodes', patientfvr.head_and_neck_enlarged_lymph_nodes)">
              </div>
            </div>

            <div style="width: 35%; display: flex; align-items: center;">
              <label style="width: 16%" for="underarm_enlarged_lymph_nodes_option1">腋下</label>
              <input type="checkbox" name="underarm_enlarged_lymph_nodes" id="underarm_enlarged_lymph_nodes_option1" @click="click1('underarm_enlarged_lymph_nodes_option1', '大')">
              <label for="underarm_enlarged_lymph_nodes_option1"></label>
              <div style="width: 3%"></div>
              <div style="width: 40%">
                大小:  <input style="width: 20%" id="fvr_underarm_enlarged_lymph_nodes" v-model="patientfvr.underarm_enlarged_lymph_nodes" @blur="blur1('fvr_underarm_enlarged_lymph_nodes', patientfvr.underarm_enlarged_lymph_nodes)">
              </div>
            </div>

            <div style="width: 30%; display: flex; align-items: center;">
              <label style="width: 27%" for="groin_enlarged_lymph_nodes_option1">腹股沟</label>
              <input type="checkbox" name="groin_enlarged_lymph_nodes" id="groin_enlarged_lymph_nodes_option1" @click="click1('groin_enlarged_lymph_nodes_option1', '大')">
              <label for="groin_enlarged_lymph_nodes_option1"></label>
              <div style="width: 3%"></div>
              <div style="width: 50%;">
                大小:  <input style="width: 20%" id="fvr_groin_enlarged_lymph_nodes" v-model="patientfvr.groin_enlarged_lymph_nodes" @blur="blur1('fvr_groin_enlarged_lymph_nodes', patientfvr.groin_enlarged_lymph_nodes)">
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style="display: flex; align-items: center;">
        <div  class="ceil_50_30_2" :style="{border:border_style}" style="display: flex; align-items: center;">
          舌象: <input style="width: 80%" v-model="patientfvr.tongue_image">
        </div>

        <div  class="ceil_50_30_2" :style="{border:border_style}" style="display: flex; align-items: center;">
          脉象: <input style="width: 80%" v-model="patientfvr.pulse_pattern">
        </div>
      </div>

      <div>
        <div class="ceil_100_30_1" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">
          诊断:
          <div style="width:80%; display: flex; align-items: center; justify-content: space-around">
            <div style="width: 30%;display: flex; align-items: center;">
              <label for="diagnosis_option1">急性感染期</label>
              <div style="width: 5px"></div>
              <input type="radio" name="diagnosis" id="diagnosis_option1" value="急性感染期" v-model="patientfvr.diagnosis">
              <label for="diagnosis_option1"></label>
            </div>

            <div style="width: 30%; display: flex; align-items: center;">
              <label for="diagnosis_option2">无症状期</label>
              <div style="width: 5px"></div>
              <input type="radio" name="diagnosis" id="diagnosis_option2" value="无症状期" v-model="patientfvr.diagnosis">
              <label for="diagnosis_option2"></label>
            </div>

            <div style="width: 30%; display: flex; align-items: center;">
              <label for="diagnosis_option3">艾滋病期</label>
              <div style="width: 5px"></div>
              <input type="radio" name="diagnosis" id="diagnosis_option3" value="艾滋病期" v-model="patientfvr.diagnosis">
              <label for="diagnosis_option3"></label>
            </div>
          </div>

        </div>
      </div>

      <div style="display: flex">
        <div style="width: 10%; font-size: 20px; padding-left: 10px; box-sizing: border-box; background-color: #f8f4eb; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">其他疾病: </div>
        <div class="ceil_100_50_2" style="width:92%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
          <textarea v-model="patientfvr.other_diseases"></textarea>
        </div>
      </div>

      <div>
        <div class="ceil_100_30_1" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">
          中医辨证分型:
          <el-button @click="tcm_dispose">保存关联数据</el-button>
        </div>

        <div class="ceil_100_240_1" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex">
          <div style="width: 13%; height: 100%;">
            <div style="display: flex">
              <label for="TCM_sdac_option1">热毒内蕴证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option1" value="热毒内蕴证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('热毒内蕴证')">
              <label for="TCM_sdac_option1"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option2">肝郁气滞证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option2" value="肝郁气滞证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('肝郁气滞证')">
              <label for="TCM_sdac_option2"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option3">肺脾两虚证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option3" value="肺脾两虚证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('肺脾两虚证')">
              <label for="TCM_sdac_option3"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option4">气虚血瘀证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option4" value="气虚血瘀证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('气虚血瘀证')">
              <label for="TCM_sdac_option4"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option5">阴虚内热证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option5" value="阴虚内热证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('阴虚内热证')">
              <label for="TCM_sdac_option5"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option6">气阴两虚证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option6" value="气阴两虚证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('气阴两虚证')">
              <label for="TCM_sdac_option6"></label>
            </div>

            <div style="display: flex">
              <label for="TCM_sdac_option7">脾肾阳虚证</label>
              <div style="width: 5px"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option7" value="脾肾阳虚证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('脾肾阳虚证')">
              <label for="TCM_sdac_option7"></label>
            </div>

            <div style="display: flex;">
              <label for="TCM_sdac_option9">寒热错杂证</label>
              <div style="width:5px;"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option9" value="寒热错杂证" v-model="patientfvr.tcm_sdac" @click="tcm_clean('寒热错杂证')">
              <label for="TCM_sdac_option9"></label>
            </div>

            <div style="width: 100%; box-sizing: border-box; display: flex;">
              <label for="TCM_sdac_option8">其他型</label>
              <div style="width:10px;"></div>
              <input type="radio" name="TCM_sdac" id="TCM_sdac_option8" value="其他型" v-model="patientfvr.tcm_sdac" @click="tcm_clean('其他型')">
              <label for="TCM_sdac_option8"></label>
              <div style="width: 10px"></div>
            </div>
          </div>

          <div style="width: 87%; height: 100%;">

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='热毒内蕴证'">

              <div style="width: 30%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="evidence_of_heat_poisoning_1" :id="`evidence_of_heat_poisoning_1${idx + 1}`" :value="item">
                    <label :for="`evidence_of_heat_poisoning_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="evidence_of_heat_poisoning_1" id="evidence_of_heat_poisoning_1_other">
                  <label for="evidence_of_heat_poisoning_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.evidence_of_heat_poisoning_1_other">
                </div>
              </div>

              <div style="width: 15%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="evidence_of_heat_poisoning_2" :id="`evidence_of_heat_poisoning_2${idx + 1}`" :value="item">
                    <label :for="`evidence_of_heat_poisoning_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="evidence_of_heat_poisoning_2" id="evidence_of_heat_poisoning_2_other">
                  <label for="evidence_of_heat_poisoning_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.evidence_of_heat_poisoning_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 15%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="evidence_of_heat_poisoning_3" :id="`evidence_of_heat_poisoning_3${idx + 1}`">
                    <label :for="`evidence_of_heat_poisoning_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="evidence_of_heat_poisoning_4" :id="`evidence_of_heat_poisoning_4${idx + 1}`" :value="item" checked>
                    <label :for="`evidence_of_heat_poisoning_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="evidence_of_heat_poisoning_5" :id="`evidence_of_heat_poisoning_5${idx + 1}`" :value="item" checked>
                    <label :for="`evidence_of_heat_poisoning_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='肝郁气滞证'">
              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="liver_stagnation_and_qi_stagnation_1" :id="`liver_stagnation_and_qi_stagnation_1${idx + 1}`" :value="item">
                    <label :for="`liver_stagnation_and_qi_stagnation_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="liver_stagnation_and_qi_stagnation_1" id="liver_stagnation_and_qi_stagnation_1_other">
                  <label for="liver_stagnation_and_qi_stagnation_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="liver_stagnation_and_qi_stagnation_2" :id="`liver_stagnation_and_qi_stagnation_2${idx + 1}`" :value="item">
                    <label :for="`liver_stagnation_and_qi_stagnation_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="liver_stagnation_and_qi_stagnation_2" id="liver_stagnation_and_qi_stagnation_2_other">
                  <label for="liver_stagnation_and_qi_stagnation_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="liver_stagnation_and_qi_stagnation_3" :id="`liver_stagnation_and_qi_stagnation_3${idx + 1}`">
                    <label :for="`liver_stagnation_and_qi_stagnation_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="liver_stagnation_and_qi_stagnation_4" :id="`liver_stagnation_and_qi_stagnation_4${idx + 1}`" :value="item" checked>
                    <label :for="`liver_stagnation_and_qi_stagnation_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="liver_stagnation_and_qi_stagnation_5" :id="`liver_stagnation_and_qi_stagnation_5${idx + 1}`" :value="item" checked>
                    <label :for="`liver_stagnation_and_qi_stagnation_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='肺脾两虚证'">
              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_1" :id="`lung_and_spleen_deficiency_syndrome_1${idx + 1}`" :value="item">
                    <label :for="`lung_and_spleen_deficiency_syndrome_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_1" id="lung_and_spleen_deficiency_syndrome_1_other">
                  <label for="lung_and_spleen_deficiency_syndrome_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_2" :id="`lung_and_spleen_deficiency_syndrome_2${idx + 1}`" :value="item">
                    <label :for="`lung_and_spleen_deficiency_syndrome_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_2" id="lung_and_spleen_deficiency_syndrome_2_other">
                  <label for="lung_and_spleen_deficiency_syndrome_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_3" :id="`lung_and_spleen_deficiency_syndrome_3${idx + 1}`">
                    <label :for="`lung_and_spleen_deficiency_syndrome_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_4" :id="`lung_and_spleen_deficiency_syndrome_4${idx + 1}`" :value="item" checked>
                    <label :for="`lung_and_spleen_deficiency_syndrome_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_5" :id="`lung_and_spleen_deficiency_syndrome_5${idx + 1}`" :value="item" checked>
                    <label :for="`lung_and_spleen_deficiency_syndrome_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='气虚血瘀证'">
              <div style="width: 29%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_1" :id="`qi_deficiency_and_blood_stasis_syndrome_1${idx + 1}`" :value="item">
                    <label :for="`qi_deficiency_and_blood_stasis_syndrome_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_1" id="qi_deficiency_and_blood_stasis_syndrome_1_other">
                  <label for="qi_deficiency_and_blood_stasis_syndrome_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_2" :id="`qi_deficiency_and_blood_stasis_syndrome_2${idx + 1}`" :value="item">
                    <label :for="`qi_deficiency_and_blood_stasis_syndrome_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_2" id="qi_deficiency_and_blood_stasis_syndrome_2_other">
                  <label for="qi_deficiency_and_blood_stasis_syndrome_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_3" :id="`qi_deficiency_and_blood_stasis_syndrome_3${idx + 1}`">
                    <label :for="`qi_deficiency_and_blood_stasis_syndrome_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_4" :id="`qi_deficiency_and_blood_stasis_syndrome_4${idx + 1}`" :value="item" checked>
                    <label :for="`qi_deficiency_and_blood_stasis_syndrome_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_5" :id="`qi_deficiency_and_blood_stasis_syndrome_5${idx + 1}`" :value="item" checked>
                    <label :for="`qi_deficiency_and_blood_stasis_syndrome_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='阴虚内热证'">
              <div style="width: 33%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_1" :id="`yin_deficiency_and_internal_heat_syndrome_1${idx + 1}`" :value="item">
                    <label :for="`yin_deficiency_and_internal_heat_syndrome_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_1" id="yin_deficiency_and_internal_heat_syndrome_1_other">
                  <label for="yin_deficiency_and_internal_heat_syndrome_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other">
                </div>
              </div>

              <div style="width: 15%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_2" :id="`yin_deficiency_and_internal_heat_syndrome_2${idx + 1}`" :value="item">
                    <label :for="`yin_deficiency_and_internal_heat_syndrome_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_2" id="yin_deficiency_and_internal_heat_syndrome_2_other">
                  <label for="yin_deficiency_and_internal_heat_syndrome_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_3" :id="`yin_deficiency_and_internal_heat_syndrome_3${idx + 1}`">
                    <label :for="`yin_deficiency_and_internal_heat_syndrome_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_4" :id="`yin_deficiency_and_internal_heat_syndrome_4${idx + 1}`" :value="item" checked>
                    <label :for="`yin_deficiency_and_internal_heat_syndrome_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 15%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_5" :id="`yin_deficiency_and_internal_heat_syndrome_5${idx + 1}`" :value="item" checked>
                    <label :for="`yin_deficiency_and_internal_heat_syndrome_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='气阴两虚证'">

              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_and_yin_deficiency_evidence_1" :id="`qi_and_yin_deficiency_evidence_1${idx + 1}`" :value="item">
                    <label :for="`qi_and_yin_deficiency_evidence_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="qi_and_yin_deficiency_evidence_1" id="qi_and_yin_deficiency_evidence_1_other">
                  <label for="qi_and_yin_deficiency_evidence_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_and_yin_deficiency_evidence_2" :id="`qi_and_yin_deficiency_evidence_2${idx + 1}`" :value="item">
                    <label :for="`qi_and_yin_deficiency_evidence_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="qi_and_yin_deficiency_evidence_2" id="qi_and_yin_deficiency_evidence_2_other">
                  <label for="qi_and_yin_deficiency_evidence_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_and_yin_deficiency_evidence_3" :id="`qi_and_yin_deficiency_evidence_3${idx + 1}`">
                    <label :for="`qi_and_yin_deficiency_evidence_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_and_yin_deficiency_evidence_4" :id="`qi_and_yin_deficiency_evidence_4${idx + 1}`" :value="item" checked>
                    <label :for="`qi_and_yin_deficiency_evidence_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="qi_and_yin_deficiency_evidence_5" :id="`qi_and_yin_deficiency_evidence_5${idx + 1}`" :value="item" checked>
                    <label :for="`qi_and_yin_deficiency_evidence_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='脾肾阳虚证'">

              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_1" :id="`spleen_and_kidney_yang_deficiency_syndrome_1${idx + 1}`" :value="item">
                    <label :for="`spleen_and_kidney_yang_deficiency_syndrome_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_1" id="spleen_and_kidney_yang_deficiency_syndrome_1_other">
                  <label for="spleen_and_kidney_yang_deficiency_syndrome_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_2" :id="`spleen_and_kidney_yang_deficiency_syndrome_2${idx + 1}`" :value="item">
                    <label :for="`spleen_and_kidney_yang_deficiency_syndrome_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_2" id="spleen_and_kidney_yang_deficiency_syndrome_2_other">
                  <label for="spleen_and_kidney_yang_deficiency_syndrome_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_3" :id="`spleen_and_kidney_yang_deficiency_syndrome_3${idx + 1}`">
                    <label :for="`spleen_and_kidney_yang_deficiency_syndrome_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_4" :id="`spleen_and_kidney_yang_deficiency_syndrome_4${idx + 1}`" :value="item" checked>
                    <label :for="`spleen_and_kidney_yang_deficiency_syndrome_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_5" :id="`spleen_and_kidney_yang_deficiency_syndrome_5${idx + 1}`" :value="item" checked>
                    <label :for="`spleen_and_kidney_yang_deficiency_syndrome_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='寒热错杂证'">

              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="mixed_evidence_of_cold_and_heat_1" :id="`mixed_evidence_of_cold_and_heat_1${idx + 1}`" :value="item">
                    <label :for="`mixed_evidence_of_cold_and_heat_1${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="mixed_evidence_of_cold_and_heat_1" id="mixed_evidence_of_cold_and_heat_1_other">
                  <label for="mixed_evidence_of_cold_and_heat_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="mixed_evidence_of_cold_and_heat_2" :id="`mixed_evidence_of_cold_and_heat_2${idx + 1}`" :value="item">
                    <label :for="`mixed_evidence_of_cold_and_heat_2${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="mixed_evidence_of_cold_and_heat_2" id="mixed_evidence_of_cold_and_heat_2_other">
                  <label for="mixed_evidence_of_cold_and_heat_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="mixed_evidence_of_cold_and_heat_3" :id="`mixed_evidence_of_cold_and_heat_3${idx + 1}`">
                    <label :for="`mixed_evidence_of_cold_and_heat_3${idx + 1}`"></label>
                    <div style="width:3px"></div>
                    <input style="width: 70%;" v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx]">
                  </div>
                </div>

              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="mixed_evidence_of_cold_and_heat_4" :id="`mixed_evidence_of_cold_and_heat_4${idx + 1}`" :value="item" checked>
                    <label :for="`mixed_evidence_of_cold_and_heat_4${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5" :key="idx">
                  <div style="width: 100%; height: 35px; display: flex">
                    <input type="checkbox" name="mixed_evidence_of_cold_and_heat_5" :id="`mixed_evidence_of_cold_and_heat_5${idx + 1}`" :value="item" checked>
                    <label :for="`mixed_evidence_of_cold_and_heat_5${idx + 1}`"></label>
                    <div style="width:3px"></div>{{item}}
                  </div>
                </div>
              </div>

            </div>

            <div style="width:100%; height: 100%; display: flex" v-if="this.patientfvr.tcm_sdac==='其他型'">

              <div style="width: 27%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="other_1" id="other_1_other">
                  <label for="other_1_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_1">
                </div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">症状</div>
                <div style="width:100%; height: 35px; margin-left: 9px; font-weight: bold; display: flex; ">
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_6">
                </div>
              </div>

              <div style="width: 16%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="other_2" id="other_2_other">
                  <label for="other_2_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_2">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 17%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="other_3" id="other_3_other">
                  <label for="other_3_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_3">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 18%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="other_4" id="other_4_other" checked>
                  <label for="other_4_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_4">
                </div>
              </div>

              <div style="width: 1%"></div>

              <div style="width: 19%; height: 100%">
                <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                  <input type="checkbox" name="other_5" id="other_5_other" checked>
                  <label for="other_5_other"></label>
                  <div style="width:3px"></div>
                  <input style="width: 70%;" v-model="tcm_sdac_arr.other.other_5">
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>

  </div>
</template>

<style scoped>
/*搜素栏*/
.search_bar {
  width: 90%;
  height: 35px;
  display: flex;
  margin-left:5%;
  justify-content: space-between;
  box-sizing: border-box;
}
/*弹窗*/
.pop-ups {
  width: 25%;
  height: 50px;
  display: none;
}
.el-icon-arrow-down:hover{
  color:red;
}
.ceil_33_30_1 {
  width: 33%;
  height: 35px;
  padding-left:10px;
  font-size: 18px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_34_30_1 {
  width: 34%;
  height: 35px;
  padding-left:10px;
  font-size: 18px;
  background-color:#e8e8e8;
  box-sizing: border-box;
}
.ceil_33_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_34_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_33_30_2 {
  width: 33%;
  height: 35px;
  padding-left: 10px;
  font-size: 18px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_34_30_2 {
  width: 34%;
  height: 35px;
  padding-left: 10px;
  font-size: 18px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_33_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_34_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_67_30_2 {
  width: 67%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_67_30_1 {
  width: 67%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_67_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_67_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_100_50_1 {
  width: 100%;
  height: 70px;
  font-size: 18px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_100_50_2 {
  width: 100%;
  height: 70px;
  font-size: 18px;
  padding-left: 10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_100_50_1 textarea {
  width: 98%;
  height: 90%;
  border: 0;
  outline: none;
  resize: none;
  font-size: 17px;
  background-color: #e8e8e8;
}
.ceil_100_50_2 textarea {
  width: 100%;
  height: 90%;
  border: 0;
  outline: none;
  resize: none;
  font-size: 17px;
  box-sizing: border-box;
  background-color: #f8f4eb;
}
.ceil_100_30_1 {
  width: 100%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_100_30_2 {
  width: 100%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_100_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_100_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_50_30_1 {
  width: 50%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_50_30_2 {
  width: 50%;
  height: 35px;
  font-size: 18px;
  padding-left:10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_50_30_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_50_30_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_100_240_1 {
  width: 100%;
  height: 300px;
  font-size: 18px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_100_240_2 {
  width: 100%;
  height: 240px;
  font-size: 18px;
  padding-left:10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_100_240_1 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}
.ceil_100_240_2 input {
  /*border: 0;*/
  /*outline: none;*/
  /*background-color: white;*/
}

/*隐藏原始单选框*/
input[type="radio"] {
  display: none;
}

input[type="checkbox"] {
  display: none;
}

input[type="checkbox"] + label {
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

input[type="checkbox"]:checked + label::after {
  content: '✔';
  width: 20px;
  height: 20px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-40%, -80%);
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

</style>