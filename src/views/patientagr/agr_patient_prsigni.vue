<template>
  <div>
    <!-- 搜索框 -->
    <div style="margin-left: 70px;margin-bottom: 50px;">
      <el-input
          v-model="searchQuery"
          placeholder="请输入身份证"
          @keyup.enter="fetchPatientData"
          style="width: 300px; margin-right: 20px;"
      ></el-input>
      <el-button type="primary" @click="fetchPatientData">查询</el-button>

      <!-- 弹窗 -->
      <el-dialog
          :visible.sync="dialogVisible"
          title="复诊历史"
          width="50%"
          :before-close="handleClose"
      >
        <el-table :data="revisitData" style="width: 100%" @row-click="handleRowClick">
          <el-table-column label="姓名" prop="name" width="150">
          </el-table-column>
          <el-table-column label="复诊编号" prop="agr_id" width="150">
<!--            <template slot-scope="scope">-->
<!--              <el-button @click="selectRevisit(scope.row.name,scope.row.agr_id,scope.row.count)" type="text">{{ scope.row.agr_id }}</el-button>-->
<!--            </template>-->
          </el-table-column>
          <el-table-column label="第几次复诊" prop="count" width="150">
          </el-table-column>

        </el-table>
      </el-dialog>
    </div>


    <div style="margin-bottom: 20px">
      <span style="text-align: center; color: #5a4a2f;margin-left: 60px;font-size: 18px">治疗后症状体征积分</span><span style="margin-left: 200px">体重：</span><input v-model="formData.weight" style="width: 30px;height: 20px;margin-right: 5px">Kg

      <span style="margin-left: 20px">中医辨证分型: {{ formData.tcm_sdac }}</span>

      <!-- 下拉框选择病证的轻重 -->
      <span>
        <select v-model="formData.tcm_sdac_severity" @change="giveValue()" style="border-radius: 5px;margin-left: 4px" >
          <option value="轻" >轻</option>
          <option value="重">中</option>
          <option value="重">重</option>
        </select>
      </span>

    </div>
    <table border="1" style="width: 90%; margin: auto; border-collapse: collapse; text-align: center; background-color: #f8f4eb;">
      <thead>
      <tr>
        <td colspan="1">
          <span style="float: left;margin-top: 5px;margin-right: 2px;">姓名:</span>
          <input style="width: 140px;float: left;" v-model="formData.name">
        </td>
        <td colspan="2">
          <span style="float: left;margin-top: 5px">身份证:</span>
          <input style="float: left;margin-left: 2px;" v-model="formData.identification_card" @blur="autoFillInfo">
        </td>
        <td>
          <span style="float: left;margin-top: 5px">年龄:</span>
          <input style="float: left;margin-left: 2px;width: 40px" v-model="formData.age" readonly>
        </td>
        <td>
          <span style="float: left;margin-top: 5px">性别:</span>
          <input style="float: left;margin-left: 2px;width: 40px" v-model="formData.gender" readonly>
        </td>
      </tr>

      <tr>
        <td colspan="8">
          <div style="float: left;">
            <span style="color: #000c17;margin-right: 20px;">用药后第</span><input style="width: 50px;" v-model="formData.count"><span style="color: #000c17;margin-left: 20px">个月症状体征积分</span>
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
              是
              <input name="是否脱落" type="radio" id="agr_1" v-model="formData.falls_st" value="yes" @change="clearfalls_st('yes')">
              <label for="agr_1"></label>

              <!-- “否”单选框 -->
              否
              <input name="是否脱落" type="radio"  id="agr_2" v-model="formData.falls_st" value="no" @change="clearfalls_st('no')">
              <label for="agr_2"> </label>
            </div>

            <div v-if="formData.falls_st==='yes'" style="float: left">
              <span style="margin-left: 30px">原因:</span>
              <label>
                外出务工
                <input name="falls_reason" type="radio" v-model="formData.falls_reason" value="外出务工">
              </label>
              <label>
                不愿服药
                <input name="falls_reason" type="radio" v-model="formData.falls_reason" value="不愿服药">
              </label>
              <label>
                自动退出
                <input name="falls_reason" type="radio" v-model="formData.falls_reason" value="自动退出">
              </label>
              <label>
                交通不便不愿取药
                <input name="falls_reason" type="radio" v-model="formData.falls_reason" value="交通不便不愿取药">
              </label>
              <label>
                出狱
                <input name="falls_reason" type="radio" v-model="formData.falls_reason" value="出狱">
              </label>
              <label>
                其他
                <input name="falls_reason" type="radio" v-model="formData.falls_reason_other" value="yes">
                <!-- 当选择 "是" 时，显示文本输入框 -->
                <input
                    v-if="formData.falls_reason_other === 'yes'"
                    type="text"
                    v-model="formData.falls_reason"
                    placeholder="请输入其他原因"
                />
              </label>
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
            <input id="agr_3" name="death_st" type="radio" v-model="formData.death_st" value="yes" @change="cleardeath_st('yes')">
            <label for="agr_3"></label>

            <!-- “否”单选框 -->

            否
            <input id="agr_4" name="death_st" type="radio" v-model="formData.death_st" value="no" @change="cleardeath_st('no')">
            <label for="agr_4"></label>
          </div>
          <div v-if="formData.death_st==='yes'" style="float: left">
            <span style="margin-left: 30px">(原因:</span>

            <input
                type="text"
                v-model="formData.death_reason"
                placeholder="请输入原因"
            />
            <span >)</span>
          </div>
          <div style="float: right;margin-right: 100px;">
            时间：
            <input type="date" id="dateInput" v-model="formData.jf_date">
          </div>
        </td>
      </tr>
      <tr>
        <th style="width: 200px;">主要症状积分</th>
        <th style="width: 200px;">0分</th>
        <th style="width: 200px;">2分</th>
        <th style="width: 200px;">4分</th>
        <th style="width: 200px;">6分</th>
      </tr>


      </thead>
      <tbody>
      <tr>
        <td>发热</td>
        <td><input name="pre_treatment_m_fever" type="radio" value="0" v-model="formData.m_fever" id="agr_5" /><label for="agr_5"></label></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="2" v-model="formData.m_fever" id="agr_6"/><label for="agr_6"></label></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="4" v-model="formData.m_fever" id="agr_7"/><label for="agr_7"></label></td>
        <td><input name="pre_treatment_m_fever" type="radio" value="6" v-model="formData.m_fever" id="agr_8"/><label for="agr_8"></label></td>
      </tr>
      <tr>
        <td>咳嗽</td>
        <td><input name="pre_treatment_m_cough" type="radio" value="0" v-model="formData.m_cough" id="agr_9"/><label for="agr_9"></label></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="2" v-model="formData.m_cough" id="agr_10"/><label for="agr_10"></label></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="4" v-model="formData.m_cough" id="agr_11"/><label for="agr_11"></label></td>
        <td><input name="pre_treatment_m_cough" type="radio" value="6" v-model="formData.m_cough" id="agr_12"/><label for="agr_12"></label></td>
      </tr>
      <tr>
        <td>乏力</td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="0" v-model="formData.m_fatigue" id="agr_13"/><label for="agr_13"></label></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="2" v-model="formData.m_fatigue" id="agr_14"/><label for="agr_14"></label></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="4" v-model="formData.m_fatigue" id="agr_15"/><label for="agr_15"></label></td>
        <td><input name="pre_treatment_m_fatigue" type="radio" value="6" v-model="formData.m_fatigue" id="agr_16"/><label for="agr_16"></label></td>
      </tr>
      <tr>
        <td>纳呆</td>
        <td><input type="radio" value="0" v-model="formData.m_anorexia" id="agr_17"/><label for="agr_17"></label></td>
        <td><input type="radio" value="2" v-model="formData.m_anorexia" id="agr_18"/><label for="agr_18"></label></td>
        <td><input type="radio" value="4" v-model="formData.m_anorexia" id="agr_19"/><label for="agr_19"></label></td>
        <td><input type="radio" value="6" v-model="formData.m_anorexia" id="agr_20"/><label for="agr_20"></label></td>
      </tr>
      <tr>
        <td>腹泻</td>
        <td><input type="radio" value="0" v-model="formData.m_diarrhea" id="agr_21"/><label for="agr_21"></label></td>
        <td><input type="radio" value="2" v-model="formData.m_diarrhea" id="agr_22"/><label for="agr_22"></label></td>
        <td><input type="radio" value="4" v-model="formData.m_diarrhea" id="agr_23"/><label for="agr_23"></label></td>
        <td><input type="radio" value="6" v-model="formData.m_diarrhea" id="agr_24"/><label for="agr_24"></label></td>
      </tr>
      <tr>
        <td>呕吐</td>
        <td><input type="radio" value="0" v-model="formData.m_vomit" id="agr_25"/><label for="agr_25"></label></td>
        <td><input type="radio" value="2" v-model="formData.m_vomit" id="agr_26"/><label for="agr_26"></label></td>
        <td><input type="radio" value="4" v-model="formData.m_vomit" id="agr_27"/><label for="agr_27"></label></td>
        <td><input type="radio" value="6" v-model="formData.m_vomit" id="agr_28"/><label for="agr_28"></label></td>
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
        <td><input type="radio" value="0" v-model="formData.s_shortofbreath" id="agr_29"/><label for="agr_29"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_shortofbreath" id="agr_30"/><label for="agr_30"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_shortofbreath" id="agr_31"/><label for="agr_31"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_shortofbreath" id="agr_32"/><label for="agr_32"></label></td>
      </tr>
      <tr>
        <td>自汗</td>
        <td><input type="radio" value="0" v-model="formData.s_spontaneous_perspiration" id="agr_33"/><label for="agr_33"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_spontaneous_perspiration" id="agr_34"/><label for="agr_34"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_spontaneous_perspiration" id="agr_35"/><label for="agr_35"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_spontaneous_perspiration" id="agr_36"/><label for="agr_36"></label></td>
      </tr>
      <tr>
        <td>盗汗</td>
        <td><input type="radio" value="0" v-model="formData.s_night_sweat" id="agr_37"/><label for="agr_37"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_night_sweat" id="agr_38"/><label for="agr_38"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_night_sweat" id="agr_39"/><label for="agr_39"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_night_sweat" id="agr_40"/><label for="agr_40"></label></td>
      </tr>
      <tr>
        <td>恶心</td>
        <td><input type="radio" value="0" v-model="formData.s_nausea" id="agr_41"/><label for="agr_41"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_nausea" id="agr_42"/><label for="agr_42"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_nausea" id="agr_43"/><label for="agr_43"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_nausea" id="agr_44"/><label for="agr_44"></label></td>
      </tr>
      <tr>
        <td>脱发</td>
        <td><input type="radio" value="0" v-model="formData.s_alopecia" id="agr_45"/><label for="agr_45"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_alopecia" id="agr_46"/><label for="agr_46"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_alopecia" id="agr_47"/><label for="agr_47"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_alopecia" id="agr_48"/><label for="agr_48"></label></td>
      </tr>
      <tr>
        <td>头痛</td>
        <td><input type="radio" value="0" v-model="formData.s_headache" id="agr_49"/><label for="agr_49"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_headache" id="agr_50"/><label for="agr_50"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_headache" id="agr_51"/><label for="agr_51"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_headache" id="agr_52"/><label for="agr_52"></label></td>
      </tr>
      <tr>
        <td>胸痛</td>
        <td><input type="radio" value="0" v-model="formData.s_thoracodynia" id="agr_53"/><label for="agr_53"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_thoracodynia" id="agr_54"/><label for="agr_54"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_thoracodynia" id="agr_55"/><label for="agr_55"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_thoracodynia" id="agr_56"/><label for="agr_56"></label></td>
      </tr>
      <tr>
        <td>腹痛</td>
        <td><input type="radio" value="0" v-model="formData.s_celialgia" id="agr_57"/><label for="agr_57"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_celialgia" id="agr_58"/><label for="agr_58"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_celialgia" id="agr_59"/><label for="agr_59"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_celialgia" id="agr_60"/><label for="agr_60"></label></td>
      </tr>
      <tr>
        <td>腹胀</td>
        <td><input type="radio" value="0" v-model="formData.s_ventosity" id="agr_61"/><label for="agr_61"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_ventosity" id="agr_62"/><label for="agr_62"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_ventosity" id="agr_63"/><label for="agr_63"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_ventosity" id="agr_64"/><label for="agr_64"></label></td>
      </tr>
      <tr>
        <td>肌肉痛</td>
        <td><input type="radio" value="0" v-model="formData.s_myalgia" id="agr_65"/><label for="agr_65"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_myalgia" id="agr_66"/><label for="agr_66"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_myalgia" id="agr_67"/><label for="agr_67"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_myalgia" id="agr_68"/><label for="agr_68"></label></td>
      </tr>
      <tr>
        <td>关节痛</td>
        <td><input type="radio" value="0" v-model="formData.s_arthralgia" id="agr_69"/><label for="agr_69"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_arthralgia" id="agr_70"/><label for="agr_70"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_arthralgia" id="agr_71"/><label for="agr_71"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_arthralgia" id="agr_72"/><label for="agr_72"></label></td>
      </tr>
      <tr>
        <td>腰痛</td>
        <td><input type="radio" value="0" v-model="formData.s_lumbago" id="agr_73"/><label for="agr_73"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_lumbago" id="agr_74"/><label for="agr_74"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_lumbago" id="agr_75"/><label for="agr_75"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_lumbago" id="agr_76"/><label for="agr_76"></label></td>
      </tr>
      <tr>
        <td>皮肤瘙痒</td>
        <td><input type="radio" value="0" v-model="formData.s_pruritus" id="agr_77"/><label for="agr_77"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_pruritus" id="agr_78"/><label for="agr_78"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_pruritus" id="agr_79"/><label for="agr_79"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_pruritus" id="agr_80"/><label for="agr_80"></label></td>
      </tr>
      <tr>
        <td>月经失常</td>
        <td><input type="radio" value="0" v-model="formData.s_menoxenia" id="agr_81"/><label for="agr_81"></label></td>
        <td><input type="radio" value="1" v-model="formData.s_menoxenia" id="agr_82"/><label for="agr_82"></label></td>
        <td><input type="radio" value="2" v-model="formData.s_menoxenia" id="agr_83"/><label for="agr_83"></label></td>
        <td><input type="radio" value="3" v-model="formData.s_menoxenia" id="agr_84"/><label for="agr_84"></label></td>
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
        <td><input type="radio" value="0" v-model="formData.major_sign_rash" id="agr_85"/><label for="agr_85"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_rash" id="agr_86"/><label for="agr_86"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_rash" id="agr_87"/><label for="agr_87"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_rash" id="agr_88"/><label for="agr_88"></label></td>
      </tr>
      <tr>
        <td>黏膜溃疡</td>
        <td><input type="radio" value="0" v-model="formData.major_sign_mucosal_ulcer" id="agr_89"/><label for="agr_89"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_mucosal_ulcer" id="agr_90"/><label for="agr_90"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_mucosal_ulcer" id="agr_91"/><label for="agr_91"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_mucosal_ulcer" id="agr_92"/><label for="agr_92"></label></td>
      </tr>
      <tr>
        <td>口糜</td>
        <td><input type="radio" value="0" v-model="formData.major_sign_stomatitis" id="agr_93"/><label for="agr_93"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_stomatitis" id="agr_94"/><label for="agr_94"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_stomatitis" id="agr_95"/><label for="agr_95"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_stomatitis" id="agr_96"/><label for="agr_96"></label></td>
      </tr>
      <tr>
        <td>疱疹</td>
        <td><input type="radio" value="0" v-model="formData.major_sign_herpes" id="agr_97"/><label for="agr_97"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_herpes" id="agr_98"/><label for="agr_98"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_herpes" id="agr_99"/><label for="agr_99"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_herpes" id="agr_100"/><label for="agr_100"></label></td>
      </tr>
      <tr>
        <td>卡西波肉瘤</td>
        <td><input type="radio" value="0" v-model="formData.major_sign_kaposi_sarcoma" id="agr_101"/><label for="agr_101"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_kaposi_sarcoma" id="agr_102"/><label for="agr_102"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_kaposi_sarcoma" id="agr_103"/><label for="agr_103"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_kaposi_sarcoma" id="agr_104"/><label for="agr_104"></label></td>
      </tr>
      <tr>
        <td>淋巴结肿大</td>
        <td><input type="radio" value="0" v-model="formData.major_sign_lymphadenopathy" id="agr_105"/><label for="agr_105"></label></td>
        <td><input type="radio" value="3" v-model="formData.major_sign_lymphadenopathy" id="agr_106"/><label for="agr_106"></label></td>
        <td><input type="radio" value="6" v-model="formData.major_sign_lymphadenopathy" id="agr_107"/><label for="agr_107"></label></td>
        <td><input type="radio" value="9" v-model="formData.major_sign_lymphadenopathy" id="agr_108"/><label for="agr_108"></label></td>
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
          <input v-model="formData.laboratory_examination_wbcnum">
        </td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input name="WBC" type="radio" value="正常" v-model="formData.laboratory_examination_wbc" /> 正常</label>
          <label><input name="WBC" type="radio" value="异常" v-model="formData.laboratory_examination_wbc" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Ly总数</td>
        <td><input v-model="formData.laboratory_examination_lyallnum"></td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="正常" v-model="formData.laboratory_examination_lyall" /> 正常</label>
          <label><input name="pre_treatment_laboratory_examination_Lyall" type="radio" value="异常" v-model="formData.laboratory_examination_lyall" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Hb</td>
        <td><input v-model="formData.laboratory_examination_hbnum"></td>
        <td>g/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_hb" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_hb" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Plat</td>
        <td><input v-model="formData.laboratory_examination_platnum"></td>
        <td>×10<sup>9</sup>/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_plat" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_plat" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">尿常规</td>
        <td><input v-model="formData.laboratory_examination_urinalysisnum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_urinalysis" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_urinalysis" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">便常规</td>
        <td><input v-model="formData.laboratory_examination_stool_routinenum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_stool_routine" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_stool_routine" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Cr</td>

        <td><input v-model="formData.laboratory_examination_crnum"></td>
        <td>μmol/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_cr" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_cr" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">Bun</td>

        <td><input v-model="formData.laboratory_examination_bunnum"></td>
        <td>mmol</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_bun" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_bun" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">ALT</td>

        <td><input v-model="formData.laboratory_examination_altnum"></td>
        <td>IU/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_alt" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_alt" /> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">AST</td>

        <td><input v-model="formData.laboratory_examination_astnum"></td>
        <td>IU/L</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_ast"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_ast"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">病毒载量</td>
        <td><input v-model="formData.laboratory_examination_viral_loadnum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_viral_load"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_viral_load"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD4</td>
        <td><input v-model="formData.laboratory_examination_cd4num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_cd4"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_cd4"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD8</td>
        <td><input v-model="formData.laboratory_examination_cd8num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_cd8"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_cd8"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD4/CD8</td>
        <td><input v-model="formData.laboratory_examination_cd4_cd8num"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_cd4_cd8"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_cd4_cd8"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">CD3</td>
        <td><input v-model="formData.laboratory_examination_cd3num"></td>
        <td>Cell/μL</td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_cd3"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_cd3"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">EKG</td>
        <td><input v-model="formData.laboratory_examination_ekgnum"></td>
        <td ></td>
        <td >
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_ekg"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_ekg"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">X线</td>
        <td><input v-model="formData.laboratory_examination_xnum"></td>
        <td ></td>
        <td >
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_x"/> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_x"/> 异常</label>
        </td>
      </tr>
      <tr>
        <td colspan="2">其他检查</td>
        <td><input v-model="formData.laboratory_examination_othernum"></td>
        <td></td>
        <td>
          <label><input type="radio" value="正常" v-model="formData.laboratory_examination_other" /> 正常</label>
          <label><input type="radio" value="异常" v-model="formData.laboratory_examination_other" /> 异常</label>
        </td>
      </tr>
      <tr>
        <th>总积分</th>
        <td colspan="4">
          <input v-model="formData.total_score" style="float: left;width: 80px">
        </td>
      </tr>
      <tr>
        <th>本月主诉</th>
        <td colspan="7">
          <input v-model="formData.chief_suit_of_the_month" style="width:95%;height: 40px">
        </td>
      </tr>
      <tr style="border: none;">
        <td colspan="8" style="padding: 0; border: none;">
          <div style="display: flex; align-items: center;margin-top: 10px;margin-bottom: 10px">
            <span style="margin-left: 10px;width: 150px;">本月感冒次数：</span>
            <input style="display: inline-block;width: 50px" v-model="formData.m_number_of_colds">
            <span style="margin-left: 10px">次</span>
            <span style="display: inline-block;margin-left: 450px" >卡洛夫斯基积分：</span>
            <input style="display: inline-block;width: 50px;" v-model="formData.karolski_integral">
          </div>
        </td>
      </tr>
      <tr>
        <td colspan="5">
          <div style="padding: 0;"> <!-- 去除内部的默认间距 -->
            <div style="text-align: left; display: flex">中医辨证分型: <div style="width: 30px"></div><el-button @click="tcm_dispose">保存关联数据</el-button></div> <!-- 标题左对齐 -->
            <ul style="list-style-type: none; padding: 0; margin: 0;margin-left: 10px"> <!-- 去除ul默认的列表样式和间距 -->
              <div style="width: 1000px; display: flex;">

                <div style="width: 13%; height: 100%;">
                  <div style="display: flex">
                    <label for="TCM_sdac_option1">热毒内蕴证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option1" value="热毒内蕴证" v-model="formData.tcm_sdac" @click="tcm_clean('热毒内蕴证')">
                    <label for="TCM_sdac_option1"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option2">肝郁气滞证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option2" value="肝郁气滞证" v-model="formData.tcm_sdac" @click="tcm_clean('肝郁气滞证')">
                    <label for="TCM_sdac_option2"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option3">肺脾两虚证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option3" value="肺脾两虚证" v-model="formData.tcm_sdac" @click="tcm_clean('肺脾两虚证')">
                    <label for="TCM_sdac_option3"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option4">气虚血瘀证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option4" value="气虚血瘀证" v-model="formData.tcm_sdac" @click="tcm_clean('气虚血瘀证')">
                    <label for="TCM_sdac_option4"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option5">阴虚内热证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option5" value="阴虚内热证" v-model="formData.tcm_sdac" @click="tcm_clean('阴虚内热证')">
                    <label for="TCM_sdac_option5"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option6">气阴两虚证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option6" value="气阴两虚证" v-model="formData.tcm_sdac" @click="tcm_clean('气阴两虚证')">
                    <label for="TCM_sdac_option6"></label>
                  </div>

                  <div style="display: flex">
                    <label for="TCM_sdac_option7">脾肾阳虚证</label>
                    <div style="width: 5px"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option7" value="脾肾阳虚证" v-model="formData.tcm_sdac" @click="tcm_clean('脾肾阳虚证')">
                    <label for="TCM_sdac_option7"></label>
                  </div>

                  <div style="display: flex;">
                    <label for="TCM_sdac_option9">寒热错杂证</label>
                    <div style="width:5px;"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option9" value="寒热错杂证" v-model="formData.tcm_sdac" @click="tcm_clean('寒热错杂证')">
                    <label for="TCM_sdac_option9"></label>
                  </div>

                  <div style="width: 100%; box-sizing: border-box; display: flex;">
                    <label for="TCM_sdac_option8">其他型</label>
                    <div style="width:10px;"></div>
                    <input type="radio" name="TCM_sdac" id="TCM_sdac_option8" value="其他型" v-model="formData.tcm_sdac" @click="tcm_clean('其他型')">
                    <label for="TCM_sdac_option8"></label>
                    <div style="width: 10px"></div>
                  </div>
                </div>

                <div style="width: 87%; height: 100%;">

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='热毒内蕴证'">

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
                        <input v-model="tcm_sdac_arr.evidence_of_heat_poisoning_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.evidence_of_heat_poisoning_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="evidence_of_heat_poisoning_4" :id="`evidence_of_heat_poisoning_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="evidence_of_heat_poisoning_5" :id="`evidence_of_heat_poisoning_5${idx + 1}`" :value="item">
                          <label :for="`evidence_of_heat_poisoning_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='肝郁气滞证'">
                    <div style="width: 27%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="liver_stagnation_and_qi_stagnation_1" :id="`liver_stagnation_and_qi_stagnation_1`+(idx+1).toString()" :value="item">
                          <label :for="`liver_stagnation_and_qi_stagnation_1`+(idx+1).toString()"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="liver_stagnation_and_qi_stagnation_1" id="liver_stagnation_and_qi_stagnation_1_other">
                        <label for="liver_stagnation_and_qi_stagnation_1_other"></label>
                        <div style="width:3px"></div>
                        <input v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="liver_stagnation_and_qi_stagnation_4" :id="`liver_stagnation_and_qi_stagnation_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="liver_stagnation_and_qi_stagnation_5" :id="`liver_stagnation_and_qi_stagnation_5${idx + 1}`" :value="item">
                          <label :for="`liver_stagnation_and_qi_stagnation_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='肺脾两虚证'">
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
                        <input v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_4" :id="`lung_and_spleen_deficiency_syndrome_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="lung_and_spleen_deficiency_syndrome_5" :id="`lung_and_spleen_deficiency_syndrome_5${idx + 1}`" :value="item">
                          <label :for="`lung_and_spleen_deficiency_syndrome_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='气虚血瘀证'">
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
                        <input v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_4" :id="`qi_deficiency_and_blood_stasis_syndrome_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="qi_deficiency_and_blood_stasis_syndrome_5" :id="`qi_deficiency_and_blood_stasis_syndrome_5${idx + 1}`" :value="item">
                          <label :for="`qi_deficiency_and_blood_stasis_syndrome_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='阴虚内热证'">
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
                        <input v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_4" :id="`yin_deficiency_and_internal_heat_syndrome_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="yin_deficiency_and_internal_heat_syndrome_5" :id="`yin_deficiency_and_internal_heat_syndrome_5${idx + 1}`" :value="item">
                          <label :for="`yin_deficiency_and_internal_heat_syndrome_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='气阴两虚证'">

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
                        <input v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="qi_and_yin_deficiency_evidence_4" :id="`qi_and_yin_deficiency_evidence_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="qi_and_yin_deficiency_evidence_5" :id="`qi_and_yin_deficiency_evidence_5${idx + 1}`" :value="item">
                          <label :for="`qi_and_yin_deficiency_evidence_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='脾肾阳虚证'">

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
                        <input v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_4" :id="`spleen_and_kidney_yang_deficiency_syndrome_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="spleen_and_kidney_yang_deficiency_syndrome_5" :id="`spleen_and_kidney_yang_deficiency_syndrome_5${idx + 1}`" :value="item">
                          <label :for="`spleen_and_kidney_yang_deficiency_syndrome_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='寒热错杂证'">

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
                        <input v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other">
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
                        <input style="width: 80%;" v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other">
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
                          <input style="width: 80%;" v-model="tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx]">
                        </div>
                      </div>

                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%;" v-for="(item, idx) in this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4" :key="idx">
                        <div style="width: 100%; height: 35px; display: flex">
                          <input type="checkbox" name="mixed_evidence_of_cold_and_heat_4" :id="`mixed_evidence_of_cold_and_heat_4${idx + 1}`" :value="item">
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
                          <input type="checkbox" name="mixed_evidence_of_cold_and_heat_5" :id="`mixed_evidence_of_cold_and_heat_5${idx + 1}`" :value="item">
                          <label :for="`mixed_evidence_of_cold_and_heat_5${idx + 1}`"></label>
                          <div style="width:3px"></div>{{item}}
                        </div>
                      </div>
                    </div>

                  </div>

                  <div style="width:100%; height: 100%; display: flex" v-if="this.formData.tcm_sdac==='其他型'">

                    <div style="width: 27%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">方剂</div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="other_1" id="other_1_other">
                        <label for="other_1_other"></label>
                        <div style="width:3px"></div>
                        <input v-model="tcm_sdac_arr.other.other_1">
                      </div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">症状</div>
                      <div style="width:100%; height: 35px; margin-left: 9px; font-weight: bold; display: flex; justify-content: center">
                        <input v-model="tcm_sdac_arr.other.other_6">
                      </div>
                    </div>

                    <div style="width: 16%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">中成药</div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="other_2" id="other_2_other">
                        <label for="other_2_other"></label>
                        <div style="width:3px"></div>
                        <input style="width: 80%;" v-model="tcm_sdac_arr.other.other_2">
                      </div>
                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 17%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">其他治疗</div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="other_3" id="other_3_other">
                        <label for="other_3_other"></label>
                        <div style="width:3px"></div>
                        <input style="width: 80%;" v-model="tcm_sdac_arr.other.other_3">
                      </div>
                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 18%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">舌象</div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="other_4" id="other_4_other">
                        <label for="other_4_other"></label>
                        <div style="width:3px"></div>
                        <input style="width: 80%;" v-model="tcm_sdac_arr.other.other_4">
                      </div>
                    </div>

                    <div style="width: 1%"></div>

                    <div style="width: 19%; height: 100%">
                      <div style="width:100%; height: 35px; font-weight: bold; display: flex; justify-content: center">脉象</div>

                      <div style="width:100%; height: 35px; font-weight: bold; display: flex;">
                        <input type="checkbox" name="other_5" id="other_5_other">
                        <label for="other_5_other"></label>
                        <div style="width:3px"></div>
                        <input style="width: 80%;" v-model="tcm_sdac_arr.other.other_5">
                      </div>
                    </div>

                  </div>

                </div>
              </div>

            </ul>
          </div>
        </td>
      </tr>
      <tr>
        <td colspan="3" style="text-align: left;"> <!-- 药物部分紧靠左边 -->
          <span>药物：</span>
          <input type="text" v-model="formData.medicine" style="width: 90%">
        </td>
        <td rowspan="2" style="background-color: #f8f4eb">
          日期
        </td>
        <td rowspan="2" style="background-color: #f8f4eb">
          <input type="date" id="dateInput" v-model="formData.jf_date">
        </td>
      </tr>
      <tr>
        <td colspan="6" style="text-align: left">医师签名<input style="display: inline-block;margin-left: 10px" v-model="formData.physician_signature"></td>
      </tr>
      </tbody>
    </table>
    <div style="margin-left: 60px;margin-top: 10px;font-size: 18px;">积分标准见附表</div>
    <div style="text-align: center; margin-top: 20px;">
      <!--      <button @click="submitForm" style="padding: 10px 20px; background-color: #5a4a2f; color: white; border: none; cursor: pointer;">修改</button>-->
      <!--      <button @click="addForm" style="padding: 10px 20px; background-color: #5a4a2f; color: white; border: none; cursor: pointer;margin-left: 10px;">新增</button>-->
      <el-button @click="submitForm" type="primary" plain>修改复诊信息</el-button>
      <el-button @click="addForm" type="success" plain>新增复诊信息</el-button>
    </div>
  </div>
