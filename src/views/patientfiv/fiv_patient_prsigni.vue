<template>
  <div>
    <div style="margin-bottom: 20px">
      <span style="text-align: center; color: #5a4a2f;margin-left: 60px;font-size: 18px">治疗前症状体征积分及实验室检查</span>

      <span style="margin-left: 100px">体重：</span>
      <input v-model="formData.pre_treatment_major_sign_weight" style="width: 30px;height: 20px;margin-right: 5px">Kg

      <span style="margin-left: 20px">中医辨证分型: {{ formData.tcm_sdac }}</span>

      <!-- 下拉框选择病证的轻重 -->
      <span>
      <select v-model="formData.tcm_sdac_severity" @change="giveValue()" style="border-radius: 5px;margin-left: 4px" >
        <option value="轻">轻</option>
        <option value="重">中</option>
        <option value="重">重</option>
      </select>
    </span>
    </div>


    <table border="1" style="width: 90%; margin: auto; border-collapse: collapse; text-align: center; background-color: #f8f4eb;">
      <thead>
      <tr>
        <th >主要症状积分</th>
        <th style="width: 200px;">0分</th>
        <th style="width: 200px;">2分</th>
        <th style="width: 200px;">4分</th>
        <th style="width: 200px;">6分</th>
      </tr>


      </thead>
      <tbody>
      <tr>
        <td>发热</td>
        <td><input name="pre_treatment_m_fever" type="radio" value="0" v-model="formData.pre_treatment_m_fever" /></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="2" v-model="formData.pre_treatment_m_fever" /></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="4" v-model="formData.pre_treatment_m_fever" /></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="6" v-model="formData.pre_treatment_m_fever" /></td>
      </tr>
      <tr>
        <td>咳嗽</td>
        <td><input name="pre_treatment_m_cough" type="radio" value="0" v-model="formData.pre_treatment_m_cough" /></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="2" v-model="formData.pre_treatment_m_cough" /></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="4" v-model="formData.pre_treatment_m_cough" /></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="6" v-model="formData.pre_treatment_m_cough" /></td>
      </tr>
      <tr>
        <td>乏力</td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="0" v-model="formData.pre_treatment_m_fatigue" /></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="2" v-model="formData.pre_treatment_m_fatigue" /></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="4" v-model="formData.pre_treatment_m_fatigue" /></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="6" v-model="formData.pre_treatment_m_fatigue" /></td>
      </tr>
      <tr>
        <td>纳呆</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_m_anorexia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_m_anorexia" /></td>
        <td><input type="radio" value="4" v-model="formData.pre_treatment_m_anorexia" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_m_anorexia" /></td>
      </tr>
      <tr>
        <td>腹泻</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_m_diarrhea" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_m_diarrhea" /></td>
        <td><input type="radio" value="4" v-model="formData.pre_treatment_m_diarrhea" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_m_diarrhea" /></td>
      </tr>
      <tr>
        <td>呕吐</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_m_vomit" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_m_vomit" /></td>
        <td><input type="radio" value="4" v-model="formData.pre_treatment_m_vomit" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_m_vomit" /></td>
      </tr>
      <tr>
        <th>次要症状积分</th>
        <th>0分</th>
        <th>1分</th>
        <th>2分</th>
        <th>3分</th>
      </tr>
      <tr>
        <td>气短(胸闷)</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_shortofbreath" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_shortofbreath" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_shortofbreath" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_shortofbreath" /></td>
      </tr>
      <tr>
        <td>自汗</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_spontaneous_perspiration" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_spontaneous_perspiration" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_spontaneous_perspiration" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_spontaneous_perspiration" /></td>
      </tr>
      <tr>
        <td>盗汗</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_night_sweat" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_night_sweat" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_night_sweat" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_night_sweat" /></td>
      </tr>
      <tr>
        <td>恶心</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_nausea" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_nausea" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_nausea" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_nausea" /></td>
      </tr>
      <tr>
        <td>脱发</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_alopecia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_alopecia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_alopecia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_alopecia" /></td>
      </tr>
      <tr>
        <td>头痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_headache" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_headache" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_headache" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_headache" /></td>
      </tr>
      <tr>
        <td>胸痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_thoracodynia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_thoracodynia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_thoracodynia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_thoracodynia" /></td>
      </tr>
      <tr>
        <td>腹痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_celialgia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_celialgia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_celialgia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_celialgia" /></td>
      </tr>
      <tr>
        <td>腹胀</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_ventosity" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_ventosity" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_ventosity" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_ventosity" /></td>
      </tr>
      <tr>
        <td>肌肉痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_myalgia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_myalgia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_myalgia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_myalgia" /></td>
      </tr>
      <tr>
        <td>关节痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_arthralgia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_arthralgia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_arthralgia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_arthralgia" /></td>
      </tr>
      <tr>
        <td>腰痛</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_lumbago" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_lumbago" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_lumbago" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_lumbago" /></td>
      </tr>
      <tr>
        <td>皮肤瘙痒</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_pruritus" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_pruritus" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_pruritus" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_pruritus" /></td>
      </tr>
      <tr>
        <td>月经失常</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_s_menoxenia" /></td>
        <td><input type="radio" value="1" v-model="formData.pre_treatment_s_menoxenia" /></td>
        <td><input type="radio" value="2" v-model="formData.pre_treatment_s_menoxenia" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_s_menoxenia" /></td>
      </tr>

      <tr>
        <th>主要体征积分</th>
        <th>0分</th>
        <th>3分</th>
        <th>6分</th>
        <th>9分</th>
      </tr>
      <tr>
        <td>皮疹</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_rash" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_rash" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_rash" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_rash" /></td>
      </tr>
      <tr>
        <td>黏膜溃疡</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_mucosal_ulcer" /></td>
      </tr>
      <tr>
        <td>口糜</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_stomatitis" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_stomatitis" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_stomatitis" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_stomatitis" /></td>
      </tr>
      <tr>
        <td>疱疹</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_herpes" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_herpes" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_herpes" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_herpes" /></td>
      </tr>
      <tr>
        <td>卡西波肉瘤</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_kaposi_sarcoma" /></td>
      </tr>
      <tr>
        <td>淋巴结肿大</td>
        <td><input type="radio" value="0" v-model="formData.pre_treatment_major_sign_lymphadenopathy" /></td>
        <td><input type="radio" value="3" v-model="formData.pre_treatment_major_sign_lymphadenopathy" /></td>
        <td><input type="radio" value="6" v-model="formData.pre_treatment_major_sign_lymphadenopathy" /></td>
        <td><input type="radio" value="9" v-model="formData.pre_treatment_major_sign_lymphadenopathy" /></td>
      </tr>
      <tr>
        <th colspan="4" >实验室检查</th>
        <th rowspan="2">临床意义</th>
      </tr>
      <tr>
        <th colspan="2">项目</th>
        <th>数值</th>
        <th>单位</th>
      </tr>
      <tr>
        <td colspan="2">WBC</td>
        <td>
          <input v-model="formData.pre_treatment_laboratory_examination_wbcnum">
        </td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input name="WBC" type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_wbc" /> 正常</label>
          <label><input name="WBC" type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_wbc" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Ly总数</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_lyallnum"></td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_lyall" /> 正常</label>
          <label><input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_lyall" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Hb</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_hbnum"></td>
        <td>g/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_hb" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_hb" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Plat</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_platnum"></td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_plat" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_plat" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">尿常规</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_urinalysisnum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_urinalysis" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_urinalysis" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">便常规</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_stool_routinenum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_stool_routine" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_stool_routine" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Cr</td>

        <td><input v-model="formData.pre_treatment_laboratory_examination_crnum"></td>
        <td>μmol/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cr" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cr" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Bun</td>

        <td><input v-model="formData.pre_treatment_laboratory_examination_bunnum"></td>
        <td>mmol</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_bun" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_bun" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">ALT</td>

        <td><input v-model="formData.pre_treatment_laboratory_examination_altnum"></td>
        <td>IU/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_alt" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_alt" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">AST</td>

        <td><input v-model="formData.pre_treatment_laboratory_examination_astnum"></td>
        <td>IU/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_ast"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_ast"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">病毒载量</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_viral_loadnum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_viral_load"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_viral_load"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD4</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_cd4num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd4"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd4"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD8</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_cd8num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd8"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd8"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD4/CD8</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_cd4_cd8num"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd4_cd8"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd4_cd8"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD3</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_cd3num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_cd3"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_cd3"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">EKG</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_ekgnum"></td>
        <td ></td>
        <td >
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_ekg"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_ekg"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">X线</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_xnum"></td>
        <td ></td>
        <td >
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_x"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_x"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">其他检查</td>
        <td><input v-model="formData.pre_treatment_laboratory_examination_othernum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.pre_treatment_laboratory_examination_other" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.pre_treatment_laboratory_examination_other" /> 异常</label>
        </td>
      </tr>
      <tr>
        <th>总积分</th>
        <td colspan="4">
          <input v-model="formData.pre_treatment_total_score" style="float: left;width: 80px">
        </td>
      </tr>
      <tr>
        <th>本月主诉</th>
        <td colspan="7">
          <input v-model="formData.cardinal_symptom" style="width:95%;height: 40px">
        </td>
      </tr>
      <tr style="border: none;">
        <td colspan="8" style="padding: 0; border: none;">
          <div style="display: flex; align-items: center;margin-top: 10px;margin-bottom: 10px">
            <span style="margin-left: 10px;width: 150px;">本月感冒次数：</span>
            <input style="display: inline-block;width: 50px" v-model="formData.pre_treatment_m_number_of_colds">
            <span style="margin-left: 10px">次</span>
            <span style="display: inline-block;margin-left: 450px" >卡洛夫斯基积分：</span>
            <input style="display: inline-block;width: 50px;" v-model="formData.pre_treatment_karolski_integral">
          </div>
        </td>
      </tr>
      <tr>
        <td colspan="5">
          <div style="padding: 0;"> <!-- 去除内部的默认间距 -->
            <div style="text-align: left;">中医辨证分型:</div> <!-- 标题左对齐 -->
            <ul style="list-style-type: none; padding: 0; margin: 0;margin-left: 10px"> <!-- 去除ul默认的列表样式和间距 -->

              <li style="display: flex; align-items: center;">
                热毒内蕴证
                <input
                    type="radio"
                    value="热毒内蕴证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;" />
              </li>
              <li style="display: flex; align-items: center;">
                肝郁气滞证
                <input
                    type="radio"
                    value="肝郁气滞证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;"/>
              </li>
              <li style="display: flex; align-items: center;">
                肺脾两虚证
                <input
                    type="radio"
                    value="肺脾两虚证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;"/>
              </li>
              <li style="display: flex; align-items: center;">
                气虚血瘀证
                <input
                    type="radio"
                    value="气虚血瘀证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;"/>
              </li>
              <li style="display: flex; align-items: center;">
                阴虚内热证
                <input
                    type="radio"
                    value="阴虚内热证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;" />
              </li>
              <li style="display: flex; align-items: center;">
                气阴两虚证
                <input
                    type="radio"
                    value="气阴两虚证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;" />
              </li>
              <li style="display: flex; align-items: center;">
                脾肾阳虚证
                <input
                    type="radio"
                    value="脾肾阳虚证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;margin-bottom: 5px;" />
              </li>
              <li style="display: flex; align-items: center;">
                寒热错杂证
                <input
                    type="radio"
                    value="寒热错杂证"
                    v-model="formData.tcm_sdac"
                    @change="sepre_treatment_TCM_sdacm();giveValue();"
                    style="margin-left: 10px;" />
              </li>
              <li style="display: flex; align-items: center;">
                其他型
                <input
                    type="radio"
                    value="其他型"
                    v-model="formData.pre_treatment_tcm_sdacother"
                    @change="sepre_treatment_TCM_sdacother()"
                    style="margin-left: 10px;"/>
                <!-- 自定义文本输入框，取消注释可以启用 -->
                <input
                    id="otherType"
                    type="text"
                    v-model="formData.tcm_sdac"
                    style="border: 2px solid  #aab5b4; margin-left: 10px;"
                    placeholder="请输入内容" />
              </li>
            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td colspan="3" style="text-align: left;"> <!-- 药物部分紧靠左边 -->
          <span>药物：</span>
          <input type="text" v-model="formData.aids_medication_history_drug_name" style="width: 90%">
        </td>
        <td rowspan="2" style="background-color: #f8f4eb">
          日期
        </td>
        <td rowspan="2" style="background-color: #f8f4eb">
          <input type="date" id="dateInput" v-model="formData.pre_treatment_date">
        </td>
      </tr>
      <tr>
        <td colspan="6">
          <div style="float: left">
            <span>同时服用HAART:</span>

            <!-- “是”单选框 -->
            <label>
              是
              <input name="同时服用HAART" type="radio" v-model="formData.aids_medication_history_whether" value="是" @change="clearTimeIfNo('yes')">
            </label>

            <!-- “否”单选框 -->
            <label>
              否
              <input name="同时服用HAART" type="radio" v-model="formData.aids_medication_history_whether" value="否" @change="clearTimeIfNo('no')">
            </label>

            <span>时间</span>

            <!-- 当选择 "是" 时，显示文本输入框 -->
            <input
                v-if="formData.aids_medication_history_whether === '是'"
                v-model="formData.aids_medication_history_drug_date"
                placeholder="请输入时间"
                type="date"
                id="dateInput"
                style="margin-left: 5px"
            />
          </div>
        </td>
      </tr>
      <tr>
        <td colspan="6" style="text-align: left">医师签名<input style="display: inline-block;margin-left: 10px" v-model="formData.pre_treatment_physician_signature"></td>

      </tr>
      </tbody>
    </table>
    <div style="text-align: center; margin-top: 20px;">
      <button @click="submitForm" style="padding: 10px 20px; background-color: #5a4a2f; color: white; border: none; cursor: pointer;">提交</button>
    </div>
  </div>
