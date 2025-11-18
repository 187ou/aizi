<template>
  <div>
    <div>
      <el-form :inline="true" label-width="100px">
        <button v-print="'#pdfDom'">打印病人信息</button>
        <el-form-item label="病人身份证">
          <el-input v-model="patientidc" placeholder="输入病人身份证"></el-input>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="queryPatient()">查询</el-button>
        </el-form-item>
      </el-form>
    </div>
    <div id="pdfDom">
      <!--  //////////////////////////////////////////////////-->
      <div style="page-break-after: always">
        <!--    基本信息-->
        <div style="page-break-after: always">
          <!--表格-->
          <div style="margin-top:10px; margin-left:2%; width:95%;">
            <div style="display:flex;">
              <div class="ceil_33_30_1" style="display: flex; align-items: center;">
                姓名: <input style="width:80%; " v-model="patientfvr.name">
              </div>

              <div class="ceil_33_30_1" style="display:flex;align-items:center;">
                性别:
                <div style="width:80%; display: flex;">
                  <div style="width: 2%"></div>
                  <div style="width: 28%; display: flex">
                    <label for="option1">男</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="gender" id="option1" value="男" v-model="patientfvr.gender">
                    <label for="option1"></label>
                  </div>
                  <div style="width: 30%; display: flex">
                    <label for="option2">女</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="gender" id="option2" value="女" v-model="patientfvr.gender">
                    <label for="option2"></label>
                  </div>

                  <div style="width: 40%; display: flex">
                    <label for="option3">不确定</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="gender" id="option3" value="不确定" v-model="patientfvr.gender">
                    <label for="option3"></label>
                  </div>

                </div>
              </div>

              <div class="ceil_34_30_1" style="display: flex; align-items: center;">
                年龄:<input style="width:40px;" v-model="patientfvr.age">岁
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_33_30_2" style="display: flex; align-items: center;">
                出生日期:
                <input style="width: 45px; outline: none; border: none; " :value="patientfvr.birthday.substring(0, 4)">
                年
                <input style="width: 30px; outline: none; border: none;" :value="patientfvr.birthday.substring(5, 7)">
                月
                <input style="width: 30px; outline: none; border: none;" :value="patientfvr.birthday.substring(8, 10)">
                日
              </div>
              <div  class="ceil_33_30_2" style="display: flex; align-items: center;">
                民族:
                <div style="width:80%; display: flex;justify-content: space-around">

                  <div style="width: 30%; display: flex">
                    <label for="nation_option1">汉族</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="nation" id="nation_option1" value="汉族" v-model="patientfvr.nation">
                    <label for="nation_option1"></label>
                  </div>

                  <div style="width: 30%; display: flex">
                    <label for="nation_option2">少数</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="nation" id="nation_option2" value="少数" v-model="patientfvr.nation">
                    <label for="nation_option2"></label>
                  </div>
                </div>
              </div>
              <div  class="ceil_34_30_2"  style="display: flex; align-items: center;">
                婚状:
                <div style="width:80%; display: flex;justify-content: space-around">

                  <div style="width: 25%; display: flex">
                    <label for="marital_status_option1">已婚</label>
                    <input type="radio" name="marital_status" id="marital_status_option1" value="已婚" v-model="patientfvr.marital_status">
                    <label for="marital_status_option1"></label>
                  </div>

                  <div style="width: 25%; display: flex">
                    <label for="marital_status_option2">未婚</label>
                    <input type="radio" name="marital_status" id="marital_status_option2" value="未婚" v-model="patientfvr.marital_status">
                    <label for="marital_status_option2"></label>
                  </div>

                  <div style="width: 25%; display: flex">
                    <label for="marital_status_option3">离异</label>
                    <input type="radio" name="marital_status" id="marital_status_option3" value="离异" v-model="patientfvr.marital_status">
                    <label for="marital_status_option3"></label>
                  </div>

                  <div style="width: 25%; display: flex">
                    <label for="marital_status_option4">丧偶</label>
                    <input type="radio" name="marital_status" id="marital_status_option4" value="丧偶" v-model="patientfvr.marital_status">
                    <label for="marital_status_option4"></label>
                  </div>
                </div>
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_33_30_1" style="display: flex; align-items: center;">
                职业: <input style="width:80%; " v-model="patientfvr.occupation">
              </div>
              <div  class="ceil_67_30_1" style="display: flex; align-items: center;">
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

            <div style="display: flex">
              <div  class="ceil_33_30_1" style="display: flex; align-items: center;">
                电话: <input style="width:80%; " v-model="patientfvr.telephone">
              </div>
              <div  class="ceil_33_30_2" style="display: flex; align-items: center;">
                邮箱: <input style="width:80%;" v-model="patientfvr.email">
              </div>
              <div  class="ceil_34_30_1"  style="display: flex; align-items: center;">
                病史提供人:
                <div style="width:65%; display: flex; justify-content: space-around">
                  <div style="width: 33%; display: flex">
                    <label for="Medical_history_provider_option1">本人</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option1" value="本人" v-model="patientfvr.medical_history_provider">
                    <label for="Medical_history_provider_option1"></label>
                  </div>

                  <div style="width: 33%; display: flex">
                    <label for="Medical_history_provider_option2">亲属</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option2" value="亲属" v-model="patientfvr.medical_history_provider">
                    <label for="Medical_history_provider_option2"></label>
                  </div>

                  <div style="width: 34%; display: flex">
                    <label for="Medical_history_provider_option3">他人</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="Medical_history_provider" id="Medical_history_provider_option3" value="他人" v-model="patientfvr.medical_history_provider">
                    <label for="Medical_history_provider_option3"></label>
                  </div>
                </div>
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_33_30_1" style="display: flex; align-items: center;">
                身份证号: <input style="width:70%;" id="fvr_Identification_card" v-model="patientfvr.identification_card" @blur="blur1('fvr_Identification_card', patientfvr.identification_card)">
              </div>

              <div  class="ceil_33_30_2" style="display: flex; align-items: center;">
                通讯地址: <input style="width:70%; " v-model="patientfvr.mailing_address">
              </div>

              <div  class="ceil_34_30_2" style="display: flex; align-items: center;">
                邮编: <input style="width:80%;" v-model="patientfvr.postal_code">
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_33_30_2" style="height: 55px; display: flex; align-items: center;">
                初诊时间:
                <input style="width: 45px; outline: none; border: none; " :value="patientfvr.first_visit_time.substring(0, 4)">
                年
                <input style="width: 30px; outline: none; border: none; " :value="patientfvr.first_visit_time.substring(5, 7)">
                月
                <input style="width: 30px; outline: none; border: none;" :value="patientfvr.first_visit_time.substring(8, 10)">
                日
              </div>
              <div  class="ceil_33_30_2"   style="height: 55px">
                <div style="width:100%; display: flex; align-items: center;">
                  HIV抗体诊断:
                  <div style="width: 30%; display: flex;">
                    <label for="HIV_antibody_diagnosis_option1">初筛</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="HIV_antibody_diagnosis" id="HIV_antibody_diagnosis_option1" value="初筛" v-model="patientfvr.hiv_antibody_diagnosis">
                    <label for="HIV_antibody_diagnosis_option1"></label>
                  </div>

                  <div style="width: 30%; display: flex">
                    <label for="HIV_antibody_diagnosis_option2">确认 </label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="HIV_antibody_diagnosis" id="HIV_antibody_diagnosis_option2" value="确认" v-model="patientfvr.hiv_antibody_diagnosis">
                    <label for="HIV_antibody_diagnosis_option2"></label>
                  </div>
                </div>

                <div style="display: flex; align-items: center;">
                  检出时间:
                  <input style="width: 45px; outline: none; border: none;" :value="patientfvr.detection_time.substring(0, 4)">
                  年
                  <input style="width: 30px; outline: none; border: none;" :value="patientfvr.detection_time.substring(5, 7)">
                  月
                  <input style="width: 30px; outline: none; border: none;" :value="patientfvr.detection_time.substring(8, 10)">
                  日
                </div>
              </div>
              <div  class="ceil_34_30_1" style="height: 55px; display: flex; align-items: center;">
                可能感染时间:
                <input style="width: 30px; outline: none; border: none;" :value="patientfvr.possible_time_of_infection.substring(0, 4)">
                年
                <input style="width: 20px; outline: none; border: none;" :value="patientfvr.possible_time_of_infection.substring(5, 7)">
                月
                <input style="width: 20px; outline: none; border: none;" :value="patientfvr.possible_time_of_infection.substring(8, 10)">
                日
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_67_30_1"   style="width: 100%; display: flex;  align-items: center;">
                可能感染途径:
                <div style="width:82%; display: flex;justify-content: space-around">
                  <div style="width: 13%; display: flex">
                    <label for="Possible_route_of_infection_blood_transfusion_option1">输血 </label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_blood_transfusion" id="Possible_route_of_infection_blood_transfusion_option1" value="输血" v-model="patientfvr.Possible_route_of_infection_blood_transfusion">
                    <label for="Possible_route_of_infection_blood_transfusion_option1"></label>
                  </div>

                  <div style="width: 13%; display: flex">
                    <label for="Possible_route_of_infection_drugs_option1">吸毒</label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_drugs" id="Possible_route_of_infection_drugs_option1" value="吸毒" v-model="patientfvr.possible_route_of_infection_drugs">
                    <label for="Possible_route_of_infection_drugs_option1"></label>
                  </div>

                  <div style="width: 16%; display: flex">
                    <label for="Possible_route_of_infection_sex_option1">性接触</label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_sex" id="Possible_route_of_infection_sex_option1" value="性接触" v-model="patientfvr.possible_route_of_infection_sex">
                    <label for="Possible_route_of_infection_sex_option1"></label>
                  </div>

                  <div style="width: 20%; display: flex">
                    <label for="Possible_route_of_infection_mact_option1">母婴传播</label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_mact" id="Possible_route_of_infection_mact_option1" value="母婴传播" v-model="patientfvr.possible_route_of_infection_mact">
                    <label for="Possible_route_of_infection_mact_option1"></label>
                  </div>

                  <div style="width: 20%; display: flex">
                    <label for="Possible_route_of_infection_blood_donation_option1">有偿供血</label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_blood_donation" id="Possible_route_of_infection_blood_donation_option1" value="有偿供血" v-model="patientfvr.possible_route_of_infection_blood_donation">
                    <label for="Possible_route_of_infection_blood_donation_option1"></label>
                  </div>

                  <div style="width: 16%; display: flex">
                    <label for="Possible_route_of_infection_other_option1">不明</label>
                    <div style="width: 5px"></div>
                    <input type="checkbox" name="Possible_route_of_infection_other" id="Possible_route_of_infection_other_option1" value="不明" v-model="patientfvr.possible_route_of_infection_other">
                    <label for="Possible_route_of_infection_other_option1"></label>
                  </div>

                </div>
              </div>
            </div>

            <div>
              <div class="ceil_100_30_2" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">主诉:</div>
              <div  class="ceil_100_50_2" style="height: 90px; border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.cardinal_symptom"></textarea>
              </div>
            </div>

            <div>
              <div class="ceil_100_30_1" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">现病史:（包括发病时间、病因、病程、治疗、病情进展）</div>
              <div  class="ceil_100_50_1" style="height: 90px; border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.history_of_present_illness"></textarea>
              </div>
            </div>

            <div>
              <div class="ceil_100_30_2" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">既往史:（包括肝炎、结核、伤寒、性病、疟疾及其它疾病等）</div>
              <div  class="ceil_100_50_2" style="height: 90px; border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.past_medical_history"></textarea>
              </div>
            </div>

            <div>
              <div class="ceil_100_30_1" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">个人史:（同性恋、异性恋、双性恋、吸毒、输血、卖血等）</div>
              <div  class="ceil_100_50_1" style="height: 90px; border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.personal_history"></textarea>
              </div>
            </div>

            <div style="height: 100px; display: flex">
              <div style="width: 8%; padding-left: 10px; box-sizing: border-box; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">家族史: </div>
              <div class="ceil_100_50_2" style="width:94%; height: 100%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.family_history"></textarea>
              </div>
            </div>

            <div style="height: 100px; display: flex">
              <div style="width: 26%; padding-left: 10px; box-sizing: border-box; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">婚姻史:（配偶和子女情况） </div>
              <div class="ceil_100_50_1" style="width:94%; height: 100%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style="margin-top: 3px; font-weight: 700" v-model="patientfvr.marital_history"></textarea>
              </div>
            </div>

            <div class="ceil_100_50_2"  >
              <div style="height:50%; display: flex; justify-content: space-around">
                <div style="width: 15%; display: flex; align-items: center;">艾滋病用药史:</div>

                <div style="width: 85%; display: flex; justify-content: space-around">
                  <div style="width: 10%; display: flex; align-items: center;">
                    <label for="AIDS_medication_history_whether_option1">是</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="AIDS_medication_history_whether" id="AIDS_medication_history_whether_option1" value="是" v-model="patientfvr.aids_medication_history_whether">
                    <label for="AIDS_medication_history_whether_option1"></label>
                  </div>

                  <div style="width: 10%; display: flex; align-items: center;">
                    <label for="AIDS_medication_history_whether_option2">否</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="AIDS_medication_history_whether" id="AIDS_medication_history_whether_option2" value="否" v-model="patientfvr.aids_medication_history_whether" @click="click1('AIDS_medication_history_whether_option2', patientfvr.aids_medication_history_whether)">
                    <label for="AIDS_medication_history_whether_option2"></label>
                  </div>

                  <div style="width: 16%; display: flex; align-items: center;">
                    <label for="AIDS_medication_history_type_option1">(中药</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option1" value="中药" v-model="patientfvr.aids_medication_history_type">
                    <label for="AIDS_medication_history_type_option1"></label>
                  </div>

                  <div style="width: 16%; display: flex; align-items: center;">
                    <label for="AIDS_medication_history_type_option2">西药</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option2" value="西药" v-model="patientfvr.aids_medication_history_type">
                    <label for="AIDS_medication_history_type_option2"></label>
                  </div>

                  <div style="width: 16%; display: flex; align-items: center;">
                    <label for="AIDS_medication_history_type_option3">草药</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="AIDS_medication_history_type" id="AIDS_medication_history_type_option3"  value="草药" v-model="patientfvr.aids_medication_history_type">
                    <label for="AIDS_medication_history_type_option3"></label>）
                  </div>

                </div>
              </div>

              <div style="height:50%; display: flex; justify-content: space-between">
                <div style="display: flex; align-items: center;">
                  药物名称: <input style="width: 170px; outline: none; border: none;" v-model="patientfvr.aids_medication_history_drug_name">
                </div>
                <div style="display: flex; align-items: center;">
                  用药时间:
                  <input style="width: 45px; outline: none; border: none;" :value="patientfvr.aids_medication_history_drug_date.substring(0, 4)">
                  年
                  <input style="width: 30px; outline: none; border: none;" :value="patientfvr.aids_medication_history_drug_date.substring(5, 7)">
                  月
                  <input style="width: 30px; outline: none; border: none;" :value="patientfvr.aids_medication_history_drug_date.substring(8, 10)">
                  日
                </div>
                <div style="width: 20px"></div>
                <div style="display: flex; align-items: center;">
                  用药剂量: <input style="width: 140px; outline: none; border: none;" v-model="patientfvr.aids_medication_history_dose">
                </div>
              </div>
            </div>

            <div style="display: flex">
              <div style="display: flex; align-items: center; width: 15%; padding-left: 10px; box-sizing: border-box; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4;">体格检查: </div>
              <div class="ceil_100_30_1" style="display: flex; align-items: center; box-sizing: border-box; width:92%; border-top: 1px solid #aab5b4; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex; justify-content: space-around">
                <div>T:<input style="width:60px;" v-model="patientfvr.temprature">°c</div>
                <div>R:<input style="width:60px; " v-model="patientfvr.respiration">次/<sub>分</sub></div>
                <div>P:<input style="width:60px; " v-model="patientfvr.pulse">次/<sub>分</sub></div>
                <div>BP:<input style="width:60px; " v-model="patientfvr.blood_pressure"> /<input style="width:60px;  "> mmHg</div>
              </div>
            </div>

            <br><br>

            <div style="display: flex">
              <div  class="ceil_100_30_2" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4;">
                一般情况:
                <div style="width:85%; display: flex; justify-content: space-around; ">
                  <div style="width: 35%; display: flex; align-items: center; justify-content: space-around">
                    <div>形体:</div>

                    <div style="width: 22%; display: flex">
                      <label for="physique_option1">瘦小</label>
                      <input type="radio" name="physique" id="physique_option1" value="瘦小" v-model="patientfvr.physique">
                      <label for="physique_option1"></label>
                    </div>

                    <div style="width: 22%; display: flex">
                      <label for="physique_option2">中等</label>
                      <input type="radio" name="physique" id="physique_option2" value="中等" v-model="patientfvr.physique">
                      <label for="physique_option2"></label>
                    </div>

                    <div style="width: 22%; display: flex">
                      <label for="physique_option3">肥胖</label>
                      <input type="radio" name="physique" id="physique_option3" value="肥胖" v-model="patientfvr.physique">
                      <label for="physique_option3"></label>
                    </div>
                  </div>

                  <div style="width: 35%; display: flex; justify-content: space-around">
                    营养:

                    <div style="width: 22%; display: flex">
                      <label for="nourishment_option1">良好 </label>
                      <input type="radio" name="nourishment" id="nourishment_option1" value="良好" v-model="patientfvr.nourishment">
                      <label for="nourishment_option1"></label>
                    </div>

                    <div style="width: 22%; display: flex">
                      <label for="nourishment_option2">中等</label>
                      <input type="radio" name="nourishment" id="nourishment_option2" value="中等" v-model="patientfvr.nourishment">
                      <label for="nourishment_option2"></label>
                    </div>

                    <div style="width: 22%; display: flex">
                      <label for="nourishment_option3">不良</label>
                      <input type="radio" name="nourishment" id="nourishment_option3" value="不良" v-model="patientfvr.nourishment">
                      <label for="nourishment_option3"></label>
                    </div>

                  </div>

                  <div style="width: 25%; display: flex; justify-content: space-around">
                    神志:
                    <div style="width: 35%; display: flex">
                      <label for="consciousness_option1">清楚</label>
                      <input type="radio" name="consciousness" id="consciousness_option1" value="清楚" v-model="patientfvr.consciousness">
                      <label for="consciousness_option1"></label>
                    </div>

                    <div style="width: 35%; display: flex">
                      <label for="consciousness_option2">异常</label>
                      <input type="radio" name="consciousness" id="consciousness_option2" value="异常" v-model="patientfvr.consciousness">
                      <label for="consciousness_option2"></label>
                    </div>

                  </div>
                </div>
              </div>
            </div>

            <div class="ceil_100_30_1" style="display: flex; align-items: center; padding-right: 35%;">
              皮肤:(皮疹、出血点、紫癜、KS部位等)
              <div style="width:40%; display: flex;justify-content: space-evenly">

                <div style="width: 40%; display: flex">
                  <label for="skin_condition_option1">正常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="skin_condition" id="skin_condition_option1" value="正常" v-model="patientfvr.skin_condition">
                  <label for="skin_condition_option1"></label>
                </div>


                <div style="width: 40%; display: flex">
                  <label for="skin_condition_option2">异常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="skin_condition" id="skin_condition_option2" value="异常" v-model="patientfvr.skin_condition">
                  <label for="skin_condition_option2"></label>
                </div>
              </div>

            </div>

            <div style="display: flex">
              <div  class="ceil_100_30_1" style="display: flex; align-items: center; padding-right: 70%">
                黏膜:
                <div style="width:80%; display: flex;justify-content: space-around">

                  <div style="width: 30%; display: flex">
                    <label for="mucosa_option1">正常 </label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="mucosa" id="mucosa_option1" value="正常" v-model="patientfvr.mucosa">
                    <label for="mucosa_option1"></label>
                  </div>

                  <div style="width: 30%; display: flex">
                    <label for="mucosa_option2">异常</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="mucosa" id="mucosa_option2" value="异常" v-model="patientfvr.mucosa">
                    <label for="mucosa_option2"></label>
                  </div>

                </div>
              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_100_30_1" style="display: flex; align-items: center;">
                淋巴结肿大:（大小、部位）
                <div style="width: 3%"></div>
                <div style="width:70%; display: flex; justify-content: space-around">
                  <div style="width: 35%; display: flex;">
                    <label style="width: 30%" for="head_and_neck_enlarged_lymph_nodes_option1">头颈部</label>
                    <input type="checkbox" name="head_and_neck_enlarged_lymph_nodes" id="head_and_neck_enlarged_lymph_nodes_option1" @click="click1('head_and_neck_enlarged_lymph_nodes_option1', '大')">
                    <label for="head_and_neck_enlarged_lymph_nodes_option1"></label>
                    <div style="width: 5%;"></div>
                    <div style="width: 40%;">
                      大小: <input style="width: 20%" id="fvr_head_and_neck_enlarged_lymph_nodes" v-model="patientfvr.head_and_neck_enlarged_lymph_nodes" @blur="blur1('fvr_head_and_neck_enlarged_lymph_nodes', patientfvr.head_and_neck_enlarged_lymph_nodes)">
                    </div>
                  </div>

                  <div style="width: 35%; display: flex;">
                    <label style="width: 20%" for="underarm_enlarged_lymph_nodes_option1">腋下</label>
                    <input type="checkbox" name="underarm_enlarged_lymph_nodes" id="underarm_enlarged_lymph_nodes_option1" @click="click1('underarm_enlarged_lymph_nodes_option1', '大')">
                    <label for="underarm_enlarged_lymph_nodes_option1"></label>
                    <div style="width: 3%"></div>
                    <div style="width: 40%">
                      大小:  <input style="width: 20%" id="fvr_underarm_enlarged_lymph_nodes" v-model="patientfvr.underarm_enlarged_lymph_nodes" @blur="blur1('fvr_underarm_enlarged_lymph_nodes', patientfvr.underarm_enlarged_lymph_nodes)">
                    </div>
                  </div>

                  <div style="width: 30%; display: flex;">
                    <label style="width: 35%" for="groin_enlarged_lymph_nodes_option1">腹股沟</label>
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

            <div class="ceil_100_30_1" style="display: flex; align-items: center;">
              胸部:（包括心肺）
              <div style="margin-left: 30px; width:20%; display: flex;justify-content: space-around">
                <div style="width: 50%; display: flex">
                  <label for="chest_including_heart_and_lung_option1">正常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="chest_including_heart_and_lung" id="chest_including_heart_and_lung_option1" value="正常" v-model="patientfvr.chest_including_heart_and_lung">
                  <label for="chest_including_heart_and_lung_option1"></label>
                </div>

                <div style="width: 50%; display: flex">
                  <label for="chest_including_heart_and_lung_option2">异常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="chest_including_heart_and_lung" id="chest_including_heart_and_lung_option2" value="异常" v-model="patientfvr.chest_including_heart_and_lung">
                  <label for="chest_including_heart_and_lung_option2"></label>
                </div>
              </div>
            </div>

            <div class="ceil_100_30_1" style="display: flex; align-items: center;">
              腹部:（包括肝脾）
              <div style="margin-left: 30px; width:20%; display: flex;justify-content: space-around">
                <div style="width: 50%; display: flex">
                  <label for="abdomen_including_liver_and_spleen_option1">正常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="abdomen_including_liver_and_spleen" id="abdomen_including_liver_and_spleen_option1" value="正常" v-model="patientfvr.abdomen_including_liver_and_spleen">
                  <label for="abdomen_including_liver_and_spleen_option1"></label>
                </div>

                <div style="width: 50%; display: flex">
                  <label for="abdomen_including_liver_and_spleen_option2">异常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="abdomen_including_liver_and_spleen" id="abdomen_including_liver_and_spleen_option2" value="异常" v-model="patientfvr.abdomen_including_liver_and_spleen">
                  <label for="abdomen_including_liver_and_spleen_option2"></label>
                </div>
              </div>
            </div>

            <div class="ceil_100_30_1" style="display: flex; align-items: center;">
              四肢:
              <div style="margin-left: 30px; width:20%; display: flex;justify-content: space-around">
                <div style="display: flex">
                  <label for="limbs_option1">正常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="limbs" id="limbs_option1" value="正常" v-model="patientfvr.limbs">
                  <label for="limbs_option1"></label>
                </div>

                <div style="display: flex">
                  <label for="limbs_option2">异常</label>
                  <div style="width: 5px"></div>
                  <input type="radio" name="limbs" id="limbs_option2" value="异常" v-model="patientfvr.limbs">
                  <label for="limbs_option2"></label>
                </div>

              </div>
            </div>

            <div style="display: flex">
              <div  class="ceil_50_30_2" style="display: flex; align-items: center;">
                舌象: <input style="width: 80%;  ;" v-model="patientfvr.tongue_image">
              </div>

              <div  class="ceil_50_30_2" style="display: flex; align-items: center;">
                脉象: <input style="width: 80%;  ;" v-model="patientfvr.pulse_pattern">
              </div>
            </div>

            <div>
              <div class="ceil_100_30_1" style="display: flex; align-items: center; border-bottom: none; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4;">
                诊断:
                <div style="width:60%; display: flex; justify-content: space-around">
                  <div style="width: 30%; display: flex">
                    <label for="diagnosis_option1">急性感染期</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="diagnosis" id="diagnosis_option1" value="急性感染期" v-model="patientfvr.diagnosis">
                    <label for="diagnosis_option1"></label>
                  </div>

                  <div style="width: 30%; display: flex">
                    <label for="diagnosis_option2">无症状期</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="diagnosis" id="diagnosis_option2" value="无症状期" v-model="patientfvr.diagnosis">
                    <label for="diagnosis_option2"></label>
                  </div>

                  <div style="width: 30%; display: flex">
                    <label for="diagnosis_option3">艾滋病期</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="diagnosis" id="diagnosis_option3" value="艾滋病期" v-model="patientfvr.diagnosis">
                    <label for="diagnosis_option3"></label>
                  </div>
                </div>

              </div>
            </div>

            <div style="display: flex">
              <div style="width: 15%; padding-left: 10px; border-top: none; box-sizing: border-box; border-left: 1px solid #aab5b4; border-right-style: none; border-bottom: 1px solid #aab5b4">其他疾病: </div>
              <div class="ceil_100_50_2" style="width:92%; border-top: none; border-left: none; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4">
                <textarea style=" " v-model="patientfvr.other_diseases"></textarea>
              </div>
            </div>

            <div>
              <div class="ceil_100_30_1" style="display: flex; align-items: center; border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">
                中医辨证分型:
              </div>

              <div class="ceil_100_240_1" style="height: 200px; border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex">
                <div style="width: 20%; height: 100%;">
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
              </div>

            </div>
          </div>

        </div>
        <!--    ////////////////////////////////////////////////////-->
        <br>
        <div style="margin-top: 40px">
          <div style="width:100%; height: 30px;   display: flex;">
            <span style="text-align: center; margin-left: 150px;margin-right: 40px;">目前合并证及其用药</span>
            <div style="width: 10%; display: flex;">
              <label :for="1" >有</label>
              <div style="width: 5px;"></div>
              <input type="radio" id="1" v-model="formData.present_comorbidity_st" value="有" >

              <label :for="1"></label>
            </div>
            <div style="width: 10%; display: flex;">
              <label :for="2">无</label>
              <div style="width: 5px;"></div>
              <input type="radio" id="2" v-model="formData.present_comorbidity_st" value="无" >
              <label :for="2"></label>
            </div>
          </div>

          <table border="1" style="width: 100%; border-collapse: collapse; margin: 20px auto; table-layout: fixed;">
            <thead>
            <tr>
              <th style="width: 25%; word-wrap: break-word;">诊断</th>
              <th style="width: 15%; word-wrap: break-word;">诊断日期</th>
              <th style="width: 20%; word-wrap: break-word;">用药名称</th>
              <th style="width: 10%; word-wrap: break-word;">剂量</th>
              <th style="width: 15%; word-wrap: break-word;">开始日期</th>
              <th style="width: 15%; word-wrap: break-word;">结束日期</th>
            </tr>
            </thead>
            <tbody>
            <tr>
              <td>肺孢子虫肺炎</td>
              <td><input v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_pneumocystis_carinii_pneumonia_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>卡波西肉瘤</td>
              <td><input v-model="formData.present_comorbidity_kaposi_sarcoma_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_kaposi_sarcoma_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_kaposi_sarcoma_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_kaposi_sarcoma_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_kaposi_sarcoma_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>结核</td>
              <td><input v-model="formData.present_comorbidity_concretion_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_concretion_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_concretion_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_concretion_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_concretion_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>单纯疱疹</td>
              <td><input v-model="formData.present_comorbidity_herpes_simplex_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_herpes_simplex_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_herpes_simplex_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_herpes_simplex_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_herpes_simplex_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>隐球菌感染</td>
              <td><input v-model="formData.present_comorbidity_cryptococcal_infection_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_cryptococcal_infection_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_cryptococcal_infection_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_cryptococcal_infection_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_cryptococcal_infection_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>乙肝</td>
              <td><input v-model="formData.present_comorbidity_hepatitis_b_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_hepatitis_b_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_hepatitis_b_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_hepatitis_b_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_hepatitis_b_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>丙肝</td>
              <td><input v-model="formData.present_comorbidity_hepatitis_c_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_hepatitis_c_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_hepatitis_c_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_hepatitis_c_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_hepatitis_c_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>淋病</td>
              <td><input v-model="formData.present_comorbidity_gonorrhoea_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_gonorrhoea_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_gonorrhoea_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_gonorrhoea_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_gonorrhoea_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>巨细胞病毒感染</td>
              <td><input v-model="formData.present_comorbidity_cytomegalovirus_infection_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_cytomegalovirus_infection_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_cytomegalovirus_infection_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_cytomegalovirus_infection_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_cytomegalovirus_infection_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            <tr>
              <td>其他</td>
              <td><input v-model="formData.present_comorbidity_other_date" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_other_name" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input type="text" v-model="formData.present_comorbidity_other_dose" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_other_start" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
              <td><input v-model="formData.present_comorbidity_other_end" style="width: 100%; box-sizing: border-box; word-wrap: break-word;"></td>
            </tr>
            </tbody>
          </table>

        </div>
        <!--    //////////////////////////////// -->
        <br><br><br>
        <div>
          <span style="text-align: center; margin-left: 60px">治疗前症状体征积分及实验室检查</span><span style="margin-left: 200px">体重：</span><input>
          <table border="1" style="width: 90%; margin: auto; border-collapse: collapse; text-align: center; ">
            <tr>
              <th rowspan="2">主要症状积分</th>
              <th colspan="4">积分</th>
              <th colspan="2">实验室检查</th>
              <th rowspan="2">临床意义</th>
            </tr>

            <tr>
              <th style="width: 80px;">0分</th>
              <th style="width: 80px;">2分</th>
              <th style="width: 80px;">4分</th>
              <th style="width: 80px;">6分</th>
              <th>项目</th>
              <th>单位</th>
            </tr>
            <tbody>
            <tr>
              <td>发热</td>
              <td><input name="pre_treatment_m_fever" type="radio" value="0" v-model="formData.pre_treatment_m_fever" id="m_fever1" /><label for="m_fever1"></label></td>
              <td><input name="pre_treatment_m_fever" type="radio" value="2" v-model="formData.pre_treatment_m_fever" id="m_fever2" /><label for="m_fever2"></label></td>
              <td><input name="pre_treatment_m_fever" type="radio" value="4" v-model="formData.pre_treatment_m_fever" id="m_fever3" /><label for="m_fever3"></label></td>
              <td><input name="pre_treatment_m_fever" type="radio" value="6" v-model="formData.pre_treatment_m_fever" id="m_fever4" /><label for="m_fever4" ></label></td>
              <td>WBC</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                正常<input name="WBC" type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_wbc" id="wbc1" /><label for="wbc1"></label>
                异常 <input name="WBC" type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_wbc" id="wbc2" /> <label for="wbc2"></label>

              </td>
            </tr>
            <tr>
              <td>咳嗽</td>
              <td><input name="pre_treatment_m_cough" type="radio" value="0" v-model="formData.pre_treatment_m_cough" id="cough1" /><label for="cough1"></label></td>
              <td><input name="pre_treatment_m_cough" type="radio" value="2" v-model="formData.pre_treatment_m_cough" id="cough2" /> <label for="cough2"></label></td>
              <td><input name="pre_treatment_m_cough" type="radio" value="4" v-model="formData.pre_treatment_m_cough" id="cough3" /><label for="cough3"></label></td>
              <td><input name="pre_treatment_m_cough" type="radio" value="6" v-model="formData.pre_treatment_m_cough" id="cough4" /><label for="cough4"></label></td>
              <td>Ly总数</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                正常 <input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_lyall"  id="lyall1" /><label for="lyall1"> </label>
                异常 <input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_lyall"  id="lyall2"/><label for="lyall2"> </label>
              </td>
            </tr>
            <tr>
              <td>乏力</td>
              <td><input name="pre_treatment_m_fatigue" type="radio" value="0" v-model="formData.pre_treatment_m_fatigue" id="fatigue1" /><label for="fatigue1"></label></td>
              <td><input name="pre_treatment_m_fatigue" type="radio" value="2" v-model="formData.pre_treatment_m_fatigue" id="fatigue2" /><label for="fatigue2"></label></td>
              <td><input name="pre_treatment_m_fatigue" type="radio" value="4" v-model="formData.pre_treatment_m_fatigue" id="fatigue3" /><label for="fatigue3"></label></td>
              <td><input name="pre_treatment_m_fatigue" type="radio" value="6" v-model="formData.pre_treatment_m_fatigue" id="fatigue4" /><label for="fatigue4"></label></td>
              <td>Hb</td>
              <td>g/L</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_hb" id="hb1" /><label for="hb1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_hb" id="hb2" /><label for="hb2"> </label>
              </td>
            </tr>
            <tr>
              <td>纳呆</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_m_anorexia" id="anorexia1" /><label for="anorexia1"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_m_anorexia" id="anorexia2" /><label for="anorexia2"></label></td>
              <td><input type="radio" value="4" v-model="formData.pre_treatment_m_anorexia" id="anorexia3" /><label for="anorexia3"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_m_anorexia" id="anorexia4" /><label for="anorexia4"></label></td>
              <td>Plat</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_plat" id="plat1" /><label for="plat1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_plat" id="plat2" /><label for="plat2"> </label>
              </td>
            </tr>
            <tr>
              <td>腹泻</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_m_diarrhea" id="diarrhea1" /><label for="diarrhea1"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_m_diarrhea" id="diarrhea2" /><label for="diarrhea2"></label></td>
              <td><input type="radio" value="4" v-model="formData.pre_treatment_m_diarrhea" id="diarrhea3" /><label for="diarrhea3"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_m_diarrhea" id="diarrhea4" /><label for="diarrhea4"></label></td>
              <td>尿常规</td>
              <td></td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_urinalysis" id="urinalysis1" /><label for="urinalysis1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_urinalysis" id="urinalysis2" /><label for="urinalysis2"> </label>
              </td>
            </tr>
            <tr>
              <td>呕吐</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_m_vomit" id="vomit1"/><label for="vomit1"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_m_vomit" id="vomit2"/><label for="vomit2"></label></td>
              <td><input type="radio" value="4" v-model="formData.pre_treatment_m_vomit" id="vomit3"/><label for="vomit3"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_m_vomit" id="vomit4"/><label for="vomit4"></label></td>
              <td>便常规</td>
              <td></td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_stool_routine" id="routine1" /><label for="routine1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_stool_routine"  id="routine2" /><label for="routine2"> </label>
              </td>
            </tr>
            <tr>
              <th>次要症状积分</th>
              <th>0分</th>
              <th>1分</th>
              <th>2分</th>
              <th>3分</th>
              <td>Cr</td>
              <td>μmol/L</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cr" id="cr1"  /><label for="cr1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cr"  id="cr2" /><label for="cr2"> </label>
              </td>
            </tr>
            <tr>
              <td>气短(胸闷)</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_shortofbreath" id="shortofbreath1" /><label for="shortofbreath1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_shortofbreath" id="shortofbreath2" /><label for="shortofbreath2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_shortofbreath" id="shortofbreath3" /><label for="shortofbreath3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_shortofbreath" id="shortofbreath4" /><label for="shortofbreath4"></label></td>
              <td>Bun</td>
              <td>mmol</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_bun" id="bun1" /> <label for="bun1"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_bun" id="bun2" /><label for="bun2"> </label>
              </td>
            </tr>
            <tr>
              <td>自汗</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_spontaneous_perspiration" id="perspiration1" /><label for="perspiration1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_spontaneous_perspiration" id="perspiration2" /><label for="perspiration2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_spontaneous_perspiration" id="perspiration3" /><label for="perspiration3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_spontaneous_perspiration" id="perspiration4" /><label for="perspiration4"></label></td>
              <td>ALT</td>
              <td>IU/L</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_alt" id="alt1" /><label for="alt1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_alt"  id="alt2" /><label for="alt2"> </label>
              </td>
            </tr>
            <tr>
              <td>盗汗</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_night_sweat" id="sweat1"/><label for="sweat1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_night_sweat" id="sweat2"/><label for="sweat2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_night_sweat" id="sweat3"/><label for="sweat3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_night_sweat" id="sweat4"/><label for="sweat4"></label></td>
              <td>AST</td>
              <td>IU/L</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_ast" id="ast1"/><label for="ast1"> </label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_ast" id="ast2" /><label for="ast2"> </label>
              </td>
            </tr>
            <tr>
              <td>恶心</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_nausea" id="nausea1" /><label for="nausea1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_nausea" id="nausea2" /><label for="nausea2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_nausea" id="nausea3" /><label for="nausea3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_nausea" id="nausea4" /><label for="nausea4"></label></td>
              <td>病毒载量</td>
              <td></td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_viral_load" id="load1" /> <label for="load1"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_viral_load" id="load2"/> <label for="load2"></label>
              </td>
            </tr>
            <tr>
              <td>脱发</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_alopecia" id="alopecia1"/><label for="alopecia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_alopecia" id="alopecia2"/><label for="alopecia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_alopecia" id="alopecia3"/><label for="alopecia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_alopecia" id="alopecia4"/><label for="alopecia4"></label></td>
              <td>CD4</td>
              <td>Cell/μL</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_CD4" id="cd41" /> <label for="cd41"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_CD4" id="cd42"/><label for="cd42"> </label>
              </td>
            </tr>
            <tr>
              <td>头痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_headache" id="headache1" /><label for="headache1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_headache" id="headache2" /><label for="headache2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_headache" id="headache3" /><label for="headache3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_headache" id="headache4" /><label for="headache4"></label></td>
              <td>CD8</td>
              <td>Cell/μL</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd8" id="cd81"/><label for="cd81"></label>
                异常<input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd8" id="cd82"/> <label for="cd82"></label>
              </td>
            </tr>
            <tr>
              <td>胸痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_thoracodynia" id="thoracodynia1" /><label for="thoracodynia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_thoracodynia" id="thoracodynia2" /><label for="thoracodynia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_thoracodynia" id="thoracodynia3" /><label for="thoracodynia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_thoracodynia" id="thoracodynia4" /><label for="thoracodynia4"></label></td>
              <td>CD4/CD8</td>
              <td></td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd4_cd8"  id="cd4_cd81"/> <label for="cd4_cd81"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd4_cd8"  id="cd4_cd82"/> <label for="cd4_cd82"></label>
              </td>
            </tr>
            <tr>
              <td>腹痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_celialgia" id="celialgia1" /><label for="celialgia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_celialgia" id="celialgia2" /><label for="celialgia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_celialgia" id="celialgia3" /><label for="celialgia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_celialgia" id="celialgia4" /><label for="celialgia4"></label></td>
              <td>CD3</td>
              <td>Cell/μL</td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd3" id="CD31"/> <label for="CD31"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd3" id="CD32"/> <label for="CD32"></label>
              </td>
            </tr>
            <tr>
              <td>腹胀</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_ventosity" id="ventosity1" /><label for="ventosity1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_ventosity" id="ventosity2" /><label for="ventosity2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_ventosity" id="ventosity3" /><label for="ventosity3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_ventosity" id="ventosity4" /><label for="ventosity4"></label></td>
              <td rowspan="4" style="text-align: center;align-content: start">EKG</td>
              <td rowspan="4"></td>
              <td rowspan="4" style="text-align: center;align-content: start">
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_ekg" id="EKG1"/> <label for="EKG1"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_ekg" id="EKG2"/> <label for="EKG2"></label>
              </td>
            </tr>
            <tr>
              <td>肌肉痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_myalgia" id="myalgia1" /><label for="myalgia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_myalgia" id="myalgia2" /><label for="myalgia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_myalgia" id="myalgia3" /><label for="myalgia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_myalgia" id="myalgia4" /><label for="myalgia4"></label></td>
            </tr>
            <tr>
              <td>关节痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_arthralgia" id="arthralgia1" /><label for="arthralgia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_arthralgia" id="arthralgia2" /><label for="arthralgia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_arthralgia" id="arthralgia3" /><label for="arthralgia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_arthralgia" id="arthralgia4" /><label for="arthralgia4"></label></td>
            </tr>
            <tr>
              <td>腰痛</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_lumbago" id="lumbago1" /><label for="lumbago1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_lumbago" id="lumbago2" /><label for="lumbago2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_lumbago" id="lumbago3" /><label for="lumbago3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_lumbago" id="lumbago4" /><label for="lumbago4"></label></td>
            </tr>
            <tr>
              <td>皮肤瘙痒</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_pruritus" id="pruritus1" /><label for="pruritus1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_pruritus" id="pruritus2" /><label for="pruritus2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_pruritus" id="pruritus3" /><label for="pruritus3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_pruritus" id="pruritus4" /><label for="pruritus4"></label></td>
              <td rowspan="2" style="text-align: center;align-content: start">X线</td>
              <td rowspan="2"></td>
              <td rowspan="2" style="text-align: center;align-content: start">
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_x" id="examination_x1"/> <label for="examination_x1"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_x" id="examination_x2"/> <label for="examination_x2"></label>
              </td>
            </tr>
            <tr>
              <td>月经失常</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_s_menoxenia" id="menoxenia1" /><label for="menoxenia1"></label></td>
              <td><input type="radio" value="1" v-model="formData.pre_treatment_s_menoxenia" id="menoxenia2" /><label for="menoxenia2"></label></td>
              <td><input type="radio" value="2" v-model="formData.pre_treatment_s_menoxenia" id="menoxenia3" /><label for="menoxenia3"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_s_menoxenia" id="menoxenia4" /><label for="menoxenia4"></label></td>
            </tr>

            <tr>
              <th>主要体征积分</th>
              <th>0分</th>
              <th>3分</th>
              <th>6分</th>
              <th>9分</th>
              <td>其他检查</td>
              <td></td>
              <td>
                正常 <input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_other"  id="examination_other1"/> <label for="examination_other1"></label>
                异常 <input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_other" id="examination_other2"/> <label for="examination_other2"></label>
              </td>
            </tr>
            <tr>
              <td>皮疹</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_rash" id="rash1" /><label for="rash1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_rash" id="rash2" /><label for="rash2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_rash" id="rash3" /><label for="rash3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_rash" id="rash4" /><label for="rash4"></label></td>
              <td ></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>黏膜溃疡</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" id="ulcer1" /><label for="ulcer1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" id="ulcer2" /><label for="ulcer2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" id="ulcer3" /><label for="ulcer3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" id="ulcer4" /><label for="ulcer4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>口糜</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_stomatitis" id="stomatitis1" /><label for="stomatitis1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_stomatitis" id="stomatitis2" /><label for="stomatitis2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_stomatitis" id="stomatitis3" /><label for="stomatitis3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_stomatitis" id="stomatitis4" /><label for="stomatitis4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>疱疹</td>
              <td><input  type="radio" value="0" v-model="formData.pre_treatment_major_sign_herpes" id="herpes1" /><label for="herpes1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_herpes" id="herpes2" /><label for="herpes2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_herpes" id="herpes3" /><label for="herpes3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_herpes" id="herpes4" /><label for="herpes4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>卡西波肉瘤</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" id="sarcoma1" /><label for="sarcoma1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" id="sarcoma2" /><label for="sarcoma2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" id="sarcoma3" /><label for="sarcoma3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" id="sarcoma4" /><label for="sarcoma4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>淋巴结肿大</td>
              <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_lymphadenopathy" id="lymphadenopathy1" /><label for="lymphadenopathy1"></label></td>
              <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_lymphadenopathy" id="lymphadenopathy2" /><label for="lymphadenopathy2"></label></td>
              <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_lymphadenopathy" id="lymphadenopathy3" /><label for="lymphadenopathy3"></label></td>
              <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_lymphadenopathy" id="lymphadenopathy4" /><label for="lymphadenopathy4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>

            <tr>
              <th>总积分</th>
              <td colspan="4">
                <input v-model="formData.pre_treatment_total_score" style="float: left;width: 30px;  ;margin-left: 15px;">
              </td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr style="height: 40px;">
              <th>本月主诉</th>
              <td colspan="7" >
                <input v-model="formData.pre_treatment_chief_suit_of_the_month" style="float: left;height: 20px;  ;width: 90%">
              </td>
            </tr>
            <tr style="border: none;">
              <td colspan="8" style="padding: 0; border: none;">
                <div style="display: flex; align-items: center;margin-top: 10px;margin-bottom: 10px">
                  <span style="margin-left: 10px;width: 150px;">本月感冒次数：</span>
                  <input style="display: inline-block;width: 50px;  ;" v-model="formData.pre_treatment_m_number_of_colds">
                  <span style="margin-left: 10px">次</span>
                  <span style="display: inline-block;margin-left: 450px;" >卡洛夫斯基积分：</span>
                  <input style="display: inline-block;width: 50px;  ;" v-model="formData.pre_treatment_karolski_integral">
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <div style="margin-bottom: 20px">
                  <span style="float: left">舌象:</span><span><input v-model="formData.tongue_image"></span>
                </div>
                <div>
                  <span style="float: left">脉象:</span><span><input v-model="formData.pulse_pattern"></span>
                </div>
              </td>
              <td colspan="4">
                <div>
                  <div class="ceil_100_30_1" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">
                    中医辨证分型:
                  </div>

                  <div class="ceil_100_240_1" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex">
                    <div style=" height: 100%;">
                      <div style="display: flex">
                        <label for="TCM_sdac_option11">热毒内蕴证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option11" value="热毒内蕴证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option11"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option21">肝郁气滞证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option21" value="肝郁气滞证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option21"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option31">肺脾两虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option31" value="肺脾两虚证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option31"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option41">气虚血瘀证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option41" value="气虚血瘀证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option41"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option51">阴虚内热证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option51" value="阴虚内热证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option51"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option61">气阴两虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option61" value="气阴两虚证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option61"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option71">脾肾阳虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option71" value="脾肾阳虚证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option71"></label>
                      </div>

                      <div style="display: flex;">
                        <label for="TCM_sdac_option91">寒热错杂证</label>
                        <div style="width:5px;"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option91" value="寒热错杂证" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option91"></label>
                      </div>

                      <div style="width: 100%; box-sizing: border-box; display: flex;">
                        <label for="TCM_sdac_option81">其他型</label>
                        <div style="width:10px;"></div>
                        <input type="radio" name="TCM_sdac1" id="TCM_sdac_option81" value="其他型" v-model="patientfvr.tcm_sdac" >
                        <label for="TCM_sdac_option81"></label>
                        <div style="width: 10px"></div>
                      </div>
                    </div>
                  </div>

                </div>
              </td>
              <td>医师签名</td>
              <td>
                <input style="display: inline-block" v-model="formData.pre_treatment_physician_signature">
              </td>
            </tr>
            <tr>
              <td colspan="6" style="text-align: left;"> <!-- 药物部分紧靠左边 -->
                <span>药物：</span>
                <input type="text" v-model="formData.pre_treatment_medicine">
              </td>
              <td rowspan="2">
                日期
              </td>
              <td rowspan="2">
                <input  id="dateInput" v-model="formData.pre_treatment_date">
              </td>
            </tr>
            <tr>
              <td colspan="6">
                <div>
                  <span>同时服用HAART:</span>

                  <!-- “是”单选框 -->

                  是
                  <input id="haart1" name="同时服用HAART" type="radio" v-model="formData.pre_treatment_haaart_st" value="yes" @change="clearTimeIfNo('yes')" >
                  <label for="haart1"></label>


                  <!-- “否”单选框 -->

                  否
                  <input id="haart2" name="同时服用HAART" type="radio" v-model="formData.pre_treatment_haaart_st" value="no" @change="clearTimeIfNo('no')" >
                  <label for="haart2"></label>

                  <span>时间</span>

                  <!-- 当选择 "是" 时，显示文本输入框 -->
                  <input
                      v-if="formData.pre_treatment_haaart_st === 'yes'"
                      type="text"
                      v-model="formData.pre_treatment_haaart_date"
                      placeholder="请输入时间"
                  />
                </div>
              </td>
            </tr>

            </tbody>
          </table>
        </div>
      </div>
      <!--    ///////////////////////////////////-->

      <div style="page-break-after: always">
        <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
          <h2>HIV/AIDS患者的PRO量表</h2>
        </div>
        <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
          <span style="font-weight: bold">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;填写说明:</span>
          &nbsp;&nbsp;填写量表时，请您不要有任何顾虑，
          从您自身真实感受的角度独立回答所有问题。一般信息中各项内容都必须填写，不能填或错填。如果某个问题您不能肯定选择哪个答案，
          就选择最接近您自己真实感觉的那个答案。如果您确定某个答案，请在该答案相对应的“□”内划“✔”。谢谢您的参与!
        </div>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
          <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;例如:</span>
        </div>
        <div style="margin-left: 3%; width: 95%; box-sizing: border-box; display: flex">
          <div class="ceil_28_30_1"  >
            您感到疲乏无力吗？
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'1'">
            <label for="item.name+'1'"></label>
            <label for="item.name+'1'" style="width: 75%;">完全没有</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'2'">
            <label for="item.name+'2'"></label>
            <label for="item.name+'2'" style="width: 75%;">很少有有</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'3'">
            <label for="item.name+'3'"></label>
            <label for="item.name+'3'" style="width: 75%;">有</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'4'">
            <label for="item.name+'4'"></label>
            <label for="item.name+'4'" style="width: 75%;">多数有</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'5'">
            <label for="item.name+'5'"></label>
            <label for="item.name+'5'" style="width: 75%;">几乎没有</label>
          </div>
        </div>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
          <span style="   font-weight: bold">&nbsp;&nbsp;躯体状况（请您根据自己的情况填写4周来的感受）:</span>
        </div>

        <br>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box" v-for="(item, idx) in (contents)" :key="idx">
          <div v-if="item.flag===1" style="display: flex;">
            <div v-if="idx%2===0" class="ceil_28_30_1"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-else class="ceil_28_30_2"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
            </div>
          </div>
          <div v-else style="display: flex;">
            <div v-if="idx%2===0" class="ceil_28_50_1"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-else class="ceil_28_50_2"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="pro[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%">{{item.content_1}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="pro[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%">{{item.content_2}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="pro[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%">{{item.content_3}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="pro[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%">{{item.content_4}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="pro[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%">{{item.content_5}}</label>
            </div>
          </div>
          <div style="width: 100%;" v-if="idx===27">
            <span style="   font-weight: bold;">&nbsp;&nbsp;生活状况（请您根据自己的情况填写4周来的感受）:</span>
          </div>
          <div style="width:100%;" v-if="idx===40">
            <span style="   font-weight: bold;">&nbsp;&nbsp;总体感受（请您根据自己的情况填写4周来的感受）:</span>
          </div>
        </div>

        <div style="width: 100%; height: 30px; box-sizing: border-box; margin-top: 20px;   ; display: flex; justify-content: space-around">
          <div style=" ; font-weight: bold;">检查医生签名
            <input style="width: 150px; outline: none; border: none; border-bottom: 1px solid black;  ;" v-model="pros.pro_physician_signature"></div>
          <div style=" ; font-weight: bold">
            填写日期:
            <input style="width: 50px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="pros.pro_date.substring(0, 4)">
            年
            <input style="width: 30px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="pros.pro_date.substring(5, 7)">
            月
            <input style="width: 30px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="pros.pro_date.substring(8, 10)">
            日
          </div>
        </div>

      </div>
      <!--    ////////////////////////////////////-->
      <!--    ////////////////////////////////////////////-->
      <div style="page-break-after: always">
        <div style="margin-left: 3%; width: 95%; display: flex;  box-sizing: border-box">
          <div style="width: 98%; display: flex; justify-content: center">
            <h2>WHO-HIV生存质量量</h2>
          </div>
        </div>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
          <span style="font-weight: bold">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;填写说明:</span>
          &nbsp;&nbsp;下列问题是要了解您对自己的生存质量、健康情况以及其他生活的感觉如何，请您一定回答所有问题。
          如果某个问题您不能肯定如何回答，就选择看上去最适合的那个，那通常是您的第一反应。请记住您自己的标准、愿望，高兴和担心。
          我们要求您考虑您最近两星期内的情况。请阅读每个问题，请在相对应的“口”里划“✔”。
        </div>

        <br>
        <br>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
          <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;例如:</span>
        </div>

        <div style="margin-left: 3%; width: 95%; box-sizing: border-box; display: flex">
          <div class="ceil_28_30_1"  >
            您怎么评价您的生活质量？
          </div>
          <div class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'1'">
            <label for="item.name+'1'"></label>
            <label for="item.name+'1'" style="width: 75%;">非常差</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'2'">
            <label for="item.name+'2'"></label>
            <label for="item.name+'2'" style="width: 75%;">差</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'3'">
            <label for="item.name+'3'"></label>
            <label for="item.name+'3'" style="width: 75%;">既不好也不差</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'4'">
            <label for="item.name+'4'"></label>
            <label for="item.name+'4'" style="width: 75%;">好</label>
          </div>
          <div class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
            <input style="width: 25%" type="radio" id="item.name+'5'">
            <label for="item.name+'5'"></label>
            <label for="item.name+'5'" style="width: 75%;">很好</label>
          </div>
        </div>

        <div div style="margin-left: 3%; width: 95%; box-sizing: border-box; display: flex; justify-content: center">
          <div style="width: 90%; border-bottom: 3px solid black"></div>
        </div>
        <br>

        <div style="margin-left: 3%; width: 95%;  box-sizing: border-box" v-for="(item, idx) in (contents1)" :key="idx">
          <div v-if="item.flag===1" style="display: flex;">
            <div v-if="idx%2===0" class="ceil_28_30_1"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-else class="ceil_28_30_2">
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1" style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_30_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
            </div>
            <div v-else class="ceil_14_30_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
            </div>
          </div>
          <div v-else style="display: flex;">
            <div v-if="idx%2===0" class="ceil_28_50_1"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-else class="ceil_28_50_2"  >
              {{idx + 1}}.&nbsp;&nbsp;&nbsp;&nbsp;{{item.title}}
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
              <label :for="item.name+'1'"></label>
              <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
              <label :for="item.name+'2'"></label>
              <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
              <label :for="item.name+'3'"></label>
              <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
              <label :for="item.name+'4'"></label>
              <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
            </div>
            <div v-if="idx%2===0" class="ceil_14_50_1"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
            </div>
            <div v-else class="ceil_14_50_2"   style="display: flex; justify-content: space-evenly">
              <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
              <label :for="item.name+'5'"></label>
              <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
            </div>
          </div>
          <div style="width: 100%;" v-if="idx===1">
            <span style="   font-weight: bold;">&nbsp;&nbsp;下列问题是问您在最近两周内经历了多少特定事情</span>
          </div>
          <div style="width:100%;" v-if="idx===12">
            <span style="   font-weight: bold;">&nbsp;&nbsp;下列问题是关于您最近两周所经历的事或特定的感受</span>
          </div>
          <div style="width:100%;" v-if="idx===19">
            <span style="   font-weight: bold;">&nbsp;&nbsp;下列问题是问您最近两周感觉您生活的不同侧面有多好或多满意</span>
          </div>
          <div style="width:100%;" v-if="idx===29">
            <span style="   font-weight: bold;">&nbsp;&nbsp;下列问题是问您经常感觉或经历特定事情</span>
          </div>
        </div>

        <div style="margin-left: 3%; width: 95%; height: 35px;">
          <div style="width: 98%; height: 100%; display: flex; box-sizing: border-box"  >
            <div style="width: 29%; background-color: #928d8a; padding-left: 10px"> 有其他人帮助您填写本表吗？</div>
            <div style="width: 30%; display: flex">
              <div style="width: 5%"></div>
              <input type="radio" name="sczl_help_st" id="sczl_help_st1" value="有" v-model="sczls.sczl_help_st">
              <label for="sczl_help_st1"></label>
              <div style="width: 5px;"></div>
              <label for="sczl_help_st1" style="width: 40px;">有</label>
            </div>
            <div style="width: 45%; display: flex">
              <div style="width: 15px;"></div>
              <input type="radio" name="sczl_help_st" id="sczl_help_st2" value="无" v-model="sczl.sczl_help_st">
              <label for="sczl_help_st2"></label>
              <div style="width: 5px;"></div>
              <label for="sczl_help_st2" style="width: 40px;">无</label>
            </div>
          </div>
        </div>

        <div style="width: 100%; height: 30px; box-sizing: border-box; margin-top: 20px;   ; display: flex; justify-content: space-around">
          <div style=" ; font-weight: bold;">检查医生签名
            <input style="width: 150px; outline: none; border: none; border-bottom: 1px solid black;  ;" v-model="sczls.sczl_physician_signature"></div>
          <div style=" ; font-weight: bold">
            填写日期:
            <input style="width: 50px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="sczls.sczl_date.substring(0, 4)">
            年
            <input style="width: 30px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="sczls.sczl_date.substring(5, 7)">
            月
            <input style="width: 30px; outline: none; border: none; border-bottom: 1px solid black;  ;" :value="sczls.sczl_date.substring(8, 10)">
            日
          </div>
        </div>

      </div>
      <!--    ////////////////////////////-->

      <!--    复诊表-->
      <div  v-for="(item, index) in agrformData" :key="index" style="margin-top: 100px;">
        <!--      积分表-->
        <div style="page-break-after: always">
          <span style="text-align: center; margin-left: 60px">治疗后症状体征积分</span><span style="margin-left: 200px">体重：</span><input v-model="item.weight ">
          <table border="1" style="width: 90%; margin: auto; border-collapse: collapse; text-align: center; ">

            <tr>
              <td style="width: 150px"></td>
              <td colspan="7">
                <div style="float: left">
                  <span style="color: #000c17;margin-right: 20px">用药后第</span><input  v-model="item.count"><span style="color: #000c17;margin-left: 20px">个月症状体征积分</span>
                </div>
              </td>
            </tr>
            <tr>
              <td style="text-align: center">
                脱落
              </td>
              <td colspan="7">
                <div >
                  <div style="float: left">
                    <!-- “是”单选框 -->

                    否
                    <input :name="'falls_st' + index" type="radio" v-model=" item.falls_st" value="no"  :id="'wea1' + index">
                    <label for="'wea1' + index"> </label>
                    是
                    <input :name="'falls_st' + index"   type="radio" v-model=" item.falls_st" value="yes" :id="'wea2' + index" >
                    <label for="'wea2' + index"> </label>
                    <!-- “否”单选框 -->
                  </div>

                  <div  style="float: left">
                    <span style="margin-left: 30px">原因:</span>

                    外出务工
                    <input id="falls_reason1" :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason" value="外出务工" >
                    <label for="falls_reason1"> </label>

                    不愿服药
                    <input id="falls_reason2" :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason" value="不愿服药">
                    <label for="falls_reason2"></label>

                    自动退出
                    <input id="falls_reason3" :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason" value="自动退出">
                    <label for="falls_reason3"></label>

                    交通不便不愿取药
                    <input id="falls_reason4" :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason" value="交通不便不愿取药">
                    <label for="falls_reason4"></label>

                    出狱
                    <input id="falls_reason5" :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason" value="出狱">
                    <label for="falls_reason5"></label>

                    其他
                    <input id="falls_reason6"  :name="'falls_reason' + index" type="radio" v-model=" item.falls_reason_other" value="yes">
                    <label for="falls_reason6"></label>
                    <!-- 当选择 "是" 时，显示文本输入框 -->
                    <input

                        type="text"
                        v-model=" item.falls_reason"
                        placeholder="请输入其他原因"
                    />

                  </div>
                </div>
              </td>
            </tr>
            <tr>
              <td>死亡</td>
              <td colspan="7">
                <div style="float: left">
                  <!-- “是”单选框 -->

                  是
                  <input id="death_st1" :name="'death_st' + index"  type="radio" v-model=" item.death_st" value="yes" @change="agrcleardeath_st('yes')">
                  <label for="death_st1">
                  </label>

                  <!-- “否”单选框 -->

                  否
                  <input id="death_st2"   :name="'death_st' + index" type="radio" v-model=" item.death_st" value="no" @change="agrcleardeath_st('no')">
                  <label for="death_st2">
                  </label>
                </div>
                <div  style="float: left">
                  <span style="margin-left: 30px">(原因:</span>

                  <input
                      type="text"
                      v-model=" item.death_reason"
                      placeholder="请输入原因"
                  />
                  <span >)</span>
                </div>
                <div>
                  时间：<input style="width: 50px"> 年<input style="width: 50px"> 月<input style="width: 50px"> 日
                </div>
              </td>
            </tr>
            <tr>
              <th rowspan="2">主要症状积分</th>
              <th colspan="4">积分</th>
              <th colspan="2">实验室检查</th>
              <th rowspan="2">临床意义</th>
            </tr>
            <tr>
              <th style="width: 80px">0分</th>
              <th style="width: 80px">2分</th>
              <th style="width: 80px">4分</th>
              <th style="width: 80px">6分</th>
              <th>项目</th>
              <th>单位</th>
            </tr>

            <tbody>
            <tr>
              <td>发热</td>
              <td><input  :name="'agrm_fever' + index" type="radio" value="0" v-model=" item.m_fever" id="agrm_fever1" /><label for="agrm_fever1"></label></td>
              <td><input :name="'agrm_fever' + index" type="radio" value="2" v-model=" item.m_fever" id="agrm_fever2" /><label for="agrm_fever2"></label></td>
              <td><input :name="'agrm_fever' + index" type="radio" value="4" v-model=" item.m_fever" id="agrm_fever3" /><label for="agrm_fever3"></label></td>
              <td><input  :name="'agrm_fever' + index" type="radio" value="6" v-model=" item.m_fever" id="agrm_fever4" /><label for="agrm_fever4"></label></td>
              <td>WBC</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                <input :name="'agrWBC' + index"  type="radio" value="正常" v-model=" item.laboratory_examination_wbc" id="agrwbc1" /> 正常 <label for="agrwbc1"></label>
                <input :name="'agrWBC' + index" type="radio" value="异常" v-model=" item.laboratory_examination_wbc" id="agrwbc2"  /> 异常 <label for="agrwbc2"></label>
              </td>
            </tr>
            <tr>
              <td>咳嗽</td>
              <td><input :name="'agrm_cough' + index"  type="radio" value="0" v-model="item.m_cough" id="agrcough1" /><label for="agrcough1"></label></td>
              <td><input :name="'agrm_cough' + index" type="radio" value="2" v-model="item.m_cough" id="agrcough2" /> <label for="agrcough2"></label></td>
              <td><input :name="'agrm_cough' + index" type="radio" value="4" v-model="item.m_cough" id="agrcough3" /><label for="agrcough3"></label></td>
              <td><input :name="'agrm_cough' + index" type="radio" value="6" v-model="item.m_cough" id="agrcough4" /><label for="agrcough4"></label></td>
              <td>Ly总数</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                正常 <input :name="'agrlaboratory_examination_Lyall' + index"  type="radio" value="正常" v-model="item.laboratory_examination_lyall"  id="agrlyall1" /><label for="agrlyall1"> </label>
                异常 <input :name="'agrlaboratory_examination_Lyall' + index" type="radio" value="异常" v-model="item.laboratory_examination_lyall"  id="agrlyall2"/><label for="agrlyall2"> </label>
              </td>
            </tr>
            <tr>
              <td>乏力</td>
              <td><input :name="'agrm_fatigue' + index"  type="radio" value="0" v-model="item.m_fatigue" id="agrfatigue1" /><label for="agrfatigue1"></label></td>
              <td><input :name="'agrm_fatigue' + index" type="radio" value="2" v-model="item.m_fatigue" id="agrfatigue2" /><label for="agrfatigue2"></label></td>
              <td><input :name="'agrm_fatigue' + index" type="radio" value="4" v-model="item.m_fatigue" id="agrfatigue3" /><label for="agrfatigue3"></label></td>
              <td><input :name="'agrm_fatigue' + index" type="radio" value="6" v-model="item.m_fatigue" id="agrfatigue4" /><label for="agrfatigue4"></label></td>
              <td>Hb</td>
              <td>g/L</td>
              <td>
                正常 <input :name="'examination_hb' + index"  type="radio" value="正常" v-model="item.laboratory_examination_hb" id="agrhb1" /><label for="agrhb1"> </label>
                异常 <input :name="'examination_hb' + index" type="radio" value="异常" v-model="item.laboratory_examination_hb" id="agrhb2" /><label for="agrhb2"> </label>
              </td>
            </tr>
            <tr>
              <td>纳呆</td>
              <td><input :name="'agranorexia' + index"  type="radio" value="0" v-model="item.m_anorexia" id="agranorexia1" /><label for="agranorexia1"></label></td>
              <td><input :name="'agranorexia' + index" type="radio" value="2" v-model="item.m_anorexia" id="agranorexia2" /><label for="agranorexia2"></label></td>
              <td><input :name="'agranorexia' + index" type="radio" value="4" v-model="item.m_anorexia" id="agranorexia3" /><label for="agranorexia3"></label></td>
              <td><input :name="'agranorexia' + index" type="radio" value="6" v-model="item.m_anorexia" id="agranorexia4" /><label for="agranorexia4"></label></td>
              <td>Plat</td>
              <td>×10<sup>9</sup>/L</td>
              <td>
                正常 <input :name="'agrplat' + index"  type="radio" value="正常" v-model="item.laboratory_examination_plat" id="agrplat1" /><label for="agrplat1"> </label>
                异常 <input :name="'agrplat' + index" type="radio" value="异常" v-model="item.laboratory_examination_plat" id="agrplat2" /><label for="agrplat2"> </label>
              </td>
            </tr>
            <tr>
              <td>腹泻</td>
              <td><input :name="'agrm_diarrhea' + index"  type="radio" value="0" v-model="item.m_diarrhea" id="agrdiarrhea1" /><label for="agrdiarrhea1"></label></td>
              <td><input :name="'agrm_diarrhea' + index" type="radio" value="2" v-model="item.m_diarrhea" id="agrdiarrhea2" /><label for="agrdiarrhea2"></label></td>
              <td><input :name="'agrm_diarrhea' + index" type="radio" value="4" v-model="item.m_diarrhea" id="agrdiarrhea3" /><label for="agrdiarrhea3"></label></td>
              <td><input :name="'agrm_diarrhea' + index" type="radio" value="6" v-model="item.m_diarrhea" id="agrdiarrhea4" /><label for="agrdiarrhea4"></label></td>
              <td>尿常规</td>
              <td></td>
              <td>
                正常 <input :name="'agrurinalysis' + index"  type="radio" value="正常" v-model="item.laboratory_examination_urinalysis" id="agrurinalysis1" /><label for="agrurinalysis1"> </label>
                异常 <input :name="'agrurinalysis' + index" type="radio" value="异常" v-model="item.laboratory_examination_urinalysis" id="agrurinalysis2" /><label for="agrurinalysis2"> </label>
              </td>
            </tr>
            <tr>
              <td>呕吐</td>
              <td><input :name="'agrvomit' + index"  type="radio" value="0" v-model="item.m_vomit" id="agrvomit1"/><label for="agrvomit1"></label></td>
              <td><input :name="'agrvomit' + index" type="radio" value="2" v-model="item.m_vomit" id="agrvomit2"/><label for="agrvomit2"></label></td>
              <td><input :name="'agrvomit' + index" type="radio" value="4" v-model="item.m_vomit" id="agrvomit3"/><label for="agrvomit3"></label></td>
              <td><input :name="'agrvomit' + index" type="radio" value="6" v-model="item.m_vomit" id="agrvomit4"/><label for="agrvomit4"></label></td>
              <td>便常规</td>
              <td></td>
              <td>
                正常 <input :name="'agrroutine' + index"  type="radio" value="正常" v-model="item.laboratory_examination_stool_routine" id="agrroutine1" /><label for="agrroutine1"> </label>
                异常 <input :name="'agrroutine' + index" type="radio" value="异常" v-model="item.laboratory_examination_stool_routine"  id="agrroutine2" /><label for="agrroutine2"> </label>
              </td>
            </tr>
            <tr>
              <th>次要症状积分</th>
              <th>0分</th>
              <th>1分</th>
              <th>2分</th>
              <th>3分</th>
              <td>Cr</td>
              <td>μmol/L</td>
              <td>
                正常 <input :name="'agrcr' + index"  type="radio" value="正常" v-model="item.laboratory_examination_cr" id="agrcr1"  /><label for="agrcr1"> </label>
                异常 <input :name="'agrcr' + index" type="radio" value="异常" v-model="item.laboratory_examination_cr"  id="agrcr2" /><label for="agrcr2"> </label>
              </td>
            </tr>
            <tr>
              <td>气短(胸闷)</td>
              <td><input :name="'agrshortofbreath' + index"  type="radio" value="0" v-model="item.s_shortofbreath" id="agrshortofbreath1" /><label for="agrshortofbreath1"></label></td>
              <td><input :name="'agrshortofbreath' + index" type="radio" value="1" v-model="item.s_shortofbreath" id="agrshortofbreath2" /><label for="agrshortofbreath2"></label></td>
              <td><input :name="'agrshortofbreath' + index" type="radio" value="2" v-model="item.s_shortofbreath" id="agrshortofbreath3" /><label for="agrshortofbreath3"></label></td>
              <td><input :name="'agrshortofbreath' + index" type="radio" value="3" v-model="item.s_shortofbreath" id="agrshortofbreath4" /><label for="agrshortofbreath4"></label></td>
              <td>Bun</td>
              <td>mmol</td>
              <td>
                正常 <input :name="'agrbun' + index" type="radio" value="正常" v-model="item.laboratory_examination_bun" id="agrbun1" /> <label for="agrbun1"></label>
                异常 <input :name="'agrbun' + index" type="radio" value="异常" v-model="item.laboratory_examination_bun" id="agrbun2" /><label for="agrbun2"> </label>
              </td>
            </tr>
            <tr>
              <td>自汗</td>
              <td><input :name="'agrperspiration' + index"  type="radio" value="0" v-model="item.s_spontaneous_perspiration" id="agrperspiration1" /><label for="agrperspiration1"></label></td>
              <td><input :name="'agrperspiration' + index" type="radio" value="1" v-model="item.s_spontaneous_perspiration" id="agrperspiration2" /><label for="agrperspiration2"></label></td>
              <td><input :name="'agrperspiration' + index" type="radio" value="2" v-model="item.s_spontaneous_perspiration" id="agrperspiration3" /><label for="agrperspiration3"></label></td>
              <td><input :name="'agrperspiration' + index" type="radio" value="3" v-model="item.s_spontaneous_perspiration" id="agrperspiration4" /><label for="agrperspiration4"></label></td>
              <td>ALT</td>
              <td>IU/L</td>
              <td>
                正常 <input :name="'agralt1' + index"  type="radio" value="正常" v-model="item.laboratory_examination_alt" id="agralt1" /><label for="agralt1"> </label>
                异常 <input :name="'agralt1' + index" type="radio" value="异常" v-model="item.laboratory_examination_alt"  id="agralt2" /><label for="agralt2"> </label>
              </td>
            </tr>
            <tr>
              <td>盗汗</td>
              <td><input :name="'agrsweat' + index"  type="radio" value="0" v-model="item.s_night_sweat" id="agrsweat1"/><label for="agrsweat1"></label></td>
              <td><input :name="'agrsweat' + index" type="radio" value="1" v-model="item.s_night_sweat" id="agrsweat2"/><label for="agrsweat2"></label></td>
              <td><input :name="'agrsweat' + index" type="radio" value="2" v-model="item.s_night_sweat" id="agrsweat3"/><label for="agrsweat3"></label></td>
              <td><input :name="'agrsweat' + index" type="radio" value="3" v-model="item.s_night_sweat" id="agrsweat4"/><label for="agrsweat4"></label></td>
              <td>AST</td>
              <td>IU/L</td>
              <td>
                正常 <input :name="'agrast1' + index"  type="radio" value="正常" v-model="item.laboratory_examination_ast" id="agrast1"/><label for="agrast1"> </label>
                异常 <input :name="'agrast1' + index"  type="radio" value="异常" v-model="item.laboratory_examination_ast" id="agrast2" /><label for="agrast2"> </label>
              </td>
            </tr>
            <tr>
              <td>恶心</td>
              <td><input :name="'agrs_nausea' + index"  type="radio" value="0" v-model="item.s_nausea" id="agrnausea1" /><label for="agrnausea1"></label></td>
              <td><input :name="'agrs_nausea' + index" type="radio" value="1" v-model="item.s_nausea" id="agrnausea2" /><label for="agrnausea2"></label></td>
              <td><input :name="'agrs_nausea' + index" type="radio" value="2" v-model="item.s_nausea" id="agrnausea3" /><label for="agrnausea3"></label></td>
              <td><input :name="'agrs_nausea' + index" type="radio" value="3" v-model="item.s_nausea" id="agrnausea4" /><label for="agrnausea4"></label></td>
              <td>病毒载量</td>
              <td></td>
              <td>
                正常 <input :name="'agrload' + index"  type="radio" value="正常" v-model="item.laboratory_examination_viral_load" id="agrload1" /> <label for="agrload1"></label>
                异常 <input :name="'agrload' + index" type="radio" value="异常" v-model="item.laboratory_examination_viral_load" id="agrload2"/> <label for="agrload2"></label>
              </td>
            </tr>
            <tr>
              <td>脱发</td>
              <td><input :name="'agrs_alopecia' + index"  type="radio" value="0" v-model="item.s_alopecia" id="agralopecia1"/><label for="agralopecia1"></label></td>
              <td><input :name="'agrs_alopecia' + index" type="radio" value="1" v-model="item.s_alopecia" id="agralopecia2"/><label for="agralopecia2"></label></td>
              <td><input :name="'agrs_alopecia' + index" type="radio" value="2" v-model="item.s_alopecia" id="agralopecia3"/><label for="agralopecia3"></label></td>
              <td><input :name="'agrs_alopecia' + index" type="radio" value="3" v-model="item.s_alopecia" id="agralopecia4"/><label for="agralopecia4"></label></td>
              <td>CD4</td>
              <td>Cell/μL</td>
              <td>
                正常 <input :name="'agrcd4' + index"  type="radio" value="正常" v-model="item.laboratory_examination_cd4" id="agrcd41" /> <label for="agrcd41"></label>
                异常 <input :name="'agrcd4' + index" type="radio" value="异常" v-model="item.laboratory_examination_cd4" id="agrcd42"/><label for="agrcd42"> </label>
              </td>
            </tr>
            <tr>
              <td>头痛</td>
              <td><input :name="'agrheadache' + index"  type="radio" value="0" v-model="item.s_headache" id="agrheadache1" /><label for="agrheadache1"></label></td>
              <td><input :name="'agrheadache' + index"  type="radio" value="1" v-model="item.s_headache" id="agrheadache2" /><label for="agrheadache2"></label></td>
              <td><input :name="'agrheadache' + index"  type="radio" value="2" v-model="item.s_headache" id="agrheadache3" /><label for="agrheadache3"></label></td>
              <td><input :name="'agrheadache' + index"  type="radio" value="3" v-model="item.s_headache" id="agrheadache4" /><label for="agrheadache4"></label></td>
              <td>CD8</td>
              <td>Cell/μL</td>
              <td>
                正常 <input :name="'agrcd8' + index"  type="radio" value="正常" v-model="item.laboratory_examination_cd8" id="agrcd81"/><label for="agrcd81"></label>
                异常<input :name="'agrcd8' + index" type="radio" value="异常" v-model="item.laboratory_examination_cd8" id="agrcd82"/> <label for="agrcd82"></label>
              </td>
            </tr>
            <tr>
              <td>胸痛</td>
              <td><input :name="'agrthoracodynia' + index"  type="radio" value="0" v-model="item.s_thoracodynia" id="agrthoracodynia1" /><label for="agrthoracodynia1"></label></td>
              <td><input :name="'agrthoracodynia' + index" type="radio" value="1" v-model="item.s_thoracodynia" id="agrthoracodynia2" /><label for="agrthoracodynia2"></label></td>
              <td><input :name="'agrthoracodynia' + index" type="radio" value="2" v-model="item.s_thoracodynia" id="agrthoracodynia3" /><label for="agrthoracodynia3"></label></td>
              <td><input :name="'agrthoracodynia' + index" type="radio" value="3" v-model="item.s_thoracodynia" id="agrthoracodynia4" /><label for="agrthoracodynia4"></label></td>
              <td>CD4/CD8</td>
              <td></td>
              <td>
                正常 <input :name="'agrcd48' + index"  type="radio" value="正常" v-model="item.laboratory_examination_cd4_cd8"  id="agrcd4_cd81"/> <label for="agrcd4_cd81"></label>
                异常 <input :name="'agrcd48' + index" type="radio" value="异常" v-model="item.laboratory_examination_cd4_cd8"  id="agrcd4_cd82"/> <label for="agrcd4_cd82"></label>
              </td>
            </tr>
            <tr>
              <td>腹痛</td>
              <td><input :name="'agrcelialgia' + index"  type="radio" value="0" v-model="item.s_celialgia" id="agrcelialgia1" /><label for="agrcelialgia1"></label></td>
              <td><input :name="'agrcelialgia' + index"  type="radio" value="1" v-model="item.s_celialgia" id="agrcelialgia2" /><label for="agrcelialgia2"></label></td>
              <td><input :name="'agrcelialgia' + index"  type="radio" value="2" v-model="item.s_celialgia" id="agrcelialgia3" /><label for="agrcelialgia3"></label></td>
              <td><input :name="'agrcelialgia' + index" type="radio" value="3" v-model="item.s_celialgia" id="agrcelialgia4" /><label for="agrcelialgia4"></label></td>
              <td>CD3</td>
              <td>Cell/μL</td>
              <td>
                正常 <input :name="'agrcd3' + index"   type="radio" value="正常" v-model="item.laboratory_examination_cd3" id="agrCD31"/> <label for="agrCD31"></label>
                异常 <input :name="'agrcd3' + index" type="radio" value="异常" v-model="item.laboratory_examination_cd3" id="agrCD32"/> <label for="agrCD32"></label>
              </td>
            </tr>
            <tr>
              <td>腹胀</td>
              <td><input :name="'agrventosity' + index"  type="radio" value="0" v-model="item.s_ventosity" id="agrventosity1" /><label for="agrventosity1"></label></td>
              <td><input :name="'agrventosity' + index" type="radio" value="1" v-model="item.s_ventosity" id="agrventosity2" /><label for="agrventosity2"></label></td>
              <td><input :name="'agrventosity' + index" type="radio" value="2" v-model="item.s_ventosity" id="agrventosity3" /><label for="agrventosity3"></label></td>
              <td><input :name="'agrventosity' + index" type="radio" value="3" v-model="item.s_ventosity" id="agrventosity4" /><label for="agrventosity4"></label></td>
              <td rowspan="4" style="text-align: center;align-content: start">EKG</td>
              <td rowspan="4"></td>
              <td rowspan="4" style="text-align: center;align-content: start">
                正常 <input :name="'agrekg' + index"  type="radio" value="正常" v-model="item.laboratory_examination_ekg" id="agrEKG1"/> <label for="agrEKG1"></label>
                异常 <input :name="'agrekg' + index" type="radio" value="异常" v-model="item.laboratory_examination_ekg" id="agrEKG2"/> <label for="agrEKG2"></label>
              </td>
            </tr>
            <tr>
              <td>肌肉痛</td>
              <td><input :name="'agrmyalgia' + index"  type="radio" value="0" v-model="item.s_myalgia" id="agrmyalgia1" /><label for="agrmyalgia1"></label></td>
              <td><input :name="'agrmyalgia' + index" type="radio" value="1" v-model="item.s_myalgia" id="agrmyalgia2" /><label for="agrmyalgia2"></label></td>
              <td><input :name="'agrmyalgia' + index" type="radio" value="2" v-model="item.s_myalgia" id="agrmyalgia3" /><label for="agrmyalgia3"></label></td>
              <td><input :name="'agrmyalgia' + index" type="radio" value="3" v-model="item.s_myalgia" id="agrmyalgia4" /><label for="agrmyalgia4"></label></td>
            </tr>
            <tr>
              <td>关节痛</td>
              <td><input :name="'agrarthralgia' + index" type="radio" value="0" v-model="item.s_arthralgia" id="agrarthralgia1" /><label for="agrarthralgia1"></label></td>
              <td><input :name="'agrarthralgia' + index" type="radio" value="1" v-model="item.s_arthralgia" id="agrarthralgia2" /><label for="agrarthralgia2"></label></td>
              <td><input :name="'agrarthralgia' + index" type="radio" value="2" v-model="item.s_arthralgia" id="agrarthralgia3" /><label for="agrarthralgia3"></label></td>
              <td><input :name="'agrarthralgia' + index" type="radio" value="3" v-model="item.s_arthralgia" id="agrarthralgia4" /><label for="agrarthralgia4"></label></td>
            </tr>
            <tr>
              <td>腰痛</td>
              <td><input :name="'agrlumbago' + index"  type="radio" value="0" v-model="item.s_lumbago" id="agrlumbago1" /><label for="agrlumbago1"></label></td>
              <td><input :name="'agrlumbago' + index" type="radio" value="1" v-model="item.s_lumbago" id="agrlumbago2" /><label for="agrlumbago2"></label></td>
              <td><input :name="'agrlumbago' + index" type="radio" value="2" v-model="item.s_lumbago" id="agrlumbago3" /><label for="agrlumbago3"></label></td>
              <td><input :name="'agrlumbago' + index" type="radio" value="3" v-model="item.s_lumbago" id="agrlumbago4" /><label for="agrlumbago4"></label></td>
            </tr>
            <tr>
              <td>皮肤瘙痒</td>
              <td><input :name="'agrpruritus' + index"  type="radio" value="0" v-model="item.s_pruritus" id="agrpruritus1" /><label for="agrpruritus1"></label></td>
              <td><input :name="'agrpruritus' + index" type="radio" value="1" v-model="item.s_pruritus" id="agrpruritus2" /><label for="agrpruritus2"></label></td>
              <td><input :name="'agrpruritus' + index" type="radio" value="2" v-model="item.s_pruritus" id="agrpruritus3" /><label for="agrpruritus3"></label></td>
              <td><input :name="'agrpruritus' + index" type="radio" value="3" v-model="item.s_pruritus" id="agrpruritus4" /><label for="agrpruritus4"></label></td>
              <td rowspan="2" style="text-align: center;align-content: start">X线</td>
              <td rowspan="2"></td>
              <td rowspan="2" style="text-align: center;align-content: start">
                正常 <input :name="'agrexamination_x' + index"  type="radio" value="正常" v-model="item.laboratory_examination_x" id="agrexamination_x1"/> <label for="agrexamination_x1"></label>
                异常 <input :name="'agrexamination_x' + index" type="radio" value="异常" v-model="item.laboratory_examination_x" id="agrexamination_x2"/> <label for="agrexamination_x2"></label>
              </td>
            </tr>
            <tr>
              <td>月经失常</td>
              <td><input :name="'agrmenoxenia' + index"  type="radio" value="0" v-model="item.s_menoxenia" id="agrmenoxenia1" /><label for="agrmenoxenia1"></label></td>
              <td><input :name="'agrmenoxenia' + index" type="radio" value="1" v-model="item.s_menoxenia" id="agrmenoxenia2" /><label for="agrmenoxenia2"></label></td>
              <td><input :name="'agrmenoxenia' + index" type="radio" value="2" v-model="item.s_menoxenia" id="agrmenoxenia3" /><label for="agrmenoxenia3"></label></td>
              <td><input :name="'agrmenoxenia' + index" type="radio" value="3" v-model="item.s_menoxenia" id="agrmenoxenia4" /><label for="agrmenoxenia4"></label></td>
            </tr>
            <tr>
              <th>主要体征积分</th>
              <th>0分</th>
              <th>3分</th>
              <th>6分</th>
              <th>9分</th>
              <td>其他检查</td>
              <td></td>
              <td>
                正常 <input :name="'agrexamination_other' + index"  type="radio" value="正常" v-model=" item.laboratory_examination_other" id="agrother1"/> <label for="agrother1"></label>
                异常<input  :name="'agrexamination_other' + index" type="radio" value="异常" v-model=" item.laboratory_examination_other" id="agrother2"/> <label for="agrother2"></label>
              </td>
            </tr>
            <tr>
              <td>皮疹</td>
              <td><input :name="'agrrash' + index"  type="radio" value="0" v-model="item.major_sign_rash" id="agrrash1" /><label for="agrrash1"></label></td>
              <td><input :name="'agrrash' + index" type="radio" value="3" v-model="item.major_sign_rash" id="agrrash2" /><label for="agrrash2"></label></td>
              <td><input :name="'agrrash' + index" type="radio" value="6" v-model="item.major_sign_rash" id="agrrash3" /><label for="agrrash3"></label></td>
              <td><input :name="'agrrash' + index" type="radio" value="9" v-model="item.major_sign_rash" id="agrrash4" /><label for="agrrash4"></label></td>
              <td ></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>黏膜溃疡</td>
              <td><input :name="'agrulcer' + index"  type="radio" value="0" v-model="item.major_sign_mucosal_ulcer" id="agrulcer1" /><label for="agrulcer1"></label></td>
              <td><input :name="'agrulcer' + index" type="radio" value="3" v-model="item.major_sign_mucosal_ulcer" id="agrulcer2" /><label for="agrulcer2"></label></td>
              <td><input :name="'agrulcer' + index" type="radio" value="6" v-model="item.major_sign_mucosal_ulcer" id="agrulcer3" /><label for="agrulcer3"></label></td>
              <td><input :name="'agrulcer' + index" type="radio" value="9" v-model="item.major_sign_mucosal_ulcer" id="agrulcer4" /><label for="agrulcer4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>口糜</td>
              <td><input :name="'agrstomatitis' + index" type="radio" value="0" v-model="item.major_sign_stomatitis" id="agrstomatitis1" /><label for="agrstomatitis1"></label></td>
              <td><input :name="'agrstomatitis' + index" type="radio" value="3" v-model="item.major_sign_stomatitis" id="agrstomatitis2" /><label for="agrstomatitis2"></label></td>
              <td><input :name="'agrstomatitis' + index" type="radio" value="6" v-model="item.major_sign_stomatitis" id="agrstomatitis3" /><label for="agrstomatitis3"></label></td>
              <td><input :name="'agrstomatitis' + index" type="radio" value="9" v-model="item.major_sign_stomatitis" id="agrstomatitis4" /><label for="agrstomatitis4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>疱疹</td>
              <td><input  :name="'agrherpes' + index" type="radio" value="0" v-model="item.major_sign_herpes" id="agrherpes1" /><label for="agrherpes1"></label></td>
              <td><input :name="'agrherpes' + index" type="radio" value="3" v-model="item.major_sign_herpes" id="agrherpes2" /><label for="agrherpes2"></label></td>
              <td><input :name="'agrherpes' + index" type="radio" value="6" v-model="item.major_sign_herpes" id="agrherpes3" /><label for="agrherpes3"></label></td>
              <td><input :name="'agrherpes' + index" type="radio" value="9" v-model="item.major_sign_herpes" id="agrherpes4" /><label for="agrherpes4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>卡西波肉瘤</td>
              <td><input :name="'agrkaposi' + index" type="radio" value="0" v-model="item.major_sign_kaposi_sarcoma" id="agrsarcoma1" /><label for="agrsarcoma1"></label></td>
              <td><input :name="'agrkaposi' + index" type="radio" value="3" v-model="item.major_sign_kaposi_sarcoma" id="agrsarcoma2" /><label for="agrsarcoma2"></label></td>
              <td><input :name="'agrkaposi' + index" type="radio" value="6" v-model="item.major_sign_kaposi_sarcoma" id="agrsarcoma3" /><label for="agrsarcoma3"></label></td>
              <td><input :name="'agrkaposi' + index" type="radio" value="9" v-model="item.major_sign_kaposi_sarcoma" id="agrsarcoma4" /><label for="agrsarcoma4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td>淋巴结肿大</td>
              <td><input :name="'agrlympha' + index" type="radio" value="0" v-model="item.major_sign_lymphadenopathy" id="agrlymphadenopathy1" /><label for="agrlymphadenopathy1"></label></td>
              <td><input :name="'agrlympha' + index" type="radio" value="3" v-model="item.major_sign_lymphadenopathy" id="agrlymphadenopathy2" /><label for="agrlymphadenopathy2"></label></td>
              <td><input :name="'agrlympha' + index" type="radio" value="6" v-model="item.major_sign_lymphadenopathy" id="agrlymphadenopathy3" /><label for="agrlymphadenopathy3"></label></td>
              <td><input :name="'agrlympha' + index" type="radio" value="9" v-model="item.major_sign_lymphadenopathy" id="agrlymphadenopathy4" /><label for="agrlymphadenopathy4"></label></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr>
              <th>总积分</th>
              <td colspan="4">
                <input v-model="item.total_score" style="float: left;width: 30px;  ;margin-left: 15px;">
              </td>
              <td></td>
              <td colspan="2"></td>
            </tr>
            <tr style="height: 40px;">
              <th>本月主诉</th>
              <td colspan="7" >
                <input v-model="item.chief_suit_of_the_month" style="float: left;height: 20px;  ;width: 90%">
              </td>
            </tr>
            <tr style="border: none;">
              <td colspan="8" style="padding: 0; border: none;">
                <div style="display: flex; align-items: center;margin-top: 10px;margin-bottom: 10px">
                  <span style="margin-left: 10px;width: 150px;">本月感冒次数：</span>
                  <input style="display: inline-block;width: 50px;  ;" v-model="item.m_number_of_colds">
                  <span style="margin-left: 10px">次</span>
                  <span style="display: inline-block;margin-left: 450px;" >卡洛夫斯基积分：</span>
                  <input style="display: inline-block;width: 50px;  ;" v-model="item.karolski_integral">
                </div>
              </td>
            </tr>
            <tr>
              <td colspan="2">
                <div style="margin-bottom: 20px">
                  <span style="float: left">舌象:</span><span><input v-model="item.tongue_image"></span>
                </div>
                <div>
                  <span style="float: left">脉象:</span><span><input v-model="item.pulse_pattern"></span>
                </div>
              </td>
              <td colspan="6">
                <div>
                  <div class="ceil_100_30_1" style="border-top: 1px solid #aab5b4; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom-style: none">
                    中医辨证分型:
                  </div>

                  <div class="ceil_100_240_1" style="border-top-style: none; border-left: 1px solid #aab5b4; border-right: 1px solid #aab5b4; border-bottom: 1px solid #aab5b4; display: flex">
                    <div style=" height: 100%;">
                      <div style="display: flex">
                        <label for="TCM_sdac_option11">热毒内蕴证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index"  id="TCM_sdac_option11" value="热毒内蕴证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option11"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option21">肝郁气滞证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option21" value="肝郁气滞证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option21"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option31">肺脾两虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option31" value="肺脾两虚证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option31"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option41">气虚血瘀证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option41" value="气虚血瘀证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option41"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option51">阴虚内热证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option51" value="阴虚内热证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option51"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option61">气阴两虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option61" value="气阴两虚证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option61"></label>
                      </div>

                      <div style="display: flex">
                        <label for="TCM_sdac_option71">脾肾阳虚证</label>
                        <div style="width: 5px"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option71" value="脾肾阳虚证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option71"></label>
                      </div>

                      <div style="display: flex;">
                        <label for="TCM_sdac_option91">寒热错杂证</label>
                        <div style="width:5px;"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option91" value="寒热错杂证" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option91"></label>
                      </div>

                      <div style="width: 100%; box-sizing: border-box; display: flex;">
                        <label for="TCM_sdac_option81">其他型</label>
                        <div style="width:10px;"></div>
                        <input type="radio" :name="'TCM_sdac1' + index" id="TCM_sdac_option81" value="其他型" v-model="item.tcm_sdac" >
                        <label for="TCM_sdac_option81"></label>
                        <div style="width: 10px"></div>
                      </div>
                    </div>
                  </div>

                </div>
              </td>

            </tr>
            <tr>
              <td colspan="6" style="text-align: left;"> <!-- 药物部分紧靠左边 -->
                <span>药物：</span>
                <input type="text" v-model="item.medicine" style="width: 90%">
              </td>
              <td rowspan="2" >
                日期
              </td>
              <td rowspan="2" >
                <input  id="dateInput" v-model="item.jf_date">
              </td>
            </tr>
            <tr>
              <td colspan="6" style="text-align: left">医师签名<input style="display: inline-block;margin-left: 10px" v-model="item.physician_signature"></td>
            </tr>

            </tbody>
          </table>

        </div>
        <!--      pro-->
        <div style="page-break-after: always">
          <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
            <h2>HIV/AIDS患者的PRO量表</h2>
          </div>
          <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
            <span style="font-weight: bold">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;填写说明:</span>
            &nbsp;&nbsp;填写量表时，请您不要有任何顾虑，
            从您自身真实感受的角度独立回答所有问题。一般信息中各项内容都必须填写，不能填或错填。如果某个问题您不能肯定选择哪个答案，
            就选择最接近您自己真实感觉的那个答案。如果您确定某个答案，请在该答案相对应的“□”内划“✔”。谢谢您的参与!
          </div>
          <div>
            <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;例如:</span>
          </div>
          <div class="title_pro">
            <span style="background-color: #928d8a">您感到疲乏无力吗？</span>
            <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex1"  value="完全没有"> <label for="ex1" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex2" value="很少有"> <label for="ex2" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex3" value="有"> <label for="ex3" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex5" value="多数有"> <label for="ex5" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex4" value="几乎总有"> <label for="ex4" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <h1 style="margin-left: 30px;display: inline-block">躯体情况（请您更具自己的情况填写4周来的感受）</h1>
          <div class="title_pro">
            <span class="title_pro_l">1.您感到疲乏无力吗？</span>
            <input type="radio" :name="'agrpro_1' + index" v-model="item.pro_1" id="1pro_1" value="完全没有"> <label for="1pro_1" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_1' + index" v-model="item.pro_1" id="2pro_1" value="很少有"> <label for="2pro_1" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_1' + index" v-model="item.pro_1" id="3pro_1" value="有"> <label for="3pro_1" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_1' + index" v-model="item.pro_1" id="4pro_1" value="多数有"> <label for="4pro_1" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_1' + index" v-model="item.pro_1" id="5pro_1" value="几乎总有"> <label for="5pro_1" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">2.您乏力严重程度如何？</span>
            <input type="radio" :name="'agrpro_2' + index" v-model="item.pro_2" id="1pro_2" value="根本不重"> <label for="1pro_2" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_2' + index" v-model="item.pro_2" id="2pro_2" value="不重"> <label for="2pro_2" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_2' + index" v-model="item.pro_2" id="3pro_2" value="一般"> <label for="3pro_2" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_2' + index" v-model="item.pro_2" id="4pro_2" value="比较重"> <label for="4pro_2" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_2' + index" v-model="item.pro_2" id="5pro_2" value="极严重"> <label for="5pro_2" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">3.您有气短吗？</span>
            <input type="radio" :name="'agrpro_3' + index" v-model="item.pro_3" id="1pro_3" value="完全没有"> <label for="1pro_3" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_3' + index" v-model="item.pro_3" id="2pro_3" value="很少有"> <label for="2pro_3" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_3' + index" v-model="item.pro_3" id="3pro_3" value="一般"> <label for="3pro_3" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_3' + index" v-model="item.pro_3" id="4pro_3" value="多数有"> <label for="4pro_3" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_3' + index" v-model="item.pro_3" id="5pro_3" value="几乎总有"> <label for="5pro_3" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">4.您的气短严重吗？</span>
            <input type="radio" :name="'agrpro_4' + index" v-model="item.pro_4" id="1pro_4" value="根本不重"> <label for="1pro_4" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_4' + index" v-model="item.pro_4" id="2pro_4" value="不重"> <label for="2pro_4" class="title_pro_r"></label><span class="title_pro_rr">不重</span>
            <input type="radio" :name="'agrpro_4' + index" v-model="item.pro_4" id="3pro_4" value="一般"> <label for="3pro_4" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_4' + index" v-model="item.pro_4" id="4pro_4" value="比较重"> <label for="4pro_4" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_4' + index" v-model="item.pro_4" id="5pro_4" value="极严重"> <label for="5pro_4" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">5.您感觉比一般人容易出汗吗？</span>
            <input type="radio" :name="'agrpro_5' + index" v-model="item.pro_5" id="1pro_5" value="完全没有"> <label for="1pro_5" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_5' + index" v-model="item.pro_5" id="2pro_5" value="很少有"> <label for="2pro_5" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_5' + index" v-model="item.pro_5" id="3pro_5" value="有"> <label for="3pro_5" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_5' + index" v-model="item.pro_5" id="4pro_5" value="多数有"> <label for="4pro_5" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_5' + index" v-model="item.pro_5" id="5pro_5" value="几乎总有"> <label for="5pro_5" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">6.您有疼痛吗?(泛指头痛、关节痛、腰背痛、四肢痛等，有一项即可)？</span>
            <input type="radio" :name="'agrpro_6' + index" v-model="item.pro_6" id="1pro_6" value="完全没有"> <label for="1pro_6" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_6' + index" v-model="item.pro_6" id="2pro_6" value="很少有"> <label for="2pro_6" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_6' + index" v-model="item.pro_6" id="3pro_6" value="有"> <label for="3pro_6" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_6' + index" v-model="item.pro_6" id="4pro_6" value="多数有"> <label for="4pro_6" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_6' + index" v-model="item.pro_6" id="5pro_6" value="几乎总有"> <label for="5pro_6" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">7.您感到发热吗？(包括体温超过正常、或体温正常但自觉身体发热)</span>
            <input type="radio" :name="'agrpro_7' + index" v-model="item.pro_7" id="1pro_7" value="完全没有"> <label for="1pro_7" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_7' + index" v-model="item.pro_7" id="2pro_7" value="很少有"> <label for="2pro_7" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_7' + index" v-model="item.pro_7" id="3pro_7" value="有"> <label for="3pro_7" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_7' + index" v-model="item.pro_7" id="4pro_7" value="多数有"> <label for="4pro_7" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_7' + index" v-model="item.pro_7" id="5pro_7" value="几乎总有"> <label for="5pro_7" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">8.您有过感冒吗？</span>
            <input type="radio" :name="'agrpro_8' + index" v-model="item.pro_8" id="1pro_8" value="完全没有"> <label for="1pro_8" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_8' + index" v-model="item.pro_8" id="2pro_8" value="很少有"> <label for="2pro_8" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_8' + index" v-model="item.pro_8" id="3pro_8" value="有"> <label for="3pro_8" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_8' + index" v-model="item.pro_8" id="4pro_8" value="多数有"> <label for="4pro_8" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_8' + index" v-model="item.pro_8" id="5pro_8" value="几乎总有"> <label for="5pro_8" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">9.您感冒程度重不重？</span>
            <input type="radio" :name="'agrpro_9' + index" v-model="item.pro_9" id="1pro_9" value="根本不重"> <label for="1pro_9" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_9' + index" v-model="item.pro_9" id="2pro_9" value="不重"> <label for="2pro_9" class="title_pro_r"></label><span class="title_pro_rr">不重</span>
            <input type="radio" :name="'agrpro_9' + index" v-model="item.pro_9" id="3pro_9" value="一般"> <label for="3pro_9" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_9' + index" v-model="item.pro_9" id="4pro_9" value="比较重"> <label for="4pro_9" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_9' + index" v-model="item.pro_9" id="5pro_9" value="极严重"> <label for="5pro_9" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">10.您有皮肤瘙痒吗？</span>
            <input type="radio" :name="'agrpro_10' + index" v-model="item.pro_10" id="1pro_10" value="完全没有"> <label for="1pro_10" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_10' + index" v-model="item.pro_10" id="2pro_10" value="很少有"> <label for="2pro_10" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_10' + index" v-model="item.pro_10" id="3pro_10" value="有"> <label for="3pro_10" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_10' + index" v-model="item.pro_10" id="4pro_10" value="多数有"> <label for="4pro_10" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_10' + index" v-model="item.pro_10" id="5pro_10" value="几乎总有"> <label for="5pro_10" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">11.您有皮疹吗？</span>
            <input type="radio" :name="'agrpro_11' + index" v-model="item.pro_11" id="1pro_11" value="完全没有"> <label for="1pro_11" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_11' + index" v-model="item.pro_11" id="2pro_11" value="很少有"> <label for="2pro_11" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_11' + index" v-model="item.pro_11" id="3pro_11" value="有"> <label for="3pro_11" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_11' + index" v-model="item.pro_11" id="4pro_11" value="多数有"> <label for="4pro_11" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_11' + index" v-model="item.pro_11" id="5pro_11" value="几乎总有"> <label for="5pro_11" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">12.您长口疮吗？</span>
            <input type="radio" :name="'agrpro_12' + index" v-model="item.pro_12" id="1pro_12" value="完全没有"> <label for="1pro_12" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_12' + index" v-model="item.pro_12" id="2pro_12" value="很少有"> <label for="2pro_12" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_12' + index" v-model="item.pro_12" id="3pro_12" value="有"> <label for="3pro_12" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_12' + index" v-model="item.pro_12" id="4pro_12" value="多数有"> <label for="4pro_12" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_12' + index" v-model="item.pro_12" id="5pro_12" value="几乎总有"> <label for="5pro_12" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">13.您口疮严重程度如何？</span>
            <input type="radio" :name="'agrpro_13' + index" v-model="item.pro_13" id="1pro_13" value="根本不重"> <label for="1pro_13" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_13' + index" v-model="item.pro_13" id="2pro_13" value="不重"> <label for="2pro_13" class="title_pro_r"></label><span class="title_pro_rr">不重</span>
            <input type="radio" :name="'agrpro_13' + index" v-model="item.pro_13" id="3pro_13" value="一般"> <label for="3pro_13" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_13' + index" v-model="item.pro_13" id="4pro_13" value="比较重"> <label for="4pro_13" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_13' + index" v-model="item.pro_13" id="5pro_13" value="极严重"> <label for="5pro_13" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">14.您有咳嗽吗？</span>
            <input type="radio" :name="'agrpro_14' + index" v-model="item.pro_14" id="1pro_14" value="完全没有"> <label for="1pro_14" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_14' + index" v-model="item.pro_14" id="2pro_14" value="很少有"> <label for="2pro_14" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_14' + index" v-model="item.pro_14" id="3pro_14" value="有"> <label for="3pro_14" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_14' + index" v-model="item.pro_14" id="4pro_14" value="多数有"> <label for="4pro_14" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_14' + index" v-model="item.pro_14" id="5pro_14" value="几乎总有"> <label for="5pro_14" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">15.您有咯痰吗？</span>
            <input type="radio" :name="'agrpro_15' + index" v-model="item.pro_15" id="1pro_15" value="完全没有"> <label for="1pro_15" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_15' + index" v-model="item.pro_15" id="2pro_15" value="很少有"> <label for="2pro_15" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_15' + index" v-model="item.pro_15" id="3pro_15" value="有"> <label for="3pro_15" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_15' + index" v-model="item.pro_15" id="4pro_15" value="多数有"> <label for="4pro_15" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_15' + index" v-model="item.pro_15" id="5pro_15" value="几乎总有"> <label for="5pro_15" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">16.您有气喘吗？</span>
            <input type="radio" :name="'agrpro_16' + index" v-model="item.pro_16" id="1pro_16" value="完全没有"> <label for="1pro_16" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_16' + index" v-model="item.pro_16" id="2pro_16" value="很少有"> <label for="2pro_16" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_16' + index" v-model="item.pro_16" id="3pro_16" value="有"> <label for="3pro_16" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_16' + index" v-model="item.pro_16" id="4pro_16" value="多数有"> <label for="4pro_16" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_16' + index" v-model="item.pro_16" id="5pro_16" value="几乎总有"> <label for="5pro_16" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">17.您感到头晕吗？</span>
            <input type="radio" :name="'agrpro_17' + index" v-model="item.pro_17" id="1pro_17" value="完全没有"> <label for="1pro_17" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_17' + index" v-model="item.pro_17" id="2pro_17" value="很少有"> <label for="2pro_17" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_17' + index" v-model="item.pro_17" id="3pro_17" value="有"> <label for="3pro_17" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_17' + index" v-model="item.pro_17" id="4pro_17" value="多数有"> <label for="4pro_17" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_17' + index" v-model="item.pro_17" id="5pro_17" value="几乎总有"> <label for="5pro_17" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">18.您感到心慌吗？</span>
            <input type="radio" :name="'agrpro_18' + index" v-model="item.pro_18" id="1pro_18" value="完全没有"> <label for="1pro_18" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_18' + index" v-model="item.pro_18" id="2pro_18" value="很少有"> <label for="2pro_18" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_18' + index" v-model="item.pro_18" id="3pro_18" value="有"> <label for="3pro_18" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_18' + index" v-model="item.pro_18" id="4pro_18" value="多数有"> <label for="4pro_18" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_18' + index" v-model="item.pro_18" id="5pro_18" value="几乎总有"> <label for="5pro_18" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">19.您咽东西时感到疼痛吗？</span>
            <input type="radio" :name="'agrpro_19' + index" v-model="item.pro_19" id="1pro_19" value="完全没有"> <label for="1pro_19" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_19' + index" v-model="item.pro_19" id="2pro_19" value="很少有"> <label for="2pro_19" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_19' + index" v-model="item.pro_19" id="3pro_19" value="有"> <label for="3pro_19" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_19' + index" v-model="item.pro_19" id="4pro_19" value="多数有"> <label for="4pro_19" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_19' + index" v-model="item.pro_19" id="5pro_19" value="几乎总有"> <label for="5pro_19" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">20.您肚子疼吗？</span>
            <input type="radio" :name="'agrpro_20' + index" v-model="item.pro_20" id="1pro_20" value="完全没有"> <label for="1pro_20" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_20' + index" v-model="item.pro_20" id="2pro_20" value="很少有"> <label for="2pro_20" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_20' + index" v-model="item.pro_20" id="3pro_20" value="有"> <label for="3pro_20" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_20' + index" v-model="item.pro_20" id="4pro_20" value="多数有"> <label for="4pro_20" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_20' + index" v-model="item.pro_20" id="5pro_20" value="几乎总有"> <label for="5pro_20" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">21.您肚子胀吗？</span>
            <input type="radio" :name="'agrpro_21' + index" v-model="item.pro_21" id="1pro_18" value="完全没有"> <label for="1pro_21" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_21' + index" v-model="item.pro_21" id="2pro_18" value="很少有"> <label for="2pro_21" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_21' + index" v-model="item.pro_21" id="3pro_18" value="有"> <label for="3pro_21" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_21' + index" v-model="item.pro_21" id="4pro_18" value="多数有"> <label for="4pro_21" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_21' + index" v-model="item.pro_21" id="5pro_18" value="几乎总有"> <label for="5pro_21" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">22.您肚子胀严重程度如何？</span>
            <input type="radio" :name="'agrpro_22' + index" v-model="item.pro_22" id="1pro_22" value="根本不重"> <label for="1pro_22" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_22' + index" v-model="item.pro_22" id="2pro_22" value="不重"> <label for="2pro_22" class="title_pro_r"></label><span class="title_pro_rr">不重</span>
            <input type="radio" :name="'agrpro_22' + index" v-model="item.pro_22" id="3pro_22" value="一般"> <label for="3pro_22" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_22' + index" v-model="item.pro_22" id="4pro_22" value="比较重"> <label for="4pro_22" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_22' + index" v-model="item.pro_22" id="5pro_22" value="极严重"> <label for="5pro_22" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">23.您有腹泻吗？</span>
            <input type="radio" :name="'agrpro_23' + index" v-model="item.pro_23" id="1pro_23" value="完全没有"> <label for="1pro_23" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_23' + index" v-model="item.pro_23" id="2pro_23" value="很少有"> <label for="2pro_23" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_23' + index" v-model="item.pro_23" id="3pro_23" value="有"> <label for="3pro_23" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_23' + index" v-model="item.pro_23" id="4pro_23" value="多数有"> <label for="4pro_23" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_23' + index" v-model="item.pro_23" id="5pro_23" value="几乎总有"> <label for="5pro_23" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">24.您腹泻严重程度如何？</span>
            <input type="radio" :name="'agrpro_24' + index" v-model="item.pro_24" id="1pro_24" value="根本不重"> <label for="1pro_24" class="title_pro_r"></label><span class="title_pro_rr">根本不重</span>
            <input type="radio" :name="'agrpro_24' + index" v-model="item.pro_24" id="2pro_24" value="不重"> <label for="2pro_24" class="title_pro_r"></label><span class="title_pro_rr">不重</span>
            <input type="radio" :name="'agrpro_24' + index" v-model="item.pro_24" id="3pro_24" value="一般"> <label for="3pro_24" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_24' + index" v-model="item.pro_24" id="4pro_24" value="比较重"> <label for="4pro_24" class="title_pro_r"></label><span class="title_pro_rr">比较重</span>
            <input type="radio" :name="'agrpro_24' + index" v-model="item.pro_24" id="5pro_24" value="极严重"> <label for="5pro_24" class="title_pro_r"></label><span class="title_pro_rr">极严重</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">25.您大便干燥吗？</span>
            <input type="radio" :name="'agrpro_25_' + index" v-model="item.pro_25" id="1pro_25" value="完全没有">
            <label for="1pro_25" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_25_' + index" v-model="item.pro_25" id="2pro_25" value="很少有">
            <label for="2pro_25" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_25_' + index" v-model="item.pro_25" id="3pro_25" value="有">
            <label for="3pro_25" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_25_' + index" v-model="item.pro_25" id="4pro_25" value="多数有">
            <label for="4pro_25" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_25_' + index" v-model="item.pro_25" id="5pro_25" value="几乎总有">
            <label for="5pro_25" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">26.您有恶心吗？</span>
            <input type="radio" :name="'agrpro_26' + index" v-model="item.pro_26" id="1pro_26" value="完全没有"> <label for="1pro_26" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_26' + index" v-model="item.pro_26" id="2pro_26" value="很少有"> <label for="2pro_26" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_26' + index" v-model="item.pro_26" id="3pro_26" value="有"> <label for="3pro_26" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_26' + index" v-model="item.pro_26" id="4pro_26" value="多数有"> <label for="4pro_26" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_26' + index" v-model="item.pro_26" id="5pro_26" value="几乎总有"> <label for="5pro_26" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">27.您有呕吐吗？</span>
            <input type="radio" :name="'agrpro_27' + index" v-model="item.pro_27" id="1pro_23" value="完全没有"> <label for="1pro_27" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_27' + index" v-model="item.pro_27" id="2pro_23" value="很少有"> <label for="2pro_27" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_27' + index" v-model="item.pro_27" id="3pro_23" value="有"> <label for="3pro_27" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_27' + index" v-model="item.pro_27" id="4pro_23" value="多数有"> <label for="4pro_27" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_27' + index" v-model="item.pro_27" id="5pro_23" value="几乎总有"> <label for="5pro_27" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">28.您感到腿脚麻木吗？</span>
            <input type="radio" :name="'agrpro_28' + index" v-model="item.pro_28" id="1pro_28" value="完全没有"> <label for="1pro_28" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_28' + index" v-model="item.pro_28" id="2pro_28" value="很少有"> <label for="2pro_28" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_28' + index" v-model="item.pro_28" id="3pro_28" value="有"> <label for="3pro_28" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_28' + index" v-model="item.pro_28" id="4pro_28" value="多数有"> <label for="4pro_28" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_28' + index" v-model="item.pro_28" id="5pro_28" value="几乎总有"> <label for="5pro_28" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <h1 style="margin-left: 30px">生活状况（请您根据自己的情况填写4周来的感受）</h1>
          <div class="title_pro">
            <span class="title_pro_l">29.您心情愉快吗？</span>
            <input type="radio" :name="'agrpro_29' + index" v-model="item.pro_29" id="1pro_29" value="非常愉快"> <label for="1pro_29" class="title_pro_r"></label><span class="title_pro_rr">非常愉快</span>
            <input type="radio" :name="'agrpro_29' + index" v-model="item.pro_29" id="2pro_29" value="愉快"> <label for="2pro_29" class="title_pro_r"></label><span class="title_pro_rr">愉快</span>
            <input type="radio" :name="'agrpro_29' + index" v-model="item.pro_29" id="3pro_29" value="一般"> <label for="3pro_29" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_29' + index" v-model="item.pro_29" id="4pro_29" value="不愉快"> <label for="4pro_29" class="title_pro_r"></label><span class="title_pro_rr">不愉快</span>
            <input type="radio" :name="'agrpro_29' + index" v-model="item.pro_29" id="5pro_29" value="极不愉快"> <label for="5pro_29" class="title_pro_r"></label><span class="title_pro_rr">极不愉快</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">30.您容易发火吗？</span>
            <input type="radio" :name="'agrpro_30' + index" v-model="item.pro_30" id="1pro_30" value="完全没有"> <label for="1pro_30" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_30' + index" v-model="item.pro_30" id="2pro_30" value="很少有"> <label for="2pro_30" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_30' + index" v-model="item.pro_30" id="3pro_30" value="有"> <label for="3pro_30" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_30' + index" v-model="item.pro_30" id="4pro_30" value="多数有"> <label for="4pro_30" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_30' + index" v-model="item.pro_30" id="5pro_30" value="几乎总有"> <label for="5pro_30" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">31.您感到忧虑吗？</span>
            <input type="radio" :name="'agrpro_31' + index" v-model="item.pro_31" id="1pro_31" value="完全没有"> <label for="1pro_31" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_31' + index" v-model="item.pro_31" id="2pro_31" value="很少有"> <label for="2pro_31" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_31' + index" v-model="item.pro_31" id="3pro_31" value="有"> <label for="3pro_31" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_31' + index" v-model="item.pro_31" id="4pro_31" value="多数有"> <label for="4pro_31" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_31' + index" v-model="item.pro_31" id="5pro_31" value="几乎总有"> <label for="5pro_31" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">32.您在乎别人说您是艾滋病患者吗？</span>
            <input type="radio" :name="'agrpro_32' + index" v-model="item.pro_32" id="1pro_32" value="根本不在乎"> <label for="1pro_32" class="title_pro_r"></label><span class="title_pro_rr">根本不在乎</span>
            <input type="radio" :name="'agrpro_32' + index" v-model="item.pro_32" id="2pro_32" value="有点在乎"> <label for="2pro_32" class="title_pro_r"></label><span class="title_pro_rr">有点在乎</span>
            <input type="radio" :name="'agrpro_32' + index" v-model="item.pro_32" id="3pro_32" value="一般"> <label for="3pro_32" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_32' + index" v-model="item.pro_32" id="4pro_32" value="比较在乎"> <label for="4pro_32" class="title_pro_r"></label><span class="title_pro_rr">比较在乎</span>
            <input type="radio" :name="'agrpro_32' + index" v-model="item.pro_32" id="5pro_32" value="极在乎"> <label for="5pro_32" class="title_pro_r"></label><span class="title_pro_rr">极在乎</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">33.您有睡不着的情形吗？</span>
            <input type="radio" :name="'agrpro_33' + index" v-model="item.pro_33" id="1pro_33" value="完全没有"> <label for="1pro_33" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_33' + index" v-model="item.pro_33" id="2pro_33" value="很少有"> <label for="2pro_33" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_33' + index" v-model="item.pro_33" id="3pro_33" value="有"> <label for="3pro_33" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_33' + index" v-model="item.pro_33" id="4pro_33" value="多数有"> <label for="4pro_33" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_33' + index" v-model="item.pro_33" id="5pro_33" value="几乎总有"> <label for="5pro_33" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">34.您好忘事吗？？</span>
            <input type="radio" :name="'agrpro_34' + index" v-model="item.pro_34" id="1pro_34" value="完全没有"> <label for="1pro_34" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_34' + index" v-model="item.pro_34" id="2pro_34" value="很少有"> <label for="2pro_34" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_34' + index" v-model="item.pro_34" id="3pro_34" value="有"> <label for="3pro_34" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_34' + index" v-model="item.pro_34" id="4pro_34" value="多数有"> <label for="4pro_34" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_34' + index" v-model="item.pro_34" id="5pro_34" value="几乎总有"> <label for="5pro_34" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">35.您吃东西有胃口吗？</span>
            <input type="radio" :name="'agrpro_35' + index" v-model="item.pro_35" id="1pro_35" value="完全没有"> <label for="1pro_35" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
            <input type="radio" :name="'agrpro_35' + index" v-model="item.pro_35" id="2pro_35" value="很少有"> <label for="2pro_35" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
            <input type="radio" :name="'agrpro_35' + index" v-model="item.pro_35" id="3pro_35" value="有"> <label for="3pro_35" class="title_pro_r"></label><span class="title_pro_rr">有</span>
            <input type="radio" :name="'agrpro_35' + index" v-model="item.pro_35" id="4pro_35" value="多数有"> <label for="4pro_35" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
            <input type="radio" :name="'agrpro_35' + index" v-model="item.pro_35" id="5pro_35" value="几乎总有"> <label for="5pro_35" class="title_pro_r"></label><span class="title_pro_rr">几乎总有</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">36.您的饭量好吗？</span>
            <input type="radio" :name="'agrpro_36' + index" v-model="item.pro_36" id="1pro_36" value="很好"> <label for="1pro_36" class="title_pro_r"></label><span class="title_pro_rr">很好</span>
            <input type="radio" :name="'agrpro_36' + index" v-model="item.pro_36" id="2pro_36" value="好"> <label for="2pro_36" class="title_pro_r"></label><span class="title_pro_rr">好</span>
            <input type="radio" :name="'agrpro_36' + index" v-model="item.pro_36" id="3pro_36" value="一般"> <label for="3pro_36" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_36' + index" v-model="item.pro_36" id="4pro_36" value="不好"> <label for="4pro_36" class="title_pro_r"></label><span class="title_pro_rr">不好</span>
            <input type="radio" :name="'agrpro_36' + index" v-model="item.pro_36" id="5pro_36" value="很差"> <label for="5pro_36" class="title_pro_r"></label><span class="title_pro_rr">很差</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">37.您生活能自理吗？</span>
            <input type="radio" :name="'agrpro_37' + index" v-model="item.pro_37" id="1pro_37" value="完全能"> <label for="1pro_37" class="title_pro_r"></label><span class="title_pro_rr">完全能</span>
            <input type="radio" :name="'agrpro_37' + index" v-model="item.pro_37" id="2pro_37" value="多数能"> <label for="2pro_37" class="title_pro_r"></label><span class="title_pro_rr">多数能</span>
            <input type="radio" :name="'agrpro_37' + index" v-model="item.pro_37" id="3pro_37" value="一般"> <label for="3pro_37" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_37' + index" v-model="item.pro_37" id="4pro_37" value="很少能"> <label for="4pro_37" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
            <input type="radio" :name="'agrpro_37' + index" v-model="item.pro_37" id="5pro_37" value="几乎不能"> <label for="5pro_37" class="title_pro_r"></label><span class="title_pro_rr">几乎不能</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">38.您能干点活吗？（指日常家务，工作等事务）</span>
            <input type="radio" :name="'agrpro_38' + index" v-model="item.pro_38" id="1pro_38" value="完全能"> <label for="1pro_38" class="title_pro_r"></label><span class="title_pro_rr">完全能</span>
            <input type="radio" :name="'agrpro_38' + index" v-model="item.pro_38" id="2pro_38" value="多数能"> <label for="2pro_38" class="title_pro_r"></label><span class="title_pro_rr">多数能</span>
            <input type="radio" :name="'agrpro_38' + index" v-model="item.pro_38" id="3pro_38" value="一般"> <label for="3pro_38" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_38' + index" v-model="item.pro_38" id="4pro_38" value="很少能"> <label for="4pro_38" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
            <input type="radio" :name="'agrpro_38' + index" v-model="item.pro_38" id="5pro_38" value="几乎不能"> <label for="5pro_38" class="title_pro_r"></label><span class="title_pro_rr">几乎不能</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">39.您能像以前那样持续干活吗？</span>
            <input type="radio" :name="'agrpro_39' + index" v-model="item.pro_39" id="1pro_39" value="完全能"> <label for="1pro_39" class="title_pro_r"></label><span class="title_pro_rr">完全能</span>
            <input type="radio" :name="'agrpro_39' + index" v-model="item.pro_39" id="2pro_39" value="多数能"> <label for="2pro_39" class="title_pro_r"></label><span class="title_pro_rr">多数能</span>
            <input type="radio" :name="'agrpro_39' + index" v-model="item.pro_39" id="3pro_39" value="一般"> <label for="3pro_39" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_39' + index" v-model="item.pro_39" id="4pro_39" value="很少能"> <label for="4pro_39" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
            <input type="radio" :name="'agrpro_39' + index" v-model="item.pro_39" id="5pro_39" value="几乎不能"> <label for="5pro_39" class="title_pro_r"></label><span class="title_pro_rr">几乎不能</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">40.患病影响了您的性生活能力吗？（单身者可不回答）</span>
            <input type="radio" :name="'agrpro_40' + index" v-model="item.pro_40" id="1pro_40" value="根本不是"> <label for="1pro_40" class="title_pro_r"></label><span class="title_pro_rr">根本不是</span>
            <input type="radio" :name="'agrpro_40' + index" v-model="item.pro_40" id="2pro_40" value="很少是"> <label for="2pro_40" class="title_pro_r"></label><span class="title_pro_rr">很少是</span>
            <input type="radio" :name="'agrpro_40' + index" v-model="item.pro_40" id="3pro_40" value="一般"> <label for="3pro_40" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_40' + index" v-model="item.pro_40" id="4pro_40" value="有时是"> <label for="4pro_40" class="title_pro_r"></label><span class="title_pro_rr">有时是</span>
            <input type="radio" :name="'agrpro_40' + index" v-model="item.pro_40" id="5pro_40" value="几乎总是"> <label for="5pro_40" class="title_pro_r"></label><span class="title_pro_rr">几乎总是</span>
          </div>
          <h1 style="margin-left: 30px">总体状况（请您根据自己的情况填写4周来的感受）</h1>
          <div class="title_pro">
            <span class="title_pro_l">41.总的来说，您感觉身体状况大不如前吗？</span>
            <input type="radio" :name="'agrpro_41' + index" v-model="item.pro_41" id="1pro_41" value="根本不是"> <label for="1pro_41" class="title_pro_r"></label><span class="title_pro_rr">根本不是</span>
            <input type="radio" :name="'agrpro_41' + index" v-model="item.pro_41" id="2pro_41" value="很少是"> <label for="2pro_41" class="title_pro_r"></label><span class="title_pro_rr">很少是</span>
            <input type="radio" :name="'agrpro_41' + index" v-model="item.pro_41" id="3pro_41" value="一般"> <label for="3pro_41" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_41' + index" v-model="item.pro_41" id="4pro_41" value="有时是"> <label for="4pro_41" class="title_pro_r"></label><span class="title_pro_rr">有时是</span>
            <input type="radio" :name="'agrpro_41' + index" v-model="item.pro_41" id="5pro_41" value="几乎总是"> <label for="5pro_41" class="title_pro_r"></label><span class="title_pro_rr">几乎总是</span>
          </div>
          <div class="title_pro">
            <span class="title_pro_l">42.您对目前治疗效果满意吗？（未治疗者不作答）</span>
            <input type="radio" :name="'agrpro_42' + index" v-model="item.pro_42" id="1pro_42" value="根本不满意"> <label for="1pro_40" class="title_pro_r"></label><span class="title_pro_rr">根本不满意</span>
            <input type="radio" :name="'agrpro_42' + index" v-model="item.pro_42" id="2pro_42" value="不满意"> <label for="2pro_40" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
            <input type="radio" :name="'agrpro_42' + index" v-model="item.pro_42" id="3pro_42" value="一般"> <label for="3pro_40" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
            <input type="radio" :name="'agrpro_42' + index" v-model="item.pro_42" id="4pro_42" value="满意"> <label for="4pro_40" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
            <input type="radio" :name="'agrpro_42' + index" v-model="item.pro_42" id="5pro_42" value="很满意"> <label for="5pro_40" class="title_pro_r"></label><span class="title_pro_rr">很满意</span>
          </div>
          <div  class="title_pro" style="margin-top: 20px;  ">
            <span>核查医生签名</span><input v-model="item.pro_physician_signature">
            <span>填写日期</span><input v-model="item.pro_physician_signature">
          </div>


        </div>
        <!--      sczl-->
<!--        <div  v-for="(item, index) in agrformData" :key="index" style="margin-top: 100px;">-->
        <div style="page-break-after: always">
          <!--      积分表-->

          <!--      pro-->
          <div>
            <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
              <h2>WHO-HIV生存质量量表</h2>
            </div>
            <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
              <span style="font-weight: bold">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;填写说明:</span>
              &nbsp;&nbsp;下列问题是要了解您对自己的生存质量、健康情况以及其他生活的感觉如何，请您一定回答所有问题。
              如果某个问题您不能肯定如何回答，就选择看上去最适合的那个，那通常是您的第一反应。请记住您自己的标准、愿望，高兴和担心。
              我们要求您考虑您最近两星期内的情况。请阅读每个问题，请在相对应的“口”里划“✔”。
            </div>
            <div style="margin-left: 3%; width: 95%; box-sizing: border-box">
              <span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;例如:</span>
            </div>

            <div class="title_pro">
              <span style="background-color: #928d8a">您怎么评价您的生活质量？</span>
              <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex1"  value="非常差"> <label for="ex1" class="title_pro_r"></label><span class="title_pro_rr">非常差</span>
              <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex2" value="差"> <label for="ex2" class="title_pro_r"></label><span class="title_pro_rr">差</span>
              <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex3" value="既不好也不差"> <label for="ex3" class="title_pro_r"></label><span class="title_pro_rr">既不好也不差</span>
              <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex5" value="好"> <label for="ex5" class="title_pro_r"></label><span class="title_pro_rr">好</span>
              <input type="radio" :name="'ex' + index" v-model="item.ex" id="ex4" value="很好"> <label for="ex4" class="title_pro_r"></label><span class="title_pro_rr">很好</span>
            </div>
            <div div style="margin-left: 3%; width: 95%; box-sizing: border-box; display: flex; justify-content: center">
              <div style="width: 90%; border-bottom: 3px solid black"></div>
            </div>
            <div class="title_pro">
              <span style="background-color: #928d8a">1 (G1)您怎么评价您的生活质量？</span>
              <input type="radio" :name="'agrsczl1' + index" v-model="item.sczl_1" id="1sczl1"  value="非常差"> <label for="1sczl1" class="title_pro_r"></label><span class="title_pro_rr">非常差</span>
              <input type="radio" :name="'agrsczl1' + index" v-model="item.sczl_1" id="2sczl1" value="差"> <label for="2sczl1" class="title_pro_r"></label><span class="title_pro_rr">差</span>
              <input type="radio" :name="'agrsczl1' + index" v-model="item.sczl_1" id="3sczl1" value="既不好也不差"> <label for="3sczl1" class="title_pro_r"></label><span class="title_pro_rr">既不好也不差</span>
              <input type="radio" :name="'agrsczl1' + index" v-model="item.sczl_1" id="4sczl1" value="好"> <label for="4sczl1" class="title_pro_r"></label><span class="title_pro_rr">好</span>
              <input type="radio" :name="'agrsczl1' + index" v-model="item.sczl_1" id="5sczl1" value="很好"> <label for="5sczl1" class="title_pro_r"></label><span class="title_pro_rr">很好</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">2 (G4)您对自己的健康状况满意吗？</span>
              <input type="radio" :name="'agrsczl_2' + index" v-model="item.sczl_2" id="1sczl_2" value="非常不满意"> <label for="1sczl_2" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_2' + index" v-model="item.sczl_2" id="2sczl_2" value="不满意"> <label for="2sczl_2" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_2' + index" v-model="item.sczl_2" id="3sczl_2" value="既非满意也非不满意"> <label for="3sczl_2" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_2' + index" v-model="item.sczl_2" id="4sczl_2" value="满意"> <label for="4sczl_2" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_2' + index" v-model="item.sczl_2" id="5sczl_2" value="非常满意"> <label for="5sczl_2" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">3 (F1.4)您觉得疼痛在多大程度上妨碍您要去做的事情？</span>
              <input type="radio" :name="'agrsczl_3' + index" v-model="item.sczl_3" id="1sczl_3" value="一点也不妨碍"> <label for="1sczl_3" class="title_pro_r"></label><span class="title_pro_rr">一点也不妨碍</span>
              <input type="radio" :name="'agrsczl_3' + index" v-model="item.sczl_3" id="2sczl_3" value="有点妨碍"> <label for="2sczl_3" class="title_pro_r"></label><span class="title_pro_rr">有点妨碍</span>
              <input type="radio" :name="'agrsczl_3' + index" v-model="item.sczl_3" id="3sczl_3" value="有妨碍（一般）"> <label for="3sczl_3" class="title_pro_r"></label><span class="title_pro_rr">有妨碍（一般）</span>
              <input type="radio" :name="'agrsczl_3' + index" v-model="item.sczl_3" id="4sczl_3" value="比较妨碍"> <label for="4sczl_3" class="title_pro_r"></label><span class="title_pro_rr">比较妨碍</span>
              <input type="radio" :name="'agrsczl_3' + index" v-model="item.sczl_3" id="5sczl_3" value="极妨碍"> <label for="5sczl_3" class="title_pro_r"></label><span class="title_pro_rr">极妨碍</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">4 (F50.1)您在多大程度上为HIV感染所带来的身体不适所困惑？</span>
              <input type="radio" :name="'agrsczl_4' + index" v-model="item.sczl_4" id="1sczl_4" value="一点也不困扰"> <label for="1sczl_4" class="title_pro_r"></label><span class="title_pro_rr">一点也不困扰</span>
              <input type="radio" :name="'agrsczl_4' + index" v-model="item.sczl_4" id="2sczl_4" value="有一点困扰"> <label for="2sczl_4" class="title_pro_r"></label><span class="title_pro_rr">有一点困扰</span>
              <input type="radio" :name="'agrsczl_4' + index" v-model="item.sczl_4" id="3sczl_4" value="有困扰（一般）"> <label for="3sczl_4" class="title_pro_r"></label><span class="title_pro_rr">有困扰（一般）</span>
              <input type="radio" :name="'agrsczl_4' + index" v-model="item.sczl_4" id="4sczl_4" value="比较困扰"> <label for="4sczl_4" class="title_pro_r"></label><span class="title_pro_rr">比较困扰</span>
              <input type="radio" :name="'agrsczl_4' + index" v-model="item.sczl_4" id="5sczl_4" value="极困扰"> <label for="5sczl_4" class="title_pro_r"></label><span class="title_pro_rr">极困扰</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">5 (F11.3)您对医疗服务的依赖程度如何？</span>
              <input type="radio" :name="'agrsczl_5' + index" v-model="item.sczl_5" id="1sczl_5" value="完全不依赖"> <label for="1sczl_5" class="title_pro_r"></label><span class="title_pro_rr">完全不依赖</span>
              <input type="radio" :name="'agrsczl_5' + index" v-model="item.sczl_5" id="2sczl_5" value="很少依赖"> <label for="2sczl_5" class="title_pro_r"></label><span class="title_pro_rr">很少依赖</span>
              <input type="radio" :name="'agrsczl_5' + index" v-model="item.sczl_5" id="3sczl_5" value="有依赖（一般）"> <label for="3sczl_5" class="title_pro_r"></label><span class="title_pro_rr">有依赖（一般）</span>
              <input type="radio" :name="'agrsczl_5' + index" v-model="item.sczl_5" id="4sczl_5" value="比较依赖"> <label for="4sczl_5" class="title_pro_r"></label><span class="title_pro_rr">比较依赖</span>
              <input type="radio" :name="'agrsczl_5' + index" v-model="item.sczl_5" id="5sczl_5" value="极依赖"> <label for="5sczl_5" class="title_pro_r"></label><span class="title_pro_rr">极依赖</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">6 (F4.1)您热爱生活的程度如何？</span>
              <input type="radio" :name="'agrsczl_6' + index" v-model="item.sczl_6" id="1sczl_6" value="一点也不热爱"> <label for="1sczl_6" class="title_pro_r"></label><span class="title_pro_rr">一点也不热爱</span>
              <input type="radio" :name="'agrsczl_6' + index" v-model="item.sczl_6" id="2sczl_6" value="有一点热爱"> <label for="2sczl_6" class="title_pro_r"></label><span class="title_pro_rr">有一点热爱</span>
              <input type="radio" :name="'agrsczl_6' + index" v-model="item.sczl_6" id="3sczl_6" value="热爱（一般）"> <label for="3sczl_6" class="title_pro_r"></label><span class="title_pro_rr">有热爱（一般）</span>
              <input type="radio" :name="'agrsczl_6' + index" v-model="item.sczl_6" id="4sczl_6" value="比较热爱"> <label for="4sczl_6" class="title_pro_r"></label><span class="title_pro_rr">比较热爱</span>
              <input type="radio" :name="'agrsczl_6' + index" v-model="item.sczl_6" id="5sczl_6" value="极热爱"> <label for="5sczl_6" class="title_pro_r"></label><span class="title_pro_rr">极热爱</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">7 (F24.2)您觉得您的生活有意义吗？</span>
              <input type="radio" :name="'agrsczl_7' + index" v-model="item.sczl_7" id="1sczl_7" value="完全没有医院"> <label for="1sczl_7" class="title_pro_r"></label><span class="title_pro_rr">完全没有医院</span>
              <input type="radio" :name="'agrsczl_7' + index" v-model="item.sczl_7" id="2sczl_7" value="有一点意义"> <label for="2sczl_7" class="title_pro_r"></label><span class="title_pro_rr">有一点意义</span>
              <input type="radio" :name="'agrsczl_7' + index" v-model="item.sczl_7" id="3sczl_7" value="有意义（一般）"> <label for="3sczl_7" class="title_pro_r"></label><span class="title_pro_rr">有意义（一般）</span>
              <input type="radio" :name="'agrsczl_7' + index" v-model="item.sczl_7" id="4sczl_7" value="比较有意义"> <label for="4sczl_7" class="title_pro_r"></label><span class="title_pro_rr">比较有意义</span>
              <input type="radio" :name="'agrsczl_7' + index" v-model="item.sczl_7" id="5sczl_7" value="极有意义"> <label for="5sczl_7" class="title_pro_r"></label><span class="title_pro_rr">极有意义</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">8 (F52.2)您因为别人指责您是HIV患者而困扰吗</span>
              <input type="radio" :name="'agrsczl_8' + index" v-model="item.sczl_8" id="1sczl_8" value="完全没有"> <label for="1sczl_8" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
              <input type="radio" :name="'agrsczl_8' + index" v-model="item.sczl_8" id="2sczl_8" value="有一点"> <label for="2sczl_8" class="title_pro_r"></label><span class="title_pro_rr">有一点</span>
              <input type="radio" :name="'agrsczl_8' + index" v-model="item.sczl_8" id="3sczl_8" value="有（一般）"> <label for="3sczl_8" class="title_pro_r"></label><span class="title_pro_rr">有（一般）</span>
              <input type="radio" :name="'agrsczl_8' + index" v-model="item.sczl_8" id="4sczl_8" value="比较大"> <label for="4sczl_8" class="title_pro_r"></label><span class="title_pro_rr">比较大</span>
              <input type="radio" :name="'agrsczl_8' + index" v-model="item.sczl_8" id="5sczl_8" value="极大"> <label for="5sczl_8" class="title_pro_r"></label><span class="title_pro_rr">极大</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">9 (F53.4)您对自己的未来感到恐惧吗？</span>
              <input type="radio" :name="'agrsczl_9' + index" v-model="item.sczl_9" id="1sczl_6" value="完全不"> <label for="1sczl_9" class="title_pro_r"></label><span class="title_pro_rr">完全不</span>
              <input type="radio" :name="'agrsczl_9' + index" v-model="item.sczl_9" id="2sczl_6" value="有一点"> <label for="2sczl_9" class="title_pro_r"></label><span class="title_pro_rr">有一点</span>
              <input type="radio" :name="'agrsczl_9' + index" v-model="item.sczl_9" id="3sczl_6" value="有(一般)"> <label for="3sczl_9" class="title_pro_r"></label><span class="title_pro_rr">有（一般）</span>
              <input type="radio" :name="'agrsczl_9' + index" v-model="item.sczl_9" id="4sczl_6" value="比较大"> <label for="4sczl_9" class="title_pro_r"></label><span class="title_pro_rr">比较大</span>
              <input type="radio" :name="'agrsczl_9' + index" v-model="item.sczl_9" id="5sczl_6" value="极大"> <label for="5sczl_9" class="title_pro_r"></label><span class="title_pro_rr">极大</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">10 (F54.1)您对死亡的担忧程度如何？</span>
              <input type="radio" :name="'agrsczl_10' + index" v-model="item.sczl_10" id="1sczl_10" value="完全不害怕"> <label for="1sczl_10" class="title_pro_r"></label><span class="title_pro_rr">完全不害怕</span>
              <input type="radio" :name="'agrsczl_10' + index" v-model="item.sczl_10" id="2sczl_10" value="有一点害怕"> <label for="2sczl_10" class="title_pro_r"></label><span class="title_pro_rr">有一点害怕</span>
              <input type="radio" :name="'agrsczl_10' + index" v-model="item.sczl_10" id="3sczl_10" value="害怕(一般)"> <label for="3sczl_10" class="title_pro_r"></label><span class="title_pro_rr">害怕(一般)</span>
              <input type="radio" :name="'agrsczl_10' + index" v-model="item.sczl_10" id="4sczl_10" value="比较害怕"> <label for="4sczl_10" class="title_pro_r"></label><span class="title_pro_rr">比较害怕</span>
              <input type="radio" :name="'agrsczl_10' + index" v-model="item.sczl_10" id="5sczl_10" value="极害怕"> <label for="5sczl_10" class="title_pro_r"></label><span class="title_pro_rr">极害怕</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">11 (F5.3)您能集中注意力的程度如何？</span>
              <input type="radio" :name="'agrsczl_11' + index" v-model="item.sczl_11" id="1sczl_11" value="根本不能"> <label for="1sczl_11" class="title_pro_r"></label><span class="title_pro_rr">根本不能</span>
              <input type="radio" :name="'agrsczl_11' + index" v-model="item.sczl_11" id="2sczl_11" value="很少能"> <label for="2sczl_11" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
              <input type="radio" :name="'agrsczl_11' + index" v-model="item.sczl_11" id="3sczl_11" value="能(一般)"> <label for="3sczl_11" class="title_pro_r"></label><span class="title_pro_rr">能(一般)</span>
              <input type="radio" :name="'agrsczl_11' + index" v-model="item.sczl_11" id="4sczl_11" value="比较能"> <label for="4sczl_11" class="title_pro_r"></label><span class="title_pro_rr">比较能</span>
              <input type="radio" :name="'agrsczl_11' + index" v-model="item.sczl_11" id="5sczl_11" value="极能"> <label for="5sczl_11" class="title_pro_r"></label><span class="title_pro_rr">极能</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">12 (F16.1)日常生活中您的安全感如何？</span>
              <input type="radio" :name="'agrsczl_12' + index" v-model="item.sczl_12" id="1sczl_12" value="根本不安全"> <label for="1sczl_12" class="title_pro_r"></label><span class="title_pro_rr">根本不安全</span>
              <input type="radio" :name="'agrsczl_12' + index" v-model="item.sczl_12" id="2sczl_12" value="很少安全"> <label for="2sczl_12" class="title_pro_r"></label><span class="title_pro_rr">很少安全</span>
              <input type="radio" :name="'agrsczl_12' + index" v-model="item.sczl_12" id="3sczl_12" value="安全(一般)"> <label for="3sczl_12" class="title_pro_r"></label><span class="title_pro_rr">安全(一般)</span>
              <input type="radio" :name="'agrsczl_12' + index" v-model="item.sczl_12" id="4sczl_12" value="比较安全"> <label for="4sczl_12" class="title_pro_r"></label><span class="title_pro_rr">比较安全</span>
              <input type="radio" :name="'agrsczl_12' + index" v-model="item.sczl_12" id="5sczl_12" value="极安全"> <label for="5sczl_12" class="title_pro_r"></label><span class="title_pro_rr">极安全</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">13 (F22.1)您周围的环境好吗？</span>
              <input type="radio" :name="'agrsczl_13' + index" v-model="item.sczl_13" id="1sczl_13" value="根本不好"> <label for="1sczl_13" class="title_pro_r"></label><span class="title_pro_rr">根本不好</span>
              <input type="radio" :name="'agrsczl_13' + index" v-model="item.sczl_13" id="2sczl_13" value="很少好"> <label for="2sczl_13" class="title_pro_r"></label><span class="title_pro_rr">很少好</span>
              <input type="radio" :name="'agrsczl_13' + index" v-model="item.sczl_13" id="3sczl_13" value="一般"> <label for="3sczl_13" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
              <input type="radio" :name="'agrsczl_13' + index" v-model="item.sczl_13" id="4sczl_13" value="比较好"> <label for="4sczl_13" class="title_pro_r"></label><span class="title_pro_rr">比较好</span>
              <input type="radio" :name="'agrsczl_13' + index" v-model="item.sczl_13" id="5sczl_13" value="极好"> <label for="5sczl_13" class="title_pro_r"></label><span class="title_pro_rr">极好</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">14 (F2.1)您在日常生活中您的精力充沛吗？</span>
              <input type="radio" :name="'agrsczl_14' + index" v-model="item.sczl_14" id="1sczl_14" value="完全没有"> <label for="1sczl_14" class="title_pro_r"></label><span class="title_pro_rr">完全没有</span>
              <input type="radio" :name="'agrsczl_14' + index" v-model="item.sczl_14" id="2sczl_14" value="有一点"> <label for="2sczl_14" class="title_pro_r"></label><span class="title_pro_rr">有一点</span>
              <input type="radio" :name="'agrsczl_14' + index" v-model="item.sczl_14" id="3sczl_14" value="有(一般)"> <label for="3sczl_14" class="title_pro_r"></label><span class="title_pro_rr">有</span>
              <input type="radio" :name="'agrsczl_14' + index" v-model="item.sczl_14" id="4sczl_14" value="多数有"> <label for="4sczl_14" class="title_pro_r"></label><span class="title_pro_rr">多数有</span>
              <input type="radio" :name="'agrsczl_14' + index" v-model="item.sczl_14" id="5sczl_14" value="完全有"> <label for="5sczl_14" class="title_pro_r"></label><span class="title_pro_rr">完全有</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">15 (F7.1)您能接受自己的体型吗？</span>
              <input type="radio" :name="'agrsczl_15' + index" v-model="item.sczl_15" id="1sczl_15" value="完全不能"> <label for="1sczl_15" class="title_pro_r"></label><span class="title_pro_rr">完全不能</span>
              <input type="radio" :name="'agrsczl_15' + index" v-model="item.sczl_15" id="2sczl_15" value="有一点接受"> <label for="2sczl_15" class="title_pro_r"></label><span class="title_pro_rr">有一点接受</span>
              <input type="radio" :name="'agrsczl_15' + index" v-model="item.sczl_15" id="3sczl_15" value="基本能接受"> <label for="3sczl_15" class="title_pro_r"></label><span class="title_pro_rr">基本能接受</span>
              <input type="radio" :name="'agrsczl_15' + index" v-model="item.sczl_15" id="4sczl_15" value="大部分能接受"> <label for="4sczl_15" class="title_pro_r"></label><span class="title_pro_rr">大部分能接受</span>
              <input type="radio" :name="'agrsczl_15' + index" v-model="item.sczl_15" id="5sczl_15" value="完全能接受"> <label for="5sczl_15" class="title_pro_r"></label><span class="title_pro_rr">完全能接受</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">16 (F18.1)您的钱能够满足您的需求吗？</span>
              <input type="radio" :name="'agrsczl_16' + index" v-model="item.sczl_16" id="1sczl_16" value="根本不能"> <label for="1sczl_16" class="title_pro_r"></label><span class="title_pro_rr">根本不能</span>
              <input type="radio" :name="'agrsczl_16' + index" v-model="item.sczl_16" id="2sczl_16" value="很少能"> <label for="2sczl_16" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
              <input type="radio" :name="'agrsczl_16' + index" v-model="item.sczl_16" id="3sczl_16" value="能(一般)"> <label for="3sczl_16" class="title_pro_r"></label><span class="title_pro_rr">能(一般)</span>
              <input type="radio" :name="'agrsczl_16' + index" v-model="item.sczl_16" id="4sczl_16" value="多数能"> <label for="4sczl_16" class="title_pro_r"></label><span class="title_pro_rr">多数能</span>
              <input type="radio" :name="'agrsczl_16' + index" v-model="item.sczl_16" id="5sczl_16" value="完全能"> <label for="5sczl_16" class="title_pro_r"></label><span class="title_pro_rr">完全能</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">17 (F51.1)您觉得在多大程度上能够被熟人所接受或认可？</span>
              <input type="radio" :name="'agrsczl_17' + index" v-model="item.sczl_17" id="1sczl_17" value="完全不能"> <label for="1sczl_17" class="title_pro_r"></label><span class="title_pro_rr">完全不能</span>
              <input type="radio" :name="'agrsczl_17' + index" v-model="item.sczl_17" id="2sczl_17" value="很少能"> <label for="2sczl_17" class="title_pro_r"></label><span class="title_pro_rr">很少能</span>
              <input type="radio" :name="'agrsczl_17' + index" v-model="item.sczl_17" id="3sczl_17" value="基本能"> <label for="3sczl_17" class="title_pro_r"></label><span class="title_pro_rr">基本能</span>
              <input type="radio" :name="'agrsczl_17' + index" v-model="item.sczl_17" id="4sczl_17" value="多数能"> <label for="4sczl_17" class="title_pro_r"></label><span class="title_pro_rr">多数能</span>
              <input type="radio" :name="'agrsczl_17' + index" v-model="item.sczl_17" id="5sczl_17" value="完全能"> <label for="5sczl_17" class="title_pro_r"></label><span class="title_pro_rr">完全能</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">18 (F20.1)您在日常生活中容易得到所需要的信息吗？</span>
              <input type="radio" :name="'agrsczl_18' + index" v-model="item.sczl_18" id="1sczl_18" value="完全不容易"> <label for="1sczl_18" class="title_pro_r"></label><span class="title_pro_rr">完全不容易</span>
              <input type="radio" :name="'agrsczl_18' + index" v-model="item.sczl_18" id="2sczl_18" value="偶尔容易"> <label for="2sczl_18" class="title_pro_r"></label><span class="title_pro_rr">偶尔容易</span>
              <input type="radio" :name="'agrsczl_18' + index" v-model="item.sczl_18" id="3sczl_18" value="一般"> <label for="3sczl_18" class="title_pro_r"></label><span class="title_pro_rr">一般</span>
              <input type="radio" :name="'agrsczl_18' + index" v-model="item.sczl_18" id="4sczl_18" value="多数容易"> <label for="4sczl_18" class="title_pro_r"></label><span class="title_pro_rr">多数容易</span>
              <input type="radio" :name="'agrsczl_18' + index" v-model="item.sczl_18" id="5sczl_18" value="极容易"> <label for="5sczl_18" class="title_pro_r"></label><span class="title_pro_rr">极容易</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">19 (F21.1)您进行休闲活动的机会有多少？</span>
              <input type="radio" :name="'agrsczl_19' + index" v-model="item.sczl_19" id="1sczl_19" value="根本没机会"> <label for="1sczl_19" class="title_pro_r"></label><span class="title_pro_rr">根本没机会</span>
              <input type="radio" :name="'agrsczl_19' + index" v-model="item.sczl_19" id="2sczl_19" value="很少有机会"> <label for="2sczl_19" class="title_pro_r"></label><span class="title_pro_rr">很少有机会</span>
              <input type="radio" :name="'agrsczl_19' + index" v-model="item.sczl_19" id="3sczl_19" value="有机会(一般)"> <label for="3sczl_19" class="title_pro_r"></label><span class="title_pro_rr">有机会(一般)</span>
              <input type="radio" :name="'agrsczl_19' + index" v-model="item.sczl_19" id="4sczl_19" value="多数有机会"> <label for="4sczl_19" class="title_pro_r"></label><span class="title_pro_rr">多数有机会</span>
              <input type="radio" :name="'agrsczl_19' + index" v-model="item.sczl_19" id="5sczl_19" value="完全有机会"> <label for="5sczl_19" class="title_pro_r"></label><span class="title_pro_rr">完全有机会</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">20 (F9.1)您的身体活动能力怎样？</span>
              <input type="radio" :name="'agrsczl_20' + index" v-model="item.sczl_20" id="1sczl_20" value="非常差"> <label for="1sczl_20" class="title_pro_r"></label><span class="title_pro_rr">非常差</span>
              <input type="radio" :name="'agrsczl_20' + index" v-model="item.sczl_20" id="2sczl_20" value="差"> <label for="2sczl_20" class="title_pro_r"></label><span class="title_pro_rr">差</span>
              <input type="radio" :name="'agrsczl_20' + index" v-model="item.sczl_20" id="3sczl_20" value="既不好也不差"> <label for="3sczl_20" class="title_pro_r"></label><span class="title_pro_rr">既不好也不差</span>
              <input type="radio" :name="'agrsczl_20' + index" v-model="item.sczl_20" id="4sczl_20" value="好"> <label for="4sczl_20" class="title_pro_r"></label><span class="title_pro_rr">好</span>
              <input type="radio" :name="'agrsczl_20' + index" v-model="item.sczl_20" id="5sczl_20" value="很好"> <label for="5sczl_20" class="title_pro_r"></label><span class="title_pro_rr">很好</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">21 (F3.3)您对自己的睡眠满意吗？</span>
              <input type="radio" :name="'agrsczl_21' + index" v-model="item.sczl_21" id="1sczl_21" value="非常不满意"> <label for="1sczl_21" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_21' + index" v-model="item.sczl_21" id="2sczl_21" value="不满意"> <label for="2sczl_21" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_21' + index" v-model="item.sczl_21" id="3sczl_21" value="既非满意也非不满意"> <label for="3sczl_21" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_21' + index" v-model="item.sczl_21" id="4sczl_21" value="满意"> <label for="4sczl_21" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_21' + index" v-model="item.sczl_21" id="5sczl_21" value="非常满意"> <label for="5sczl_21" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">22 (F10.3)您对自己处理日常事情的能力满意吗？</span>
              <input type="radio" :name="'agrsczl_22' + index" v-model="item.sczl_22" id="1sczl_22" value="非常不满意"> <label for="1sczl_22" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_22' + index" v-model="item.sczl_22" id="2sczl_22" value="不满意"> <label for="2sczl_22" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_22' + index" v-model="item.sczl_22" id="3sczl_22" value="既非满意也非不满意"> <label for="3sczl_22" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_22' + index" v-model="item.sczl_22" id="4sczl_22" value="满意"> <label for="4sczl_22" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_22' + index" v-model="item.sczl_22" id="5sczl_22" value="非常满意"> <label for="5sczl_22" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">23 (F12.4)您对自己工作的能力满意吗？</span>
              <input type="radio" :name="'agrsczl_23' + index" v-model="item.sczl_23" id="1sczl_23" value="非常不满意"> <label for="1sczl_23" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_23' + index" v-model="item.sczl_23" id="2sczl_23" value="不满意"> <label for="2sczl_23" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_23' + index" v-model="item.sczl_23" id="3sczl_23" value="既非满意也非不满意"> <label for="3sczl_23" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_23' + index" v-model="item.sczl_23" id="4sczl_23" value="满意"> <label for="4sczl_23" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_23' + index" v-model="item.sczl_23" id="5sczl_23" value="非常满意"> <label for="5sczl_23" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">24 (F6.3)您对自己满意吗？</span>
              <input type="radio" :name="'agrsczl_24' + index" v-model="item.sczl_24" id="1sczl_24" value="一点也不满意"> <label for="1sczl_24" class="title_pro_r"></label><span class="title_pro_rr">一点也不满意</span>
              <input type="radio" :name="'agrsczl_24' + index" v-model="item.sczl_24" id="2sczl_24" value="有一点满意"> <label for="2sczl_24" class="title_pro_r"></label><span class="title_pro_rr">有一点满意</span>
              <input type="radio" :name="'agrsczl_24' + index" v-model="item.sczl_24" id="3sczl_24" value="既非满意也非不满意"> <label for="3sczl_24" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_24' + index" v-model="item.sczl_24" id="4sczl_24" value="比较满意"> <label for="4sczl_24" class="title_pro_r"></label><span class="title_pro_rr">比较满意</span>
              <input type="radio" :name="'agrsczl_24' + index" v-model="item.sczl_24" id="5sczl_24" value="极满意"> <label for="5sczl_24" class="title_pro_r"></label><span class="title_pro_rr">极满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">25 (F13.3)您对自己的人际关系满意吗？</span>
              <input type="radio" :name="'agrsczl_25' + index" v-model="item.sczl_25" id="1sczl_25" value="非常不满意"> <label for="1sczl_25" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_25' + index" v-model="item.sczl_25" id="2sczl_25" value="不满意"> <label for="2sczl_25" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_25' + index" v-model="item.sczl_25" id="3sczl_25" value="既非满意也非不满意"> <label for="3sczl_25" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_25' + index" v-model="item.sczl_25" id="4sczl_25" value="满意"> <label for="4sczl_25" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_25' + index" v-model="item.sczl_25" id="5sczl_25" value="非常满意"> <label for="5sczl_25" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">26 (F15.3)您对自己的性生活满意吗？</span>
              <input type="radio" :name="'agrsczl_26' + index" v-model="item.sczl_26" id="1sczl_26" value="非常不满意"> <label for="1sczl_26" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_26' + index" v-model="item.sczl_26" id="2sczl_26" value="不满意"> <label for="2sczl_26" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_26' + index" v-model="item.sczl_26" id="3sczl_26" value="既非满意也非不满意"> <label for="3sczl_26" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_26' + index" v-model="item.sczl_26" id="4sczl_26" value="满意"> <label for="4sczl_26" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_26' + index" v-model="item.sczl_26" id="5sczl_26" value="非常满意"> <label for="5sczl_26" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">27 (F14.4)您对从朋友那得到的帮助满意吗？</span>
              <input type="radio" :name="'agrsczl_27' + index" v-model="item.sczl_27" id="1sczl_27" value="非常不满意"> <label for="1sczl_27" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_27' + index" v-model="item.sczl_27" id="2sczl_27" value="不满意"> <label for="2sczl_27" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_27' + index" v-model="item.sczl_27" id="3sczl_27" value="既非满意也非不满意"> <label for="3sczl_27" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_27' + index" v-model="item.sczl_27" id="4sczl_27" value="满意"> <label for="4sczl_27" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_27' + index" v-model="item.sczl_27" id="5sczl_27" value="非常满意"> <label for="5sczl_27" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">28 (F17.3)您对自己的居住环境满意吗？</span>
              <input type="radio" :name="'agrsczl_28' + index" v-model="item.sczl_28" id="1sczl_28" value="非常不满意"> <label for="1sczl_28" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_28' + index" v-model="item.sczl_28" id="2sczl_28" value="不满意"> <label for="2sczl_28" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_28' + index" v-model="item.sczl_28" id="3sczl_28" value="既非满意也非不满意"> <label for="3sczl_28" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_28' + index" v-model="item.sczl_28" id="4sczl_28" value="满意"> <label for="4sczl_28" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_28' + index" v-model="item.sczl_28" id="5sczl_28" value="非常满意"> <label for="5sczl_28" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">29 (F19.3)您对得到卫生保健服务的方便程度满意吗？</span>
              <input type="radio" :name="'agrsczl_29' + index" v-model="item.sczl_29" id="1sczl_29" value="非常不满意"> <label for="1sczl_29" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_29' + index" v-model="item.sczl_29" id="2sczl_29" value="不满意"> <label for="2sczl_29" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_29' + index" v-model="item.sczl_29" id="3sczl_29" value="既非满意也非不满意"> <label for="3sczl_29" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_29' + index" v-model="item.sczl_29" id="4sczl_29" value="满意"> <label for="4sczl_29" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_29' + index" v-model="item.sczl_29" id="5sczl_29" value="非常满意"> <label for="5sczl_29" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">30 (F23.3)您对自己的交通状况满意吗？</span>
              <input type="radio" :name="'agrsczl_30' + index" v-model="item.sczl_30" id="1sczl_30" value="非常不满意"> <label for="1sczl_30" class="title_pro_r"></label><span class="title_pro_rr">非常不满意</span>
              <input type="radio" :name="'agrsczl_30' + index" v-model="item.sczl_30" id="2sczl_30" value="不满意"> <label for="2sczl_30" class="title_pro_r"></label><span class="title_pro_rr">不满意</span>
              <input type="radio" :name="'agrsczl_30' + index" v-model="item.sczl_30" id="3sczl_30" value="既非满意也非不满意"> <label for="3sczl_30" class="title_pro_r"></label><span class="title_pro_rr">既非满意也非不满意</span>
              <input type="radio" :name="'agrsczl_30' + index" v-model="item.sczl_30" id="4sczl_30" value="满意"> <label for="4sczl_30" class="title_pro_r"></label><span class="title_pro_rr">满意</span>
              <input type="radio" :name="'agrsczl_30' + index" v-model="item.sczl_30" id="5sczl_30" value="非常满意"> <label for="5sczl_30" class="title_pro_r"></label><span class="title_pro_rr">非常满意</span>
            </div>
            <div class="title_pro">
              <span class="title_pro_l">31 (F8.1)您经常有消极情绪吗？（如情绪低落，绝望、焦虑、压抑）</span>
              <input type="radio" :name="'agrsczl_31' + index" v-model="item.sczl_31" id="1sczl_31" value="从来没有"> <label for="1sczl_31" class="title_pro_r"></label><span class="title_pro_rr">从来没有</span>
              <input type="radio" :name="'agrsczl_31' + index" v-model="item.sczl_31" id="2sczl_31" value="很少有"> <label for="2sczl_31" class="title_pro_r"></label><span class="title_pro_rr">很少有</span>
              <input type="radio" :name="'agrsczl_31' + index" v-model="item.sczl_31" id="3sczl_31" value="时有时无"> <label for="3sczl_31" class="title_pro_r"></label><span class="title_pro_rr">时有时无</span>
              <input type="radio" :name="'agrsczl_31' + index" v-model="item.sczl_31" id="4sczl_31" value="经常有"> <label for="4sczl_31" class="title_pro_r"></label><span class="title_pro_rr">经常有</span>
              <input type="radio" :name="'agrsczl_31' + index" v-model="item.sczl_31" id="5sczl_31" value="总是有"> <label for="5sczl_31" class="title_pro_r"></label><span class="title_pro_rr">总是有</span>
            </div>
            <div class="title_pro" style="margin-top: 30px">
              <span style="background-color: #928d8a;margin-right: 80px;">有其他人帮助您填写本表吗？</span>
              <input type="radio" :name="'agrsczl_help_st' + index" v-model="item.sczl_help_st" id="1sczl_help_st" value="有"> <label for="1sczl_help_st" class="title_pro_r"></label><span class="title_pro_rr">有</span>
              <input type="radio" :name="'agrsczl_help_st' + index" v-model="item.sczl_help_st" id="2sczl_help_st" value="没有"> <label for="2sczl_help_st" class="title_pro_r"></label><span class="title_pro_rr">没有</span>
            </div>
            <div  class="title_pro" style="margin-top: 20px;  ">
              <span>核查医生签名</span><input v-model="item.sczl_physician_signature">
              <span>填写日期</span><input v-model="item.sczl_date">

            </div>
          </div>
        </div>
      </div>

      <div style="width: 90%; margin: 0 auto; page-break-after: always">
        <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
          <div style="width: 98%; display: flex; justify-content: center; font-size: 25px">
            <h2>知情同意书</h2>
          </div>
        </div>
        <div style = "font-size: 18px">
          &emsp;&emsp;艾滋病是由艾滋病病毒引起的一种免疫缺陷综合征，为目前临床上难治性疾病。全世界都在努力探索艾滋病的治疗方法，
          除了西药高效抗病毒治疗(HAART)外，中医药对艾滋病的治疗也发挥着积极作用，呈现出一定的效果。
        </div>
        <div style = "font-size: 18px">
          &emsp;&emsp;我国政府一直非常关心艾滋病病人和艾滋病病毒感染者，重视艾滋病的治疗工作，
          国家中医药管理局会同国家有关部委及各省有关部门对这项工作进行了精心的布置，组织全国专家制定了治疗方案。
          从2004年开始在全国5个省市开展了中医药免费治疗艾滋病关怀项目，至今已扩大到19个省、市、自治区，累计治疗14000余例艾滋病病毒感染者和艾滋病病人;
          患者治疗后，临床症状减轻或消失，免疫功能改善，生存质量提高，恢复了体力和劳动能力。
          但艾滋病是一种非常复杂的疾病，每个人对药物的个体反应不同，任何治疗都可能出现一些非预期的情况，如治疗效果有好有差、有的人可能会出现一些不良反应等。
          在治疗关怀的过程中无论您出现任何不适请及时告知您的主治医生，您将得到妥善的处理和治疗。同时也希望您积极支持和配合我们的工作。
        </div>
        <div style = "font-size: 18px">
          &emsp;&emsp;您将以自愿的方式参加本项目的治疗与关怀活动，并可随时退出。如决定中途退出，为确保您的安全，应接受最后的医生咨询。无论您做出何种决定都会得到尊重。
          在整个治疗和关怀过程中您的身份和一切资料都将会被严格保密。
        </div>
        <div style = "font-size: 18px">&emsp;&emsp;签署了这份知情同意书，即表示您同意参加本项目的治疗与关怀。</div>
        <div style="font-weight: bold; font-size: 20px">&emsp;&emsp;患者声明:</div>
        <div style = "font-size: 18px">&emsp;&emsp;作为此次治疗关怀项目的参加者，我已了解并理解了有关事项，并自愿参加。我将积极配合，完成本次治疗与关怀活动。</div>
        <br>

        <div style="width: 100%; display: flex; justify-content: space-around">
          <div>
            <div style = "font-size: 18px">
              患者签字: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" v-model="contents_informed.patient_signature">
            </div>
            <br>
            <div style = "font-size: 18px">
              患者签字时间: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" type="date" v-model="contents_informed.patient_signature_date">
            </div>
          </div>
          <div>
            <div style = "font-size: 18px">
              临床医生签字: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" v-model="contents_informed.physician_signature">
            </div>
            <br>
            <div style = "font-size: 18px">
              临床医生签字时间: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" type="date" v-model="contents_informed.physician_signature_date">
            </div>
          </div>
        </div>

      </div>

    </div>

  </div>

</template>
<script>
export default {
  name: "println",
  data() {
    const today = new Date().toISOString().split("T")[0];
    return {
      htmlTitle: 'pdf文件名',
      patientidc:"",
      adminuser:{
        name:"",

      },
      priotheridc:{
        idc:"",
      },
      formData:{
        fvr_id: "",
        name: "",
        created_by: "",
        created_time: "",
        gender: "",
        age: "",
        birthday: "",
        nation: "",
        marital_status: "",
        occupation: "",
        educational_level: "",
        telephone: "",
        email: "",
        medical_history_provider: "",
        identification_card: "",
        mailing_address: "",
        postal_code: "",
        first_visit_time: "",
        hiv_antibody_diagnosis: "",
        detection_time: "",
        possible_time_of_infection: "",
        possible_route_of_infection_blood_transfusion: "",
        possible_route_of_infection_drugs: "",
        possible_route_of_infection_sex: "",
        possible_route_of_infection_blood_donation: "",
        possible_route_of_infection_other: "",
        possible_route_of_infection_mact: "",
        cardinal_symptom: "",
        history_of_present_illness: "",
        past_medical_history: "",
        personal_history: "",
        family_history: "",
        marital_history: "",
        aids_medication_history_whether: "",
        aids_medication_history_type: "",
        aids_medication_history_drug_name: "",
        aids_medication_history_drug_date: "",
        aids_medication_history_dose: "",
        temprature: "",
        respiration: "",
        pulse: "",
        blood_pressure: "",
        physique: "",
        nourishment: "",
        consciousness: "",
        skin_condition: "",
        mucosa: "",
        head_and_neck_enlarged_lymph_nodes: "",
        underarm_enlarged_lymph_nodes: "",
        groin_enlarged_lymph_nodes: "",
        chest_including_heart_and_lung: "",
        abdomen_including_liver_and_spleen: "",
        limbs: "",
        tongue_image: "",
        pulse_pattern: "",
        diagnosis: "",
        other_diseases: "",
        tcm_sdac: "",
        tcm_sdac_tre: "",
        present_comorbidity_st: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_st: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_date: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_name: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_dose: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_start: "",
        present_comorbidity_pneumocystis_carinii_pneumonia_end: "",
        present_comorbidity_kaposi_sarcoma_st: "",
        present_comorbidity_kaposi_sarcoma_date: "",
        present_comorbidity_kaposi_sarcoma_name: "",
        present_comorbidity_kaposi_sarcoma_dose: "",
        present_comorbidity_kaposi_sarcoma_start: "",
        present_comorbidity_kaposi_sarcoma_end: "",
        present_comorbidity_concretion_st: "",
        present_comorbidity_concretion_date: "",
        present_comorbidity_concretion_name: "",
        present_comorbidity_concretion_dose: "",
        present_comorbidity_concretion_start: "",
        present_comorbidity_concretion_end: "",
        present_comorbidity_herpes_simplex_st: "",
        present_comorbidity_herpes_simplex_date: "",
        present_comorbidity_herpes_simplex_name: "",
        present_comorbidity_herpes_simplex_dose: "",
        present_comorbidity_herpes_simplex_start: "",
        present_comorbidity_herpes_simplex_end: "",
        present_comorbidity_cryptococcal_infection_st: "",
        present_comorbidity_cryptococcal_infection_date: "",
        present_comorbidity_cryptococcal_infection_name: "",
        present_comorbidity_cryptococcal_infection_dose: "",
        present_comorbidity_cryptococcal_infection_start: "",
        present_comorbidity_cryptococcal_infection_end: "",
        present_comorbidity_hepatitis_b_st: "",
        present_comorbidity_hepatitis_b_date: "",
        present_comorbidity_hepatitis_b_name: "",
        present_comorbidity_hepatitis_b_dose: "",
        present_comorbidity_hepatitis_b_start: "",
        present_comorbidity_hepatitis_b_end: "",
        present_comorbidity_hepatitis_c_st: "",
        present_comorbidity_hepatitis_c_date: "",
        present_comorbidity_hepatitis_c_name: "",
        present_comorbidity_hepatitis_c_dose: "",
        present_comorbidity_hepatitis_c_start: "",
        present_comorbidity_hepatitis_c_end: "",
        present_comorbidity_gonorrhoea_st: "",
        present_comorbidity_gonorrhoea_date: "",
        present_comorbidity_gonorrhoea_name: "",
        present_comorbidity_gonorrhoea_dose: "",
        present_comorbidity_gonorrhoea_start: "",
        present_comorbidity_gonorrhoea_end: "",
        present_comorbidity_cytomegalovirus_infection_st: "",
        present_comorbidity_cytomegalovirus_infection_date: "",
        present_comorbidity_cytomegalovirus_infection_name: "",
        present_comorbidity_cytomegalovirus_infection_dose: "",
        present_comorbidity_cytomegalovirus_infection_start: "",
        present_comorbidity_cytomegalovirus_infection_end: "",
        present_comorbidity_other_st: "",
        present_comorbidity_other_disname: "",
        present_comorbidity_other_date: "",
        present_comorbidity_other_name: "",
        present_comorbidity_other_dose: "",
        present_comorbidity_other_start: "",
        present_comorbidity_other_end: "",
        tcm_sdac_severity: "",
        pre_treatment_major_sign_weight: "",
        pre_treatment_m_fever: "",
        pre_treatment_m_cough: "",
        pre_treatment_m_fatigue: "",
        pre_treatment_m_anorexia: "",
        pre_treatment_m_diarrhea: "",
        pre_treatment_m_vomit: "",
        pre_treatment_s_shortofbreath: "",
        pre_treatment_s_spontaneous_perspiration: "",
        pre_treatment_s_night_sweat: "",
        pre_treatment_s_nausea: "",
        pre_treatment_s_alopecia: "",
        pre_treatment_s_headache: "",
        pre_treatment_s_thoracodynia: "",
        pre_treatment_s_celialgia: "",
        pre_treatment_s_ventosity: "",
        pre_treatment_s_myalgia: "",
        pre_treatment_s_arthralgia: "",
        pre_treatment_s_lumbago: "",
        pre_treatment_s_pruritus: "",
        pre_treatment_s_menoxenia: "",
        pre_treatment_major_sign_rash: "",
        pre_treatment_major_sign_mucosal_ulcer: "",
        pre_treatment_major_sign_stomatitis: "",
        pre_treatment_major_sign_herpes: "",
        pre_treatment_major_sign_kaposi_sarcoma: "",
        pre_treatment_major_sign_lymphadenopathy: "",
        pre_treatment_laboratory_examination_wbc: "",
        pre_treatment_laboratory_examination_wbcnum: "",
        pre_treatment_laboratory_examination_lyall: "",
        pre_treatment_laboratory_examination_lyallnum: "",
        pre_treatment_laboratory_examination_hb: "",
        pre_treatment_laboratory_examination_hbnum: "",
        pre_treatment_laboratory_examination_plat: "",
        pre_treatment_laboratory_examination_platnum: "",
        pre_treatment_laboratory_examination_urinalysis: "",
        pre_treatment_laboratory_examination_urinalysisnum: "",
        pre_treatment_laboratory_examination_stool_routine: "",
        pre_treatment_laboratory_examination_stool_routinenum: "",
        pre_treatment_laboratory_examination_cr: "",
        pre_treatment_laboratory_examination_crnum: "",
        pre_treatment_laboratory_examination_bun: "",
        pre_treatment_laboratory_examination_bunnum: "",
        pre_treatment_laboratory_examination_altnum: "",
        pre_treatment_laboratory_examination_alt: "",
        pre_treatment_laboratory_examination_astnum: "",
        pre_treatment_laboratory_examination_ast: "",
        pre_treatment_laboratory_examination_viral_loadnum: "",
        pre_treatment_laboratory_examination_viral_load: "",
        pre_treatment_laboratory_examination_cd4num: "",
        pre_treatment_laboratory_examination_cd4: "",
        pre_treatment_laboratory_examination_cd8num: "",
        pre_treatment_laboratory_examination_cd8: "",
        pre_treatment_laboratory_examination_cd4_cd8num: "",
        pre_treatment_laboratory_examination_cd4_cd8: "",
        pre_treatment_laboratory_examination_cd3num: "",
        pre_treatment_laboratory_examination_cd3: "",
        pre_treatment_laboratory_examination_ekgnum: "",
        pre_treatment_laboratory_examination_ekg: "",
        pre_treatment_laboratory_examination_xnum: "",
        pre_treatment_laboratory_examination_x: "",
        pre_treatment_laboratory_examination_othernum: "",
        pre_treatment_laboratory_examination_other: "",
        pre_treatment_total_score: "",
        pre_treatment_m_number_of_colds: "",
        pre_treatment_karolski_integral: "",
        pre_treatment_chief_suit_of_the_month: "",
        pre_treatment_tongue_image: "",
        pre_treatment_pulse_pattern: "",
        pre_treatment_tcm_sdac: "",
        pre_treatment_medicine: "",
        pre_treatment_physician_signature: "",
        pre_treatment_haaart_st: "",
        pre_treatment_haaart_date: "",
        pre_treatment_date: "",
        pro_1: "",
        pro_2: "",
        pro_3: "",
        pro_4: "",
        pro_5: "",
        pro_6: "",
        pro_7: "",
        pro_8: "",
        pro_9: "",
        pro_10: "",
        pro_11: "",
        pro_12: "",
        pro_13: "",
        pro_14: "",
        pro_15: "",
        pro_16: "",
        pro_17: "",
        pro_18: "",
        pro_19: "",
        pro_20: "",
        pro_21: "",
        pro_22: "",
        pro_23: "",
        pro_24: "",
        pro_25: "",
        pro_26: "",
        pro_27: "",
        pro_28: "",
        pro_29: "",
        pro_30: "",
        pro_31: "",
        pro_32: "",
        pro_33: "",
        pro_34: "",
        pro_35: "",
        pro_36: "",
        pro_37: "",
        pro_38: "",
        pro_39: "",
        pro_40: "",
        pro_41: "",
        pro_42: "",
        pro_physician_signature: "",
        pro_date: "",
        sczl_1: "",
        sczl_2: "",
        sczl_3: "",
        sczl_4: "",
        sczl_5: "",
        sczl_6: "",
        sczl_7: "",
        sczl_8: "",
        sczl_9: "",
        sczl_10: "",
        sczl_11: "",
        sczl_12: "",
        sczl_13: "",
        sczl_14: "",
        sczl_15: "",
        sczl_16: "",
        sczl_17: "",
        sczl_18: "",
        sczl_19: "",
        sczl_20: "",
        sczl_21: "",
        sczl_22: "",
        sczl_23: "",
        sczl_24: "",
        sczl_25: "",
        sczl_26: "",
        sczl_27: "",
        sczl_28: "",
        sczl_29: "",
        sczl_30: "",
        sczl_31: "",
        sczl_help_st: "",
        sczl_physician_signature: "",
        sczl_date: ""
      },
      //   ////////////////////////////////////////////////////////////
      border_style: 'none',
      pro:[],
      pros: {
        fvr_id: '',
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
        {flag: 2, name: 'pro_5', title: '您感觉比一般人容易出汗吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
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
        {flag: 2, name: 'pro_19', title: '您咽东西时感到疼痛吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_20', title: '您肚子疼吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_21', title: '您肚子胀吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 2, name: 'pro_22', title: '您肚子胀严重程度如何?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_23', title: '您有腹泻吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_24', title: '您腹泻严重程度如何?', content_1: '根本不重', content_2: '不重', content_3: '一般', content_4: '比较重', content_5: '极严重'},
        {flag: 1, name: 'pro_25', title: '您大便干燥吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_26', title: '您有恶心吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_27', title: '您有呕吐吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_28', title: '您感到腿脚麻木吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_29', title: '您心情愉快吗？', content_1: '非常愉快', content_2: '愉快', content_3: '一般', content_4: '不愉快', content_5: '极不愉快'},
        {flag: 1, name: 'pro_30', title: '您容易发火吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_31', title: '您感到忧虑吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 2, name: 'pro_32', title: '您在乎别人说您是艾滋病患者吗？', content_1: '根本不在乎', content_2: '有点在乎', content_3: '一般', content_4: '比较在乎', content_5: '极在乎'},
        {flag: 1, name: 'pro_33', title: '您有睡不着的情形吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_34', title: '您好忘事吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_35', title: '您吃东西有胃口吗?', content_1: '完全没有', content_2: '很少有', content_3: '有', content_4: '多数有', content_5: '几乎总有'},
        {flag: 1, name: 'pro_36', title: '您的饭量好吗?', content_1: '很好', content_2: '好', content_3: '一般', content_4: '不好', content_5: '很差'},
        {flag: 1, name: 'pro_37', title: '您生活能自理吗?', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 2, name: 'pro_38', title: '您能干点活吗?(指日常家务、工作等事务)', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 2, name: 'pro_39', title: '您能像以前那样持续干活做事情吗?', content_1: '完全能', content_2: '多数能', content_3: '一般', content_4: '很少能', content_5: '几乎不能'},
        {flag: 2, name: 'pro_40', title: '患病影响了您的性生活能力吗?(单身者可不回答)', content_1: '根本不是', content_2: '很少是', content_3: '一般', content_4: '有时是', content_5: '几乎总是'},
        {flag: 2, name: 'pro_41', title: '总的来说，您感觉身体状况大不如前吗?', content_1: '根本不是', content_2: '很少是', content_3: '一般', content_4: '有时是', content_5: '几乎总是'},
        {flag: 2, name: 'pro_42', title: '您对目前治疗的效果满意吗?(未治疗者不作答)', content_1: '根本不满意', content_2: '不满意', content_3: '一般', content_4: '满意', content_5: '很满意'},
      ],
      //   /////////////////////////////////////
      contents1: [
        {flag: 2, name: 'sczl_1', title: '(G1)您怎么评价您的生活质量?', content_1: '非常差', content_2: '差', content_3: '既不好也不差', content_4: '好', content_5: '很好'},
        {flag: 2, name: 'sczl_2', title: '(G4)您对自己的健康状况满意吗？', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_3', title: '(F14)您觉得疼痛在多大程度上妨碍您去做您要做的事情?', content_1: '一点也不妨碍', content_2: '有点妨碍', content_3: '有妨碍(一般)', content_4: '比较妨碍', content_5: '极妨碍'},
        {flag: 2, name: 'sczl_4', title: '(F50.1)您在多大程度上为HN感染所带来的身体不适所困扰?', content_1: '一点也不困扰', content_2: '有一点困扰', content_3: '有困扰(一般)', content_4: '比较困扰', content_5: '极困扰'},
        {flag: 2, name: 'sczl_5', title: '(F11.3)您对医疗服务的依赖程度如何?', content_1: '完全不依赖', content_2: '很少依赖', content_3: '有依赖(一般)', content_4: '比较依赖', content_5: '极依赖'},
        {flag: 2, name: 'sczl_6', title: '(F4.1)您热爱生活的程度如何?', content_1: '一点也不热爱', content_2: '有一点热爱', content_3: '热爱(一般)', content_4: '比较热爱', content_5: '极热爱'},
        {flag: 2, name: 'sczl_7', title: '(F24.2)您觉得您的生活有意义吗?', content_1: '完全没有意义', content_2: '有一点意义', content_3: '有意义(一般)', content_4: '比较有意义', content_5: '极有意义'},
        {flag: 2, name: 'sczl_8', title: '(F52.2)你因为别人指青你是HIV患者而困扰吗?', content_1: '完全没有', content_2: '有一点', content_3: '有(一般)', content_4: '比较大', content_5: '极大'},
        {flag: 2, name: 'sczl_9', title: '(F53.4)您对自己的未来感到恐惧吗?', content_1: '完全不', content_2: '有一点', content_3: '有(一般)', content_4: '比较大', content_5: '极大'},
        {flag: 2, name: 'sczl_10', title: '(F54.1)您对死亡的担忧程度如何?', content_1: '完全不害怕', content_2: '有一点害怕', content_3: '害怕(一般)', content_4: '比较害怕', content_5: '极害怕'},
        {flag: 2, name: 'sczl_11', title: '(F5.3)您能集中注意力的程度如何?', content_1: '根本不能', content_2: '很少能', content_3: '能(一般)', content_4: '比较能', content_5: '极能'},
        {flag: 2, name: 'sczl_12', title: '(F16.1)日常生活中您的安全感如何?', content_1: '根本不安全', content_2: '很少安全', content_3: '安全(一般)', content_4: '比较安全', content_5: '极安全'},
        {flag: 1, name: 'sczl_13', title: '(F22.1)您周围的环境好吗?', content_1: '根本不好', content_2: '很少好', content_3: '一般', content_4: '比较好', content_5: '极好'},
        {flag: 2, name: 'sczl_14', title: '(F2.1)您在日常生活中您的精力充沛吗?', content_1: '完全没有', content_2: '有一点', content_3: '有（一般）', content_4: '多数有', content_5: '完全有'},
        {flag: 2, name: 'sczl_15', title: '(F7.1)您能接受您的体型吗?', content_1: '完全不能', content_2: '有一点接点', content_3: '基本能接受', content_4: '大部分能接受', content_5: '完全能接受'},
        {flag: 2, name: 'sczl_16', title: '(F18.1)您的钱能够满足您的需求吗?', content_1: '根本不能', content_2: '很少能', content_3: '能（一般）', content_4: '多数能', content_5: '完全能'},
        {flag: 2, name: 'sczl_17', title: '(F51.1)您感觉在多大程度上能被熟人所接受或认可?', content_1: '完全不能', content_2: '很少能', content_3: '基本能', content_4: '多数能', content_5: '完全能'},
        {flag: 2, name: 'sczl_18', title: '(F20.1)您日常生活中容易得到所需要的信息吗?', content_1: '完全不容易', content_2: '偶尔容易', content_3: '一般', content_4: '多数容易', content_5: '极容易'},
        {flag: 2, name: 'sczl_19', title: '(F21.1)您进行休闲活动的机会有多少?', content_1: '根本没机会', content_2: '很少有机会', content_3: '有机会（一般）', content_4: '多数有机会', content_5: '完全有机会'},
        {flag: 2, name: 'sczl_20', title: '(F9.1)您的身体活动能力怎样?', content_1: '非常差', content_2: '差', content_3: '既不好也不差', content_4: '好', content_5: '很好'},
        {flag: 2, name: 'sczl_21', title: '(F3.3)您对自己的睡眠满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_22', title: '(F10.3)你对自己处理日常事情的能力满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_23', title: '(F12.4)您对自己工作的能力满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_24', title: '(F6.3)您对自己满意吗?', content_1: '一点也不满意', content_2: '有一点满意', content_3: '既非满意也非不满意', content_4: '比较满意', content_5: '极满意'},
        {flag: 2, name: 'sczl_25', title: '(F13.3)您对自己的人际关系满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_26', title: '(F15.3)您对自己的性生活满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_27', title: '(F14.4)您对从朋友那得到的帮助满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_28', title: '(F17.3)您对自己的居住环境满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_29', title: '(F19.3)您对得到卫生保健服务的方便程度满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_30', title: '(F23.3)您对自己的交通状况满意吗?', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_31', title: '(F8.1)您经常有消极情绪吗？(如情绪低落，绝望、焦虑、压抑)', content_1: '从来没有', content_2: '很少有', content_3: '时有时无', content_4: '经常有', content_5: '总是有'},
      ],
      sczl: [],
      sczls: {
        fvr_id: '',
        sczl_1: '',
        sczl_2: '',
        sczl_3: '',
        sczl_4: '',
        sczl_5: '',
        sczl_6: '',
        sczl_7: '',
        sczl_8: '',
        sczl_9: '',
        sczl_10: '',
        sczl_11: '',
        sczl_12: '',
        sczl_13: '',
        sczl_14: '',
        sczl_15: '',
        sczl_16: '',
        sczl_17: '',
        sczl_18: '',
        sczl_19: '',
        sczl_20: '',
        sczl_21: '',
        sczl_22: '',
        sczl_23: '',
        sczl_24: '',
        sczl_25: '',
        sczl_26: '',
        sczl_27: '',
        sczl_28: '',
        sczl_29: '',
        sczl_30: '',
        sczl_31: '',
        sczl_help_st: '',
        sczl_physician_signature: '',
        sczl_date: '',
      },
      adminuser1:{
        name:""
      },
      //   ////////////////////////////////////////////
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
      //
      //   复诊表开始
      agrformData: [],
      //
      contents_informed: {
        fvr_id: '',
        patient_signature: '',
        patient_signature_date: '',
        physician_signature: '',
        physician_signature_date: ''
      }
    }
  },
  mounted() {
    this.priotheridc.idc =this.$store.getters.getpatientfivusepri.id;
    this.patientidc = this.priotheridc.idc
    this.queryPatient()
  },
  methods: {
    async queryPatient() {
      if(this.patientidc==='') {
        return ;
      }
      await this.$request.get("/patientfvr/pribyidc/" + this.patientidc).then(res => {
        this.formData = res.data[0];
        // console.log(this.formData)
      })
      this.$request.get("/patientagr/pribyidc/" + this.patientidc).then(res => {
        this.agrformData = res.data;

      })

      await this.fiv(this.formData.fvr_id);
      await this.pro_(this.formData.fvr_id);
      await this.sczl_chu(this.formData.fvr_id);
      this.informed_created(this.formData.fvr_id)
    },
    //   /////////////////////////////////////////////////
    content_judge(value) {
      return value === null || value === '';
    },
    async pro_(id) {
      this.adminuser.name = this.$store.getters.getadminuser;
      this.pros.fvr_id=id;
      this.pros.pro_physician_signature=this.adminuser.name;

      await this.$request.get("/patientfvr/fvr_select_fvr_id/" + this.pros.fvr_id)
          .then((res) => {
            for(let key in this.pros) {
              if(!this.content_judge(res.data[key])) {
                this.pros[key]=res.data[key]
              }
            }
          })

      for (let i = 0; i < 42; i++) {
        this.pro[i]=this.pros[`pro_${i + 1}`];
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
    //   /////////////////////////////////////////////////////

    //判断是否为空为null
    content_judge1(value) {
      return value === null || value === '';
    },

    async sczl_chu(id) {
      this.sczls.sczl_physician_signature = this.adminuser.name;

      this.sczls.fvr_id=id;

      await this.$request.get("/patientfvr/fvr_select_fvr_id/" + this.sczls.fvr_id)
          .then((res) => {
            for(let key in this.sczls) {
              if(!this.content_judge1(res.data[key])) {
                this.sczls[key]=res.data[key]
              }
            }
          })

      for (let i = 0; i < 31; i++) {
        this.sczl[i]=this.sczls[`sczl_${i + 1}`];
      }

      for(let i = 0; i < 31; i ++) {
        if(!this.content_judge(this.sczls[`sczl_${i + 1}`])) {
          for(let j = 1; j <= 5; j ++) {
            if(this.sczls[`sczl_${i + 1}`] === this.contents1[i][`content_${j}`]) {
              document.getElementById(`${this.contents1[i].name}`+j.toString()).checked=true;
            }
          }
        }
      }
    },

    //   /////////////////////////////////////////////////
    content_judge_fiv(value) {
      return value === null || value === '';
    },

    //初始化
    init_fiv() {

      this.adminuser.name = this.$store.getters.getadminuser;
      // this.tcm_sdac_click("TCM_sdac_option1");
      // // document.getElementById('TCM_sdac_other').style.display='none';
      // // document.getElementById('TCM_sdac_other').style.display='none';

      if(this.patientfvr.created_by === '') {
        this.patientfvr.created_by=this.adminuser.name;
      }
    },


    async fiv(id) {
      this.patientfvr.fvr_id=id
      this.init_fiv();

      this.create_flag=1;
      await this.$request.get("/patientfvr/fvr_select_fvr_id/" + this.patientfvr.fvr_id)
          .then((res) => {
            for(let key in this.patientfvr) {
              if(!this.content_judge_fiv(res.data[key])) {
                this.patientfvr[key]=res.data[key]
              }
            }
          })
    },
    ////////////////////////////////////////////
    /*复诊积分表*/
    // 返回当前日期（格式：yyyy-mm-dd）
    agrgetCurrentDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = (today.getMonth() + 1).toString().padStart(2, '0'); // 月份从 0 开始，需要加 1 并补充 0
      const dd = today.getDate().toString().padStart(2, '0'); // 补充 0
      return `${yyyy}-${mm}-${dd}`;
    },
    // 当选择"否"时，清空时间输入框
    agrclearTimeIfNo(value) {
      if (value === 'no') {
        this. agrformData.pre_treatment_HAAART_date = '';  // 清空时间值
      }
    },
    // 当选择"否"时，清空时间输入框
    agrclearfalls_st(value) {
      if (value === 'no') {
        this. agrformData.pre_treatment_HAAART_date = '';  // 清空
      }
    },
    agrcleardeath_st(value) {
      if (value === 'no') {
        this. agrformData.pre_treatment_HAAART_date = '';  // 清空
      }
    },
    agrsubmitForm(){

    },
    //   //////////////////////////////
    async informed_created(id) {
      this.contents_informed.fvr_id=id

      await this.$request.get("/informedConsent/informed_consent_fvr_id/" + this.contents_informed.fvr_id)
          .then((res) => {
            console.log(res);
            for(let key in this.contents_informed) {
              if(!this.content_judge(res.data[key])) {
                this.contents_informed[key]=res.data[key]
              }
            }
          })
    }
  }

}
</script>
<style scoped>
.title_pro{
//width: 1200px;
  margin-left: 30px;
  height: 50px;
}
.title_pro_l{
  display: inline-block;
  width: 300px;
  height: 60px;
  background-color: #928d8a;
}
.title_pro_r{
  top:15%;
  margin-right: 15px;
}

.ceil_28_30_1 {
  width: 28%;
  height: 35px;
  padding-left:10px;
  padding-right: 10px;
  background-color: #928d8a;
  border: none;
  box-sizing: border-box;
}
.ceil_28_30_2 {
  width: 28%;
  height: 35px;
  padding-left:10px;
  padding-right: 10px;
  background-color: #928d8a;
  border: none;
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
  border: none;
  box-sizing: border-box;
}
.ceil_14_30_2 {
  width: 14%;
  height: 35px;
  padding-left:10px;
  border: none;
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
  background-color: #928d8a;
  border: none;
  box-sizing: border-box;
}
.ceil_28_50_2 {
  width: 28%;
  height: 60px;
  padding-left:10px;
  padding-right: 10px;
  background-color: #928d8a;
  border: none;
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
  border: none;
  box-sizing: border-box;
}
.ceil_14_50_2 {
  width: 14%;
  height: 60px;
  padding-left:10px;
  border: none;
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
.ceil_33_30_1 {
  width: 33%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_34_30_1 {
  width: 34%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_33_30_1 input {
  border: 0;
  outline: none;
}
.ceil_34_30_1 input {
  border: 0;
  outline: none;
}
.ceil_33_30_2 {
  width: 33%;
  height: 35px;
  padding-left: 10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_34_30_2 {
  width: 34%;
  height: 35px;
  padding-left: 10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_33_30_2 input {
  border: 0;
  outline: none;
}
.ceil_34_30_2 input {
  border: 0;
  outline: none;
}
.ceil_67_30_1 {
  width: 67%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_67_30_1 input {
  border: 0;
  outline: none;
}
.ceil_100_50_1 {
  width: 100%;
  height: 70px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_100_50_2 {
  width: 100%;
  height: 70px;
  padding-left: 10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_100_50_1 textarea {
  width: 98%;
  height: 90%;
  border: 0;
  outline: none;
  resize: none;
}
.ceil_100_50_2 textarea {
  width: 100%;
  height: 90%;
  border: 0;
  outline: none;
  resize: none;
  box-sizing: border-box;
}
.ceil_100_30_1 {
  width: 100%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_100_30_2 {
  width: 100%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_100_30_1 input {
  border: 0;
  outline: none;
}
.ceil_100_30_2 input {
  border: 0;
  outline: none;
}
.ceil_50_30_2 {
  width: 50%;
  height: 35px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_50_30_2 input {
  border: 0;
  outline: none;
}
.ceil_100_240_1 {
  width: 100%;
  height: 300px;
  padding-left:10px;
  border: 1px solid #aab5b4;
  box-sizing: border-box;
}
.ceil_100_240_1 input {
  border: 0;
  outline: none;
}

div {
  font-size: 15px;
}

input{
  outline: none;
  border: none;
}

input[type="checkbox"] {
  display: none;
}

input[type="checkbox"] + label {
  display: inline-block;
  margin-top: 5px;
  width: 10px;
  height: 10px;
  border: 2px solid  #aab5b4;
  background-color: white;
  cursor: pointer;
  border-radius: 0; /* 设置为正方形 */
  position: relative;
}

input[type="checkbox"]:checked + label::after {
  content: '✔';
  width: 10px;
  height: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -100%);
}


/*隐藏原始单选框*/
input[type="radio"] {
  display: none;
}

/* 自定义单选框外观 */
input[type="radio"] + label {
  display: inline-block;
  margin-top: 5px;
  width: 10px;
  height: 10px;
  border: 2px solid  #aab5b4;
  background-color: white;
  cursor: pointer;
  border-radius: 0; /* 设置为正方形 */
  position: relative;
}

/* 单选框被选中时的样式 */
input[type="radio"]:checked + label::after {
  content: '✔';
  width: 10px;
  height: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -100%);
}

@page {

  size: auto;
  margin-top: 15mm;
  margin-bottom: 15mm;
}

</style>