</template>

<script>

export default {
  data() {
    return {
      //搜索框
      searchQuery: "", // 搜索框绑定的值
      dialogVisible: false, // 弹窗显示控制
      revisitData: [], // 查询到的复诊数据
      agid: null, // 复诊ID（存储被选择的复诊ID）
      iduse:'',
      //表单数据
      formData: {
        agr_id:"",
        name:"",
        identification_card:"",
        age:"",
        gender:"",
        created_by:"",
        created_time:"",
        count:"",
        weight:"",
        falls_reason_other:"",
        falls_st:"",
        death_reason:"",
        m_fever: "",
        m_cough: "",
        m_fatigue: "",
        m_anorexia: "",
        m_diarrhea: "",
        m_vomit: "",
        s_shortofbreath:"",
        s_spontaneous_perspiration:"",
        s_night_sweat:"",
        s_nausea:"",
        s_alopecia:"",
        s_headache:"",
        s_thoracodynia:"",
        s_celialgia:"",
        s_ventosity:"",
        s_myalgia:"",
        s_arthralgia:"",
        s_lumbago:"",
        s_pruritus:"",
        s_menoxenia:"",
        major_sign_rash:"",
        major_sign_mucosal_ulcer:"",
        major_sign_stomatitis:"",
        major_sign_herpes:"",
        major_sign_kaposi_sarcoma:"",
        major_sign_lymphadenopathy:"",
        laboratory_examination_wbc: "",
        laboratory_examination_wbcnum:"",
        laboratory_examination_lyall: "",
        laboratory_examination_lyallnum:"",
        laboratory_examination_hb:"",
        laboratory_examination_hbnum:"",
        laboratory_examination_platnum:"",
        laboratory_examination_plat:"",
        laboratory_examination_urinalysis:"",
        laboratory_examination_urinalysisnum:"",
        laboratory_examination_stool_routinenum:"",
        laboratory_examination_stool_routine:"",
        laboratory_examination_crnum:"",
        laboratory_examination_cr:"",
        laboratory_examination_bun:"",
        laboratory_examination_bunnum:"",
        laboratory_examination_alt:"",
        laboratory_examination_altnum:"",
        laboratory_examination_ast:"",
        laboratory_examination_astnum:"",
        laboratory_examination_viral_load:"",
        laboratory_examination_viral_loadnum:"",
        laboratory_examination_cd4:"",
        laboratory_examination_cd4num:"",
        laboratory_examination_cd8:"",
        laboratory_examination_cd8num:"",
        laboratory_examination_cd4_cd8:"",
        laboratory_examination_cd4_cd8num:"",
        laboratory_examination_cd3:"",
        laboratory_examination_cd3num:"",
        laboratory_examination_ekg:"",
        laboratory_examination_ekgnum:"",
        laboratory_examination_x:"",
        laboratory_examination_xnum:"",
        laboratory_examination_other:"",
        laboratory_examination_othernum:"",
        total_score:"",
        chief_suit_of_the_month:"",
        m_number_of_colds:"",
        karolski_integral:"",
        tongue_image:"",
        pulse_pattern:"",
        tcm_sdac:"",
        tcm_sdac_tre: "",
        TCM_sdacother:"",
        physician_signature:"",
        medicine:"",

        jf_date: this.getCurrentDate(),  // 默认日期为当前日期
      },
      idc:"",
      formDatacag: {
        count:"",
        weight:"",
        falls_reason_other:"",
        tcm_sdac_severity:"",
        falls_st:"",
        death_reason:"",
        m_fever: "",
        m_cough: "",
        m_fatigue: "",
        m_anorexia: "",
        m_diarrhea: "",
        m_vomit: "",
        s_shortofbreath:"",
        s_spontaneous_perspiration:"",
        s_night_sweat:"",
        s_nausea:"",
        s_alopecia:"",
        s_headache:"",
        s_thoracodynia:"",
        s_celialgia:"",
        s_ventosity:"",
        s_myalgia:"",
        s_arthralgia:"",
        s_lumbago:"",
        s_pruritus:"",
        s_menoxenia:"",
        major_sign_rash:"",
        major_sign_mucosal_ulcer:"",
        major_sign_stomatitis:"",
        major_sign_herpes:"",
        major_sign_kaposi_sarcoma:"",
        major_sign_lymphadenopathy:"",
        laboratory_examination_wbc: "",
        laboratory_examination_wbcnum:"",
        laboratory_examination_lyall: "",
        laboratory_examination_lyallnum:"",
        laboratory_examination_hb:"",
        laboratory_examination_hbnum:"",
        laboratory_examination_platnum:"",
        laboratory_examination_plat:"",
        laboratory_examination_urinalysis:"",
        laboratory_examination_urinalysisnum:"",
        laboratory_examination_stool_routinenum:"",
        laboratory_examination_stool_routine:"",
        laboratory_examination_crnum:"",
        laboratory_examination_cr:"",
        laboratory_examination_bun:"",
        laboratory_examination_bunnum:"",
        laboratory_examination_alt:"",
        laboratory_examination_altnum:"",
        laboratory_examination_ast:"",
        laboratory_examination_astnum:"",
        laboratory_examination_viral_load:"",
        laboratory_examination_viral_loadnum:"",
        laboratory_examination_cd4:"",
        laboratory_examination_cd4num:"",
        laboratory_examination_cd8:"",
        laboratory_examination_cd8num:"",
        laboratory_examination_cd4_cd8:"",
        laboratory_examination_cd4_cd8num:"",
        laboratory_examination_cd3:"",
        laboratory_examination_cd3num:"",
        laboratory_examination_ekg:"",
        laboratory_examination_ekgnum:"",
        laboratory_examination_x:"",
        laboratory_examination_xnum:"",
        laboratory_examination_other:"",
        laboratory_examination_othernum:"",
        total_score:"",
        chief_suit_of_the_month:"",
        m_number_of_colds:"",
        karolski_integral:"",
        tongue_image:"",
        pulse_pattern:"",
        tcm_sdac:"",
        TCM_sdacother:"",
        physician_signature:"",
        medicine:"",
        jf_date: this.getCurrentDate(),  // 默认日期为当前日期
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
    };
  },
  methods: {
    //判断是否为空为null
    content_judge(value) {
      return value === null || value === '';
    },

    test(value) {
      console.log(value);
    },

    //发送通知
    notification_all(content) {
      // const h = this.$createElement;
      this.$notify({
        title: content,
        duration: 3000,
        //message: h('i', { style: 'color: teal'}, '这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案')
      });
    },

    //对tcm_sadc_tre进行解绑
    tcm_sdac_str_dispose() {
      if(!this.content_judge(this.formData.tcm_sdac)) {
        if(this.formData.tcm_sdac==='热毒内蕴证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('evidence_of_heat_poisoning_1_other').checked=true;
                      this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('evidence_of_heat_poisoning_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('evidence_of_heat_poisoning_2_other').checked=true;
                      this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('evidence_of_heat_poisoning_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('evidence_of_heat_poisoning_3'+idx).checked=true;
                    this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('evidence_of_heat_poisoning_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('evidence_of_heat_poisoning_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='肝郁气滞证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('liver_stagnation_and_qi_stagnation_1_other').checked=true;
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      console.log(`liver_stagnation_and_qi_stagnation_1`+idx);
                      document.getElementById(`liver_stagnation_and_qi_stagnation_1`+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('liver_stagnation_and_qi_stagnation_2_other').checked=true;
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('liver_stagnation_and_qi_stagnation_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('liver_stagnation_and_qi_stagnation_3'+idx).checked=true;
                    this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('liver_stagnation_and_qi_stagnation_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('liver_stagnation_and_qi_stagnation_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='肺脾两虚证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('lung_and_spleen_deficiency_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('lung_and_spleen_deficiency_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('lung_and_spleen_deficiency_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('lung_and_spleen_deficiency_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='气虚血瘀证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('qi_deficiency_and_blood_stasis_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_deficiency_and_blood_stasis_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_deficiency_and_blood_stasis_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='阴虚内热证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('yin_deficiency_and_internal_heat_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('yin_deficiency_and_internal_heat_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('yin_deficiency_and_internal_heat_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('yin_deficiency_and_internal_heat_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='气阴两虚证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('qi_and_yin_deficiency_evidence_1_other').checked=true;
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_and_yin_deficiency_evidence_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('qi_and_yin_deficiency_evidence_2_other').checked=true;
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('qi_and_yin_deficiency_evidence_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('qi_and_yin_deficiency_evidence_3'+idx).checked=true;
                    this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_and_yin_deficiency_evidence_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('qi_and_yin_deficiency_evidence_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='脾肾阳虚证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1_other').checked=true;
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2_other').checked=true;
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_3'+idx).checked=true;
                    this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='寒热错杂证') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];

                    if(idx==='@') {
                      document.getElementById('mixed_evidence_of_cold_and_heat_1_other').checked=true;
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('mixed_evidence_of_cold_and_heat_1'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 2) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    if(idx==='@') {
                      document.getElementById('mixed_evidence_of_cold_and_heat_2_other').checked=true;
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other='';
                      for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                        if(this.formData.tcm_sdac_tre[k]==='/') {
                          break;
                        }
                        this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other+=this.formData.tcm_sdac_tre[k];
                      }
                    } else {
                      document.getElementById('mixed_evidence_of_cold_and_heat_2'+idx).checked=true;
                    }
                  }
                }
              }
              if(num === 3) {
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  if(this.formData.tcm_sdac_tre[j]==='/') {
                    break;
                  }
                  if(this.formData.tcm_sdac_tre[j]==='#') {
                    let idx = this.formData.tcm_sdac_tre[j + 1];
                    document.getElementById('mixed_evidence_of_cold_and_heat_3'+idx).checked=true;
                    this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx-1]='';
                    for(let k = j + 2; k < this.formData.tcm_sdac_tre.length; k ++) {
                      if (this.formData.tcm_sdac_tre[k] === '/' || this.formData.tcm_sdac_tre[k] === '#') {
                        break;
                      }
                      this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_3[idx-1]+=this.formData.tcm_sdac_tre[k];
                    }
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('mixed_evidence_of_cold_and_heat_41').checked = true;
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('mixed_evidence_of_cold_and_heat_51').checked = true;
                }
              }
            }
          }
        }
        if(this.formData.tcm_sdac==='其他型') {
          let num = 0;
          for(let i = 0; i < this.formData.tcm_sdac_tre.length; i ++) {
            if(this.formData.tcm_sdac_tre[i]==='/') {
              num ++;
              if(num === 1) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_1_other').checked = true;
                  this.tcm_sdac_arr.other.other_1='';
                  for(let j = i + 2; j < this.formData.tcm_sdac_tre.length; j ++) {
                    if(this.formData.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_1+=this.formData.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 2) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_2_other').checked = true;
                  this.tcm_sdac_arr.other.other_2='';
                  for(let j = i + 2; j < this.formData.tcm_sdac_tre.length; j ++) {
                    if(this.formData.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_2+=this.formData.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 3) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_3_other').checked = true;
                  this.tcm_sdac_arr.other.other_3='';
                  for(let j = i + 2; j < this.formData.tcm_sdac_tre.length; j ++) {
                    if(this.formData.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_3+=this.formData.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 4) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_4_other').checked = true;
                  this.tcm_sdac_arr.other.other_4='';
                  for(let j = i + 2; j < this.formData.tcm_sdac_tre.length; j ++) {
                    if(this.formData.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_4+=this.formData.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 5) {
                if(this.formData.tcm_sdac_tre[i + 1]==='#') {
                  document.getElementById('other_5_other').checked = true;
                  this.tcm_sdac_arr.other.other_5='';
                  for(let j = i + 2; j < this.formData.tcm_sdac_tre.length; j ++) {
                    if(this.formData.tcm_sdac_tre[j]==='/') {
                      break;
                    }
                    this.tcm_sdac_arr.other.other_5+=this.formData.tcm_sdac_tre[j];
                  }
                }
              }
              if(num === 6) {
                this.tcm_sdac_arr.other.other_6='';
                for(let j = i + 1; j < this.formData.tcm_sdac_tre.length; j ++) {
                  this.tcm_sdac_arr.other.other_6+=this.formData.tcm_sdac_tre[j];
                }
              }
            }
          }
        }
      }
    },

    //清除中医弹窗记录
    tcm_clean(value) {
      if(this.formData.tcm_sdac!==value) {
        if(this.formData.tcm_sdac==='热毒内蕴证') {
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
            document.getElementById(`evidence_of_heat_poisoning_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5.length; i ++) {
            document.getElementById(`evidence_of_heat_poisoning_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='肝郁气滞证') {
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
            document.getElementById(`liver_stagnation_and_qi_stagnation_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5.length; i ++) {
            document.getElementById(`liver_stagnation_and_qi_stagnation_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='肺脾两虚证') {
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
            document.getElementById(`lung_and_spleen_deficiency_syndrome_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5.length; i ++) {
            document.getElementById(`lung_and_spleen_deficiency_syndrome_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='气虚血瘀证') {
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
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5.length; i ++) {
            document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='阴虚内热证') {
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
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5.length; i ++) {
            document.getElementById(`yin_deficiency_and_internal_heat_syndrome_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='气阴两虚证') {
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
            document.getElementById(`qi_and_yin_deficiency_evidence_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5.length; i ++) {
            document.getElementById(`qi_and_yin_deficiency_evidence_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='脾肾阳虚证') {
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
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5.length; i ++) {
            document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='寒热错杂证') {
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
            document.getElementById(`mixed_evidence_of_cold_and_heat_4${i + 1}`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5.length; i ++) {
            document.getElementById(`mixed_evidence_of_cold_and_heat_5${i + 1}`).checked=false;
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
        if(this.formData.tcm_sdac==='其他型') {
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
            document.getElementById(`other_4_other`).checked=false;
          }
          for(let i = 0; i < this.tcm_sdac_arr.other.other_5.length; i ++) {
            document.getElementById(`other_5_other`).checked=false;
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
      if(this.content_judge(this.formData.tcm_sdac)) {
        this.notification_all("关联失败:症状未选择")
        return ;
      }
      if(this.formData.tcm_sdac==='热毒内蕴证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_1[i];
          }
        }

        if(document.getElementById('evidence_of_heat_poisoning_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.evidence_of_heat_poisoning_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_2[i];
          }
        }

        if(document.getElementById('evidence_of_heat_poisoning_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.evidence_of_heat_poisoning_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5.length; i ++) {
          if(document.getElementById(`evidence_of_heat_poisoning_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.evidence_of_heat_poisoning.evidence_of_heat_poisoning_5[i]
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='肝郁气滞证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_1[i];
          }
        }

        if(document.getElementById('liver_stagnation_and_qi_stagnation_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_2[i];
          }
        }

        if(document.getElementById('liver_stagnation_and_qi_stagnation_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5.length; i ++) {
          if(document.getElementById(`liver_stagnation_and_qi_stagnation_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.liver_stagnation_and_qi_stagnation.liver_stagnation_and_qi_stagnation_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='肺脾两虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_1[i];
          }
        }

        if(document.getElementById('lung_and_spleen_deficiency_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_2[i];
          }
        }

        if(document.getElementById('lung_and_spleen_deficiency_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5.length; i ++) {
          if(document.getElementById(`lung_and_spleen_deficiency_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.lung_and_spleen_deficiency_syndrome.lung_and_spleen_deficiency_syndrome_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='气虚血瘀证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_1[i];
          }
        }

        if(document.getElementById('qi_deficiency_and_blood_stasis_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_2[i];
          }
        }

        if(document.getElementById('qi_deficiency_and_blood_stasis_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5.length; i ++) {
          if(document.getElementById(`qi_deficiency_and_blood_stasis_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.qi_deficiency_and_blood_stasis_syndrome.qi_deficiency_and_blood_stasis_syndrome_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='阴虚内热证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_1[i];
          }
        }

        if(document.getElementById('yin_deficiency_and_internal_heat_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_2[i];
          }
        }

        if(document.getElementById('yin_deficiency_and_internal_heat_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5.length; i ++) {
          if(document.getElementById(`yin_deficiency_and_internal_heat_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.yin_deficiency_and_internal_heat_syndrome.yin_deficiency_and_internal_heat_syndrome_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='气阴两虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_1[i];
          }
        }

        if(document.getElementById('qi_and_yin_deficiency_evidence_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_2[i];
          }
        }

        if(document.getElementById('qi_and_yin_deficiency_evidence_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5.length; i ++) {
          if(document.getElementById(`qi_and_yin_deficiency_evidence_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.qi_and_yin_deficiency_evidence.qi_and_yin_deficiency_evidence_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='脾肾阳虚证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_1[i];
          }
        }

        if(document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_2[i];
          }
        }

        if(document.getElementById('spleen_and_kidney_yang_deficiency_syndrome_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5.length; i ++) {
          if(document.getElementById(`spleen_and_kidney_yang_deficiency_syndrome_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.spleen_and_kidney_yang_deficiency_syndrome.spleen_and_kidney_yang_deficiency_syndrome_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='寒热错杂证') {
        let str = '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_1${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_1[i];
          }
        }

        if(document.getElementById('mixed_evidence_of_cold_and_heat_1_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_1_other;
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_2${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_2[i];
          }
        }

        if(document.getElementById('mixed_evidence_of_cold_and_heat_2_other').checked) {
          str+= "#@" + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat_2_other;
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
            this.formData.tongue_image=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_4[i];
          }
        }

        str += '/';
        for(let i = 0; i < this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5.length; i ++) {
          if(document.getElementById(`mixed_evidence_of_cold_and_heat_5${i + 1}`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5[i];
            this.formData.pulse_pattern=this.tcm_sdac_arr.mixed_evidence_of_cold_and_heat.mixed_evidence_of_cold_and_heat_5[i];
          }
        }

        this.formData.tcm_sdac_tre=str;
      }
      if(this.formData.tcm_sdac==='其他型')  {
        let str = '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_1_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_1;
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_2_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_2;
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
            this.formData.tongue_image=this.tcm_sdac_arr.other.other_4;
          }
        }

        str += '/';
        for(let i = 0; i < 1; i ++) {
          if(document.getElementById(`other_5_other`).checked) {
            str+= "#" + (i+1).toString() + this.tcm_sdac_arr.other.other_5;
            this.formData.pulse_pattern=this.tcm_sdac_arr.other.other_5;
          }
        }
        str += '/';
        str += this.tcm_sdac_arr.other.other_6;
        this.formData.tcm_sdac_tre=str;
      }

      this.notification_all("关联数据成功");
    },
    // 搜索框
    // 查询病人数据（通过身份证或初诊ID）
    fetchPatientData() {
      if (!this.searchQuery) {
        this.$message.warning("请输入身份证");
        return;
      }

      //利用身份证进行数据用户历史复诊数据查询

      this.$request.get("/patientagr/checkhistory/" + this.searchQuery).then(res => {
        if (res.data.length === 0) {
          this.$message.warning("用户未进行复诊或者输入的身份证信息有误");
        }else{
          this.revisitData = res.data;
        }
      })
      // 显示弹窗
      this.dialogVisible = true;
    },
    // 选择复诊ID
    async selectRevisit(name,revisitid,count) {
      const index = Number(revisitid);  // 将 revisitcount 转换为数字
      const countnum =Number(count)
      this.agid = index;
      this.iduse = index;
      this.formData.agr_id=index;

      this.dialogVisible = false; // 关闭弹窗
      this.$message.success(`选择查看的是：${name}第${countnum}次复诊信息`);
      // 在第一个页面中，获取用户id后更新 Vuex
      this.$store.dispatch('updatepatientagruse', index);
      await this.$request.get("/patientagr/seagrbyid/" + this.agid)
          .then(res => {
            for(let key in this.formData) {
              if(!this.content_judge(res.data[0][key])) {
                this.formData[key]=res.data[0][key];
              }
            }
            this.formData.physician_signature=this.$store.getters.getadminuser;
          });

      this.tcm_sdac_str_dispose();
    },
    // 处理整行点击事件
    handleRowClick(row) {
      this.selectRevisit(row.name,row.agr_id,row.count);  // 使用行数据中的复诊ID
      // scope.row.agr_id,scope.row.count
    },

    // 关闭弹窗时触发
    handleClose(done) {
      this.dialogVisible = false;
      done();
    },

    // 表单使用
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
        this.formData.pre_treatment_HAAART_date = '';  // 清空时间值
      }
    },
    submitForm(){
      this.formData.created_by= this.$store.getters.getadminuser;
      this.formData.created_time = this.getCurrentDate();

      if(this.checkagrpa(this.formData.identification_card)){
        this.$message.warning("病人信息不存在请新建");
         return;
      }

      this.$request.post('/patientagr/prsignichange', this.formData).then(res => {
        if (res.code === '200') {
          this.$message.success("病人复诊信息修改成功")
        } else {
          this.$message.error(res.msg)
        }
      })
    },
    checkagrpa(idc){
      this.$request.get("/patientagr/checkhistory/" + this.patientidc).then(res => {
        if (res.data.length === 0) {
          return true;
        }else{
          return;
        }
      })
    },
    // 处理身份证输入框失去焦点时自动填充年龄和性别
    // 处理身份证输入框失去焦点时自动填充年龄和性别
    autoFillInfo() {
      const idCard = this.formData.identification_card.trim();

      // 校验身份证格式是否为18位
      if (!this.isValidIdCard(idCard)) {
        this.$message.error('身份证格式不正确');
        this.formData.age = '';
        this.formData.gender = '';
        return true;
      }

      // 提取出生日期（YYYYMMDD）
      const birthDate = idCard.slice(6, 14);
      const year = parseInt(birthDate.slice(0, 4), 10);
      const month = parseInt(birthDate.slice(4, 6), 10);
      const day = parseInt(birthDate.slice(6, 8), 10);

      // 检查日期是否合法
      const birthDateObj = new Date(year, month - 1, day); // 月份从0开始，所以减1
      if (birthDateObj.getFullYear() !== year || birthDateObj.getMonth() + 1 !== month || birthDateObj.getDate() !== day) {
        this.$message.error('身份证日期不合法');
        this.formData.age = '';
        this.formData.gender = '';
        return;
      }

      // 计算年龄
      const currentDate = new Date();
      let age = currentDate.getFullYear() - year;

      // 如果当前日期小于生日日期的月份，或者是生日月份但当前日期小于生日日期，说明年龄未满1年
      if (
          currentDate.getMonth() + 1 < month ||
          (currentDate.getMonth() + 1 === month && currentDate.getDate() < day)
      ) {
        age--;
      }

      // 向上取整
      if (currentDate.getMonth() + 1 > month ||
          (currentDate.getMonth() + 1 === month && currentDate.getDate() >= day)) {
        age = Math.ceil(age);
      }

      // 如果年龄小于0，说明身份证出生日期不正确
      if (age < 0) {
        this.$message.error('身份证出生日期不正确');
        this.formData.age = '';
        this.formData.gender = '';
        return;
      }

      // 设置年龄
      this.formData.age = age;

      // 提取性别信息，身份证的倒数第二位表示性别
      const genderDigit = parseInt(idCard.charAt(16), 10);
      this.formData.gender = genderDigit % 2 === 0 ? '女' : '男';
    },

    // 校验身份证号码格式是否正确
    isValidIdCard(idCard) {
      // 身份证号必须为18位
      const regex = /(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
      return regex.test(idCard);
    },



    // 新增病人复诊信息
    addForm(){
      if(this.autoFillInfo()){
        return ;
      }

      this.formData.created_by= this.$store.getters.getadminuser;
      this.formData.created_time = this.getCurrentDate();
      this.idc=this.formData.identification_card;
      this.$request.post('/patientagr/prsigniadd', this.formData).then(res => {
        if (res.code === '200') {
          this.$message.success("病人复诊信息添加成功")

          this.$request.get("/patientagr/pribyidc/" + this.formData.identification_card).then(res => {
            if (res.data.length === 0) {
              this.$message.warning("用户未进行复诊或者输入的身份证信息有误");
            }else{
              // this.revisitData = ;
              this.$store.dispatch('updatepatientagruse', res.data[res.data.length-1].agr_id);
            }
          })

        } else {
          this.$message.error(res.msg)
        }
      })

    },

    sepre_treatment_TCM_sdacother(){
      this.formData.tcm_sdac="";
    },
    sepre_treatment_TCM_sdacm(){
      this.formData.TCM_sdacother="";
      this.giveValue();

    },
    giveValue() {
      // 在这里写你需要执行的逻辑
      if(this.formData.tcm_sdac==="热毒内蕴证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='6';//发热
          this.formData.m_cough='6';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='4';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='3';//自汗
          this.formData.s_night_sweat='3';//盗汗
          this.formData.s_nausea='2';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='2';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='2';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='3';//皮疹
          this.formData.major_sign_mucosal_ulcer='3';//黏膜
          this.formData.major_sign_stomatitis='3';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.total_score='48';
          this.formData.karolski_integral='60';

        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='4';//发热
          this.formData.m_cough='4';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='2';//自汗
          this.formData.s_night_sweat='2';//盗汗
          this.formData.s_nausea='1';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='1';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='1';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='3';//皮疹
          this.formData.major_sign_mucosal_ulcer='3';//黏膜
          this.formData.major_sign_stomatitis='3';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.pre_score='33';
          this.formData.pre_karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='2';//发热
          this.formData.m_cough='2';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='1';//自汗
          this.formData.s_night_sweat='1';//盗汗
          this.formData.s_nausea='1';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='1';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='1';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='3';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.total_score='19';
          this.formData.karolski_integral='90';
        }

      }
      if(this.formData.tcm_sdac==="肝郁气滞证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='6';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='3';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='3';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='9';//淋巴结肿大
          this.formData.total_score='36';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='4';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='2';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='2';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='6';//淋巴结肿大
          this.formData.total_score='24';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='1';//胸痛
          this.formData.s_celialgia='1';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='3';//淋巴结肿大
          this.formData.total_score='12';
          this.formData.karolski_integral='90';
        }

      }
      if(this.formData.tcm_sdac==="肺脾两虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='6';//腹泻
          this.formData.m_vomit='4';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='3';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='3';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='3';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='31';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='4';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='2';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='2';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='20';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='2';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='1';//胸痛
          this.formData.s_celialgia='1';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='9';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="气虚血瘀证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='6';//腹泻
          this.formData.m_vomit='3';//呕吐
          this.formData.s_shortofbreath='3';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='3';//自汗
          this.formData.s_night_sweat='3';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='3';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='36';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='4';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='2';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='2';//自汗
          this.formData.s_night_sweat='2';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='2';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='24';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='2';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='1';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='1';//自汗
          this.formData.s_night_sweat='1';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='1';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='11';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="阴虚内热证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='6';//发热
          this.formData.m_cough='6';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='3';//呕吐
          this.formData.s_shortofbreath='3';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='3';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='39';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='4';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='4';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='2';//自汗
          this.formData.s_night_sweat='2';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='2';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='26';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='2';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='2';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='1';//自汗
          this.formData.s_night_sweat='1';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='1';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='12';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="气阴两虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='6';//发热
          this.formData.m_cough='6';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='3';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='3';//自汗
          this.formData.s_night_sweat='3';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='33';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='4';//发热
          this.formData.m_cough='4';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='2';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='2';//自汗
          this.formData.s_night_sweat='2';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='22';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='2';//发热
          this.formData.m_cough='2';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='0';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='1';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='1';//自汗
          this.formData.s_night_sweat='1';//盗汗
          this.formData.s_nausea='0';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='0';//腹痛
          this.formData.s_ventosity='0';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='11';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="脾肾阳虚证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='6';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='3';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='3';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='3';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='30';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='4';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='2';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='2';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='2';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='20';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='2';//腹泻
          this.formData.m_vomit='0';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='1';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='1';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='1';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='0';//黏膜
          this.formData.major_sign_stomatitis='0';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='10';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
      if(this.formData.tcm_sdac==="寒热错杂证"){
        // 你可以根据选择的内容进一步处理
        if (this.formData.tcm_sdac_severity === '重') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='6';//乏力
          this.formData.m_anorexia='6';//纳呆
          this.formData.m_diarrhea='6';//腹泻
          this.formData.m_vomit='6';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='3';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='3';//腹痛
          this.formData.s_ventosity='3';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='3';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='9';//黏膜
          this.formData.major_sign_stomatitis='9';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='51';
          this.formData.karolski_integral='60';
        }
        if (this.formData.tcm_sdac_severity === '中') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='4';//乏力
          this.formData.m_anorexia='4';//纳呆
          this.formData.m_diarrhea='4';//腹泻
          this.formData.m_vomit='4';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='2';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='2';//腹痛
          this.formData.s_ventosity='2';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='6';//黏膜
          this.formData.major_sign_stomatitis='6';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='34';
          this.formData.karolski_integral='80';
        }
        if (this.formData.tcm_sdac_severity === '轻') {
          this.formData.m_fever='0';//发热
          this.formData.m_cough='0';//咳嗽
          this.formData.m_fatigue='2';//乏力
          this.formData.m_anorexia='2';//纳呆
          this.formData.m_diarrhea='2';//腹泻
          this.formData.m_vomit='2';//呕吐
          this.formData.s_shortofbreath='0';//气短（胸闷）
          this.formData.s_spontaneous_perspiration='0';//自汗
          this.formData.s_night_sweat='0';//盗汗
          this.formData.s_nausea='1';//恶心
          this.formData.s_alopecia='0';//脱发
          this.formData.s_headache='0';//头痛
          this.formData.s_thoracodynia='0';//胸痛
          this.formData.s_celialgia='1';//腹痛
          this.formData.s_ventosity='1';//腹胀
          this.formData.s_myalgia='0';//肌肉痛
          this.formData.s_arthralgia='0';//关节痛
          this.formData.s_lumbago='0';//腰痛
          this.formData.s_pruritus='0';//皮肤瘙痒
          this.formData.s_menoxenia='0';//月经失常
          this.formData.major_sign_rash='0';//皮疹
          this.formData.major_sign_mucosal_ulcer='3';//黏膜
          this.formData.major_sign_stomatitis='3';//口糜
          this.formData.major_sign_herpes='0';//疱疹
          this.formData.major_sign_kaposi_sarcoma='0';//卡西波肉瘤
          this.formData.major_sign_lymphadenopathy='0';//淋巴结肿大
          this.formData.total_score='17';//总积分
          this.formData.karolski_integral='90';//卡洛积分
        }

      }
    }
  },
  watch: {
    formData: {
      handler(val) {
        this.formData.total_score =
            Number(val.m_fever) +
            Number(val.m_cough) +
            Number(val.m_fatigue) +
            Number(val.m_anorexia) +
            Number(val.m_diarrhea) +
            Number(val.m_vomit) +
            Number(val.s_shortofbreath) +
            Number(val.s_spontaneous_perspiration) +
            Number(val.s_night_sweat) +
            Number(val.s_nausea) +
            Number(val.s_alopecia) +
            Number(val.s_headache) +
            Number(val.s_thoracodynia) +
            Number(val.s_celialgia) +
            Number(val.s_ventosity) +
            Number(val.s_myalgia) +
            Number(val.s_arthralgia) +
            Number(val.s_lumbago) +
            Number(val.s_pruritus) +
            Number(val.s_menoxenia) +
            Number(val.major_sign_rash) +
            Number(val.major_sign_mucosal_ulcer) +
            Number(val.major_sign_stomatitis) +
            Number(val.major_sign_herpes) +
            Number(val.major_sign_kaposi_sarcoma) +
            Number(val.major_sign_lymphadenopathy);
      },
      deep: true, // 深度监听以捕获嵌套对象变化
    },
  },
  mounted() {
    // 设置默认日期为当前日期
    document.getElementById('dateInput').value = new Date().toISOString().split('T')[0];
    this.formData.physician_signature=this.$store.getters.getadminuser;
    this.searchQuery =this.$store.getters.getpatientedit.idc;
    this.formData.tcm_sdac_severity="轻";
    this.giveValue();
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
/*input{*/
/*  width: 200px;*/
/*  height:30px ;*/
/*  border-radius: 5px;*/
/*  border: 2px solid  #aab5b4;*/
/*}*/
/*input[type="radio"] {*/
/*  width: 25px;   !* 圆圈的宽度 *!*/
/*  height: 25px;  !* 圆圈的高度 *!*/
/*  appearance: none; !* 取消默认样式 *!*/
/*  border: 2px solid #aab5b4;*/
/*  border-radius: 50%;  !* 保持圆形 *!*/
/*  background-color: #f8f4eb;*/
/*  position: relative;*/
/*  cursor: pointer;*/
/*  transition: all 0.3s ease;*/
/*}*/

/*input[type="radio"]:checked {*/
/*  background-color: #5a4a2f; !* 选中时的背景色 *!*/
/*}*/

/*input[type="radio"]:checked::before {*/
/*  content: "✔";   !* 勾选符号 *!*/
/*  position: absolute;*/
/*  top: 50%;*/
/*  left: 50%;*/
/*  transform: translate(-50%, -50%); !* 居中对齐 *!*/
/*  color: white;*/
/*  font-size: 20px; !* 勾选符号的大小 *!*/
/*}*/

tr:nth-child(odd) {
  background-color: #e8e8e8; /* 单数行背景色 */
}

tr:nth-child(even) {
  background-color: #f8f4eb; /* 偶数行背景色 */
}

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

</style>