</template>

<script>

export default {
  data() {
    return {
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
    };
  },
  mounted() {
    // 设置默认日期为当前日期
    document.getElementById('dateInput').value = new Date().toISOString().split('T')[0];

    this.formData.pre_treatment_physician_signature =this.$store.getters.getadminuser;

    // 在第二个页面中获取并显示当前病人的id
    // 通过 Vuex 获取当前病人的 ID
    this.formData.fvr_id = this.$store.getters.getpatientfivuse?.id ?? null; // 使用可选链确保获取 id，若为 null 则赋值为 null

    // 如果 fvr_id 为 null，则提示并停止后续操作
    if (this.formData.fvr_id === null) {
      return; // 提前中断后续代码执行
    }

    // 先利用上一个页面拿到的id进行查询，判断是为第一次录入还是进行数据的查看，如果是数据查看数据会自动显示
    this.$request.get("/patientfvr/checkcur/" + this.formData.fvr_id).then(res => {

      if (res.data.length === 0) {
        this.formData.pre_treatment_physician_signature =this.$store.getters.getadminuser;
        this.formData.tcm_sdac_severity="轻";
        this.formData.pre_treatment_date =this.getCurrentDate();
        this.giveValue();
      }else{
        this.formData=res.data[0];// 将查询到的数据赋值给 formData
        this.formData.pre_treatment_physician_signature =this.$store.getters.getadminuser;
        this.formData.tcm_sdac_severity="轻";
        this.formData.pre_treatment_date =this.getCurrentDate();
        if(this.formData.pre_treatment_total_score==null){
          this.giveValue();
        }
      }
      // this.formData=res.data[0];// 将查询到的数据赋值给 formData
    }).catch(error => {
      // 捕获请求错误
      console.error("查询请求失败:", error);
    });


  },

  methods: {
    // 返回当前日期（格式：yyyy-mm-dd）
    getCurrentDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = (today.getMonth() + 1).toString().padStart(2, '0'); // 月份从 0 开始，需要加 1 并补充 0
      const dd = today.getDate().toString().padStart(2, '0'); // 补充 0
      return `${yyyy}-${mm}-${dd}`;
    },
    // 当选择"否"时，清空时间输入框
    clearTimeIfNo(value) {
      if (value === 'no') {
        this.formData.pre_treatment_haaart_date = '';  // 清空时间值
      }
    },
    submitForm(){
      this.$request.post('/patientfvr/prsignichange', this.formData).then(res => {
        if (res.code === '200') {
          this.$message.success("病人信息提交成功")
        } else {
          this.$message.error(res.msg)
        }
      })
    }
    ,
    sepre_treatment_TCM_sdacother(){
      this.formData.tcm_sdac="";
    },
    sepre_treatment_TCM_sdacm(){
      this.formData.pre_treatment_tcm_sdacother="";
    },
    // 初始化后根据病证证型和严重程度来赋值
    // 用户选择下拉项后调用的方法
    giveValue() {
      // 在这里写你需要执行的逻辑
      if(this.formData.tcm_sdac==="热毒内蕴证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='6';//发热
          this.formData.pre_treatment_m_cough='6';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='4';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='3';//自汗
          this.formData.pre_treatment_s_night_sweat='3';//盗汗
          this.formData.pre_treatment_s_nausea='2';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='2';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='2';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='3';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='3';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='3';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.pre_treatment_total_score='48';
          this.formData.pre_treatment_karolski_integral='60';

        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='4';//发热
          this.formData.pre_treatment_m_cough='4';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='2';//自汗
          this.formData.pre_treatment_s_night_sweat='2';//盗汗
          this.formData.pre_treatment_s_nausea='1';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='1';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='1';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='3';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='3';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='3';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.pre_treatment_total_score='33';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='2';//发热
          this.formData.pre_treatment_m_cough='2';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='1';//自汗
          this.formData.pre_treatment_s_night_sweat='1';//盗汗
          this.formData.pre_treatment_s_nausea='1';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='1';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='1';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='3';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.pre_treatment_total_score='19';
          this.formData.pre_treatment_karolski_integral='90';
        }

      }
      if(this.formData.tcm_sdac==="肝郁气滞证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='6';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='3';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='3';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='9';//淋巴结肿大
          this.formData.pre_treatment_total_score='36';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='4';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='2';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='2';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='6';//淋巴结肿大
          this.formData.pre_treatment_total_score='24';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='1';//胸痛
          this.formData.pre_treatment_s_celialgia='1';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.pre_treatment_total_score='12';
          this.formData.pre_treatment_karolski_integral='90';
        }

      }
      if(this.formData.tcm_sdac==="肺脾两虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='6';//腹泻
          this.formData.pre_treatment_m_vomit='4';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='3';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='3';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='3';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='31';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='4';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='2';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='2';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='20';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='2';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='1';//胸痛
          this.formData.pre_treatment_s_celialgia='1';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='9';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="气虚血瘀证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='6';//腹泻
          this.formData.pre_treatment_m_vomit='3';//呕吐
          this.formData.pre_treatment_s_shortofbreath='3';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='3';//自汗
          this.formData.pre_treatment_s_night_sweat='3';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='3';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='36';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='4';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='2';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='2';//自汗
          this.formData.pre_treatment_s_night_sweat='2';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='2';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='24';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='2';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='1';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='1';//自汗
          this.formData.pre_treatment_s_night_sweat='1';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='1';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='11';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="阴虚内热证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='6';//发热
          this.formData.pre_treatment_m_cough='6';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='3';//呕吐
          this.formData.pre_treatment_s_shortofbreath='3';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='3';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='39';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='4';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='4';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='2';//自汗
          this.formData.pre_treatment_s_night_sweat='2';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='2';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='26';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='2';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='2';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='1';//自汗
          this.formData.pre_treatment_s_night_sweat='1';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='1';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='12';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="气阴两虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='6';//发热
          this.formData.pre_treatment_m_cough='6';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='3';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='3';//自汗
          this.formData.pre_treatment_s_night_sweat='3';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='33';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='4';//发热
          this.formData.pre_treatment_m_cough='4';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='2';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='2';//自汗
          this.formData.pre_treatment_s_night_sweat='2';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='22';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='2';//发热
          this.formData.pre_treatment_m_cough='2';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='0';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='1';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='1';//自汗
          this.formData.pre_treatment_s_night_sweat='1';//盗汗
          this.formData.pre_treatment_s_nausea='0';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='0';//腹痛
          this.formData.pre_treatment_s_ventosity='0';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='11';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="脾肾阳虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='6';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='3';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='3';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='3';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='30';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='4';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='2';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='2';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='2';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='20';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='2';//腹泻
          this.formData.pre_treatment_m_vomit='0';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='1';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='1';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='1';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='0';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='0';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='10';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="寒热错杂证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='6';//乏力
          this.formData.pre_treatment_m_anorexia='6';//纳呆
          this.formData.pre_treatment_m_diarrhea='6';//腹泻
          this.formData.pre_treatment_m_vomit='6';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='3';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='3';//腹痛
          this.formData.pre_treatment_s_ventosity='3';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='3';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='9';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='9';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='51';
          this.formData.pre_treatment_karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='4';//乏力
          this.formData.pre_treatment_m_anorexia='4';//纳呆
          this.formData.pre_treatment_m_diarrhea='4';//腹泻
          this.formData.pre_treatment_m_vomit='4';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='2';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='2';//腹痛
          this.formData.pre_treatment_s_ventosity='2';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='6';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='6';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='34';
          this.formData.pre_treatment_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.pre_treatment_m_fever='0';//发热
          this.formData.pre_treatment_m_cough='0';//咳嗽
          this.formData.pre_treatment_m_fatigue='2';//乏力
          this.formData.pre_treatment_m_anorexia='2';//纳呆
          this.formData.pre_treatment_m_diarrhea='2';//腹泻
          this.formData.pre_treatment_m_vomit='2';//呕吐
          this.formData.pre_treatment_s_shortofbreath='0';//气短（胸闷）
          this.formData.pre_treatment_s_spontaneous_perspiration='0';//自汗
          this.formData.pre_treatment_s_night_sweat='0';//盗汗
          this.formData.pre_treatment_s_nausea='1';//恶心
          this.formData.pre_treatment_s_alopecia='0';//脱发
          this.formData.pre_treatment_s_headache='0';//头痛
          this.formData.pre_treatment_s_thoracodynia='0';//胸痛
          this.formData.pre_treatment_s_celialgia='1';//腹痛
          this.formData.pre_treatment_s_ventosity='1';//腹胀
          this.formData.pre_treatment_s_myalgia='0';//肌肉痛
          this.formData.pre_treatment_s_arthralgia='0';//关节痛
          this.formData.pre_treatment_s_lumbago='0';//腰痛
          this.formData.pre_treatment_s_pruritus='0';//皮肤瘙痒
          this.formData.pre_treatment_s_menoxenia='0';//月经失常
          this.formData.pre_treatment_major_sign_rash='0';//皮疹
          this.formData.pre_treatment_major_sign_mucosal_ulcer='3';//黏膜
          this.formData.pre_treatment_major_sign_stomatitis='3';//口糜
          this.formData.pre_treatment_major_sign_herpes='0';//疱疹
          this.formData.pre_treatment_major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.pre_treatment_major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.pre_treatment_total_score='17';//总积分
          this.formData.pre_treatment_karolski_integral='90';//卡洛积分
        }

      }
    }
  },
  watch: {
    // 监听 formData 的变化
    formData: {
      handler(val) {
        // 动态计算总积分
        // 将各字段值转换为数字并计算总积分
        this.formData.pre_treatment_total_score =
            Number(val.pre_treatment_m_fever) +
            Number(val.pre_treatment_m_cough) +
            Number(val.pre_treatment_m_fatigue) +
            Number(val.pre_treatment_m_anorexia) +
            Number(val.pre_treatment_m_diarrhea) +
            Number(val.pre_treatment_m_vomit) +
            Number(val.pre_treatment_s_shortofbreath) +
            Number(val.pre_treatment_s_spontaneous_perspiration) +
            Number(val.pre_treatment_s_night_sweat) +
            Number(val.pre_treatment_s_nausea) +
            Number(val.pre_treatment_s_alopecia) +
            Number(val.pre_treatment_s_headache) +
            Number(val.pre_treatment_s_thoracodynia) +
            Number(val.pre_treatment_s_celialgia) +
            Number(val.pre_treatment_s_ventosity) +
            Number(val.pre_treatment_s_myalgia) +
            Number(val.pre_treatment_s_arthralgia) +
            Number(val.pre_treatment_s_lumbago) +
            Number(val.pre_treatment_s_pruritus) +
            Number(val.pre_treatment_s_menoxenia) +
            Number(val.pre_treatment_major_sign_rash) +
            Number(val.pre_treatment_major_sign_mucosal_ulcer) +
            Number(val.pre_treatment_major_sign_stomatitis) +
            Number(val.pre_treatment_major_sign_herpes) +
            Number(val.pre_treatment_major_sign_kaposi_sarcoma) +
            Number(val.pre_treatment_major_sign_lymphadenopathy);
      },
      deep: true, // 深度监听，确保嵌套对象的变化也能触发
    },
  },

};

