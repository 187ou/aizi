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
  name: "informed_consent",
  data() {
    return {
      contents: {
        fvr_id: '',
        patient_signature: '',
        patient_signature_date: '',
        physician_signature: '',
        physician_signature_date: ''
      }
    }
  },
  methods: {
    //判断是否为空为null
    content_judge(value) {
      return value === null || value === '';
    },

    // 返回当前日期（格式：yyyy-mm-dd）
    getCurrentDate() {
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = (today.getMonth() + 1).toString().padStart(2, '0'); // 月份从 0 开始，需要加 1 并补充 0
      const dd = today.getDate().toString().padStart(2, '0'); // 补充 0
      return `${yyyy}-${mm}-${dd}`;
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

    async save_click() {
      if(this.content_judge(this.contents.fvr_id)) {
        this.notification_all("保存失败:没有在病人基本信息表中进行查询、保存");
        return ;
      }

      await this.$request.get("/informedConsent/informed_consent_update/", this.contents)
          .then((res) => {
            this.notification_all("保存成功")
          })
    }

  },

  async created() {
    if(this.contents.patient_signature_date==='') {
      this.contents.patient_signature_date=this.getCurrentDate();
    }
    if(this.contents.physician_signature_date==='') {
      this.contents.physician_signature_date=this.getCurrentDate();
    }
    if(this.contents.physician_signature==='') {
      this.contents.physician_signature=this.$store.getters.getadminuser;
    }
    if(this.contents.fvr_id==='') {
      this.contents.fvr_id=this.$store.getters.getpatientfivuse.id;
    }
    if(this.contents.fvr_id==='') {
      this.notification_all('没有在病人基本信息表中进行查询、保存')
      return ;
    }

    await this.$request.get("/informedConsent/informed_consent_fvr_id/" + this.contents.fvr_id)
        .then((res) => {
          console.log(res);
          for(let key in this.contents) {
            if(!this.content_judge(res.data[key])) {
              this.contents[key]=res.data[key]
            }
          }
        })
  }
}
</script>

<template>
  <div style="width: 90%;margin: 0 auto">
    <div style="margin-left: 3%; width: 95%;  display: flex; justify-content: space-around; box-sizing: border-box">
      <div style="width: 98%; display: flex; justify-content: center">
        <h2>知情同意书</h2>
      </div>
      <div>
        <el-button type="primary" @click="save_click">保存</el-button>
      </div>
    </div>
    <div>
      &emsp;&emsp;艾滋病是由艾滋病病毒引起的一种免疫缺陷综合征，为目前临床上难治性疾病。全世界都在努力探索艾滋病的治疗方法，
      除了西药高效抗病毒治疗(HAART)外，中医药对艾滋病的治疗也发挥着积极作用，呈现出一定的效果。
    </div>
    <div>
      &emsp;&emsp;我国政府一直非常关心艾滋病病人和艾滋病病毒感染者，重视艾滋病的治疗工作，
      国家中医药管理局会同国家有关部委及各省有关部门对这项工作进行了精心的布置，组织全国专家制定了治疗方案。
      从2004年开始在全国5个省市开展了中医药免费治疗艾滋病关怀项目，至今已扩大到19个省、市、自治区，累计治疗14000余例艾滋病病毒感染者和艾滋病病人;
      患者治疗后，临床症状减轻或消失，免疫功能改善，生存质量提高，恢复了体力和劳动能力。
      但艾滋病是一种非常复杂的疾病，每个人对药物的个体反应不同，任何治疗都可能出现一些非预期的情况，如治疗效果有好有差、有的人可能会出现一些不良反应等。
      在治疗关怀的过程中无论您出现任何不适请及时告知您的主治医生，您将得到妥善的处理和治疗。同时也希望您积极支持和配合我们的工作。
    </div>
    <div>
      &emsp;&emsp;您将以自愿的方式参加本项目的治疗与关怀活动，并可随时退出。如决定中途退出，为确保您的安全，应接受最后的医生咨询。无论您做出何种决定都会得到尊重。
      在整个治疗和关怀过程中您的身份和一切资料都将会被严格保密。
    </div>
    <div>&emsp;&emsp;签署了这份知情同意书，即表示您同意参加本项目的治疗与关怀。</div>
    <div style="font-weight: bold">&emsp;&emsp;患者声明:</div>
    <div>&emsp;&emsp;作为此次治疗关怀项目的参加者，我已了解并理解了有关事项，并自愿参加。我将积极配合，完成本次治疗与关怀活动。</div>
    <br>

    <div style="width: 100%; display: flex; justify-content: space-around">
      <div>
        <div>
          患者签字: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" v-model="contents.patient_signature">
        </div>
        <br>
        <div>
          患者签字时间: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" type="date" v-model="contents.patient_signature_date">
        </div>
      </div>
      <div>
        <div>
          临床医生签字: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" v-model="contents.physician_signature">
        </div>
        <br>
        <div>
          临床医生签字时间: <input style="font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;" type="date" v-model="contents.physician_signature_date">
        </div>
      </div>
    </div>

  </div>
</template>

<style scoped>
input {
  font-size: 18px; background-color: #f8f4eb; border: 2px solid  #aab5b4; border-radius: 5px;
}

div {
  font-size: 18px;
}
</style>