</script>

<style  scoped>
body {
  font-family: Arial, sans-serif;
  background-color: #eee7d8;
  background-image: linear-gradient(rgba(255,255,255,0.6), rgba(255,255,255,0.6)), url('https://www.transparenttextures.com/patterns/paper-fibers.png');
  background-repeat: repeat;
  background-attachment: fixed;
  color: #333;
  margin: 0;
  padding: 0;
  font-size: 18px;
}

table th, table td {
  padding: 8px;
}

li {
  list-style-type: none;
}
input{
  width: 200px;
  height:30px ;
  border-radius: 5px;
  border: 2px solid  #aab5b4;
}
input[type="radio"] {
  width: 25px;   /* 圆圈的宽度 */
  height: 25px;  /* 圆圈的高度 */
  appearance: none; /* 取消默认样式 */
  border: 2px solid #aab5b4;
  border-radius: 50%;  /* 保持圆形 */
  background-color: #f8f4eb;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease;
}

input[type="radio"]:checked {
  background-color: #5a4a2f; /* 选中时的背景色 */
}

input[type="radio"]:checked::before {
  content: "✔";   /* 勾选符号 */
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%); /* 居中对齐 */
  color: white;
  font-size: 20px; /* 勾选符号的大小 */
}

tr:nth-child(odd) {
  background-color: #e8e8e8; /* 单数行背景色 */
}

tr:nth-child(even) {
  background-color: #f8f4eb; /* 偶数行背景色 */
}



</style>