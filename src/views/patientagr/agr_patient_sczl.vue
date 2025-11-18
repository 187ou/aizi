<script>
export default {
  name: "fiv_patient_sczl",
  data() {
    return {
      border_style: '1px solid #aab5b4',
      contents: [
        {flag: 2, name: 'sczl_1', title: '(G1)您怎么评价您的生活质量?', content_1: '非常差', content_2: '差', content_3: '既不好也不差', content_4: '好', content_5: '很好'},
        {flag: 2, name: 'sczl_2', title: '(G4)您对自己的健康状况满意吗？', content_1: '非常不满意', content_2: '不满意', content_3: '既非满意也非不满意', content_4: '满意', content_5: '非常满意'},
        {flag: 2, name: 'sczl_3', title: '(F14)您觉得疼痛在多大程度上妨碍您去做您要做的事情?', content_1: '一点也不妨碍', content_2: '有点妨碍', content_3: '有妨碍(一般)', content_4: '比较妨碍', content_5: '极妨碍'},
        {flag: 2, name: 'sczl_4', title: '(F50.1)您在多大程度上为HN感染所带来的身体不适所困扰?', content_1: '一点也不困扰', content_2: '有一点困扰', content_3: '有困扰(一般)', content_4: '比较困扰', content_5: '极困扰'},
        {flag: 2, name: 'sczl_5', title: '(F11.3)您对医疗服务的依赖程度如何?', content_1: '完全不依赖', content_2: '很少依赖', content_3: '有依赖(一般)', content_4: '比较依赖', content_5: '极依赖'},
        {flag: 2, name: 'sczl_6', title: '(F4.1)您热爱生活的程度如何?', content_1: '一点也不热爱', content_2: '有一点热爱', content_3: '热爱(一般)', content_4: '比较热爱', content_5: '极热爱'},
        {flag: 2, name: 'sczl_7', title: '(F24.2)您觉得您的生活有意义吗?', content_1: '完全没有意义', content_2: '有一点意义', content_3: '有意义(一般)', content_4: '比较有意义', content_5: '极有意义'},
        {flag: 2, name: 'sczl_8', title: '(F52.2)你因为别人指青你是HIV患者而困扰吗?', content_1: '完全没有', content_2: '有一点', content_3: '有(一般)', content_4: '比较大', content_5: '极大'},
        {flag: 1, name: 'sczl_9', title: '(F53.4)您对自己的未来感到恐惧吗?', content_1: '完全不', content_2: '有一点', content_3: '有(一般)', content_4: '比较大', content_5: '极大'},
        {flag: 1, name: 'sczl_10', title: '(F54.1)您对死亡的担忧程度如何?', content_1: '完全不害怕', content_2: '有一点害怕', content_3: '害怕(一般)', content_4: '比较害怕', content_5: '极害怕'},
        {flag: 1, name: 'sczl_11', title: '(F5.3)您能集中注意力的程度如何?', content_1: '根本不能', content_2: '很少能', content_3: '能(一般)', content_4: '比较能', content_5: '极能'},
        {flag: 1, name: 'sczl_12', title: '(F16.1)日常生活中您的安全感如何?', content_1: '根本不安全', content_2: '很少安全', content_3: '安全(一般)', content_4: '比较安全', content_5: '极安全'},
        {flag: 1, name: 'sczl_13', title: '(F22.1)您周围的环境好吗?', content_1: '根本不好', content_2: '很少好', content_3: '一般', content_4: '比较好', content_5: '极好'},
        {flag: 2, name: 'sczl_14', title: '(F2.1)您在日常生活中您的精力充沛吗?', content_1: '完全没有', content_2: '有一点', content_3: '有（一般）', content_4: '多数有', content_5: '完全有'},
        {flag: 2, name: 'sczl_15', title: '(F7.1)您能接受您的体型吗?', content_1: '完全不能', content_2: '有一点接点', content_3: '基本能接受', content_4: '大部分能接受', content_5: '完全能接受'},
        {flag: 1, name: 'sczl_16', title: '(F18.1)您的钱能够满足您的需求吗?', content_1: '根本不能', content_2: '很少能', content_3: '能（一般）', content_4: '多数能', content_5: '完全能'},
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
        agr_id: '',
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
      extend_arr: {
        very_good_1: [
          "5", "5", "1", "1", "1", "5",
          "5", "1", "1", "1", "5", "5",
          "5", "5", "5", "5", "5", "5",
          "5", "5", "5", "5", "5", "5",
          "5", "5", "5", "5", "5", "5",
          "1",
        ],
        very_good_2: [
          "5", "5", "2", "2", "2", "4",
          "4", "2", "2", "2", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "1",
        ],
        very_good_3: [
          "5", "5", "1", "1", "1", "5",
          "5", "2", "2", "2", "4", "4",
          "4", "5", "5", "5", "5", "5",
          "5", "5", "4", "4", "4", "4",
          "5", "5", "5", "5", "4", "4",
          "1",
        ],
        good_1: [
          "4", "4", "2", "2", "2", "4",
          "4", "2", "2", "2", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "2",

        ],
        good_2: [
          "4", "4", "2", "2", "4", "4",
          "2", "2", "2", "2", "4", "4",
          "4", "4", "4", "4", "4", "4",
          "4", "4", "5", "5", "4", "4",
          "5", "5", "4", "5", "5", "4",
          "2",
        ],
        good_3: [
          "4", "4", "2", "2", "4", "4",
          "2", "2", "2", "2", "4", "4",
          "4", "5", "5", "5", "4", "4",
          "4", "4", "4", "5", "4", "4",
          "5", "5", "4", "4", "5", "4",
          "2",

        ],
        common_1: [
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "3", "3", "3",
          "3",
        ],
        common_2: [
          "3", "3", "3", "3", "3", "3",
          "2", "2", "2", "4", "4", "3",
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "4", "3", "3",
          "3", "4", "3", "3", "4", "3",
          "3",

        ],
        common_3: [
          "3", "3", "3", "3", "3", "3",
          "3", "3", "3", "3", "3", "3",
          "4", "4", "4", "4", "3", "3",
          "3", "3", "3", "3", "4", "3",
          "3", "4", "3", "4", "3", "3",
          "3",
        ],
        poor_1: [
          "2", "2", "4", "4", "4", "2",
          "2", "4", "4", "4", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "4",
        ],
        poor_2: [
          "2", "2", "4", "4", "4", "2",
          "2", "4", "4", "4", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "4",
        ],
        poor_3: [
          "2", "2", "4", "4", "4", "2",
          "2", "4", "4", "4", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "2", "2", "2", "2", "2", "2",
          "4",
        ],
        very_poor_1: [
          "1", "1", "5", "5", "5", "1",
          "1", "5", "5", "5", "1", "1",
          "1", "1", "1", "1", "1", "1",
          "1", "1", "1", "1", "1", "1",
          "1", "1", "1", "1", "1", "1",
          "5",
        ],
        very_poor_2: [
          "1", "1", "5", "5", "5", "1",
          "1", "5", "5", "5", "1", "1",
          "2", "2", "2", "1", "1", "1",
          "1", "1", "1", "1", "1", "2",
          "1", "1", "2", "1", "2", "1",
          "5",
        ],
        very_poor_3: [
          "1", "1", "5", "5", "5", "1",
          "2", "4", "4", "5", "1", "1",
          "1", "1", "1", "1", "1", "1",
          "1", "1", "1", "2", "1", "1",
          "1", "2", "1", "1", "1", "1",
          "5",
        ],
      },
      adminuser:{
        name:""
      },
    }
  },
  methods: {
    //选择一列
    sczl_for (col) {
      let id = '';
      for (let i = 0; i < 31; i ++) {
        id = this.contents[i].name + '' + col;
        document.getElementById(id).checked=true;
        this.sczl[i] = document.getElementById(id).value
      }
    },

    //初始化
    init() {
      this.adminuser.name = this.$store.getters.getadminuser;
      this.sczls.agr_id=this.$store.getters.getpatientagruse.id;
      if(this.sczls.sczl_physician_signature === '') {
        this.sczls.sczl_physician_signature = this.adminuser.name;
      }
      if(this.sczls.sczl_date==='') {
        this.sczls.sczl_date=this.getCurrentDate();
      }
    },

    //保存点击
    async save_click() {
      for(let i = 0; i < this.sczl.length; i ++) {
        this.sczls[`sczl_${i + 1}`] = this.sczl[i];
      }

      if(this.content_judge(this.sczls.agr_id)) {
        this.notification_all("保存失败:没有在病人基本信息表中进行查询或者没有保存");
        return ;
      }

      if(this.sczls.sczl_physician_signature .length>16) {
        this.notification_all("保存失败:医生签名长度超过16位");
        return ;
      }

      if(this.sczls.sczl_date.length>10) {
        this.notification_all("保存失败:填写日期，年份长度可能超过4位，月份长度可能超过2位，日期长度可能超过2位");
        return ;
      }

      await this.$request.put("/patientagr/agr_sczl_select_update", this.sczls)
          .then((res) => {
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
        //message: h('i', { style: 'color: teal'}, '这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案这是提示文案')
      });
    },

    extend_choose_change() {
      var myselect=document.getElementById("extend_choose");
      var idx=myselect.selectedIndex;
      var value=myselect.options[idx].value;

      if(value==='很好1') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_good_1[i]}`];
        }
      }
      if(value==='很好2') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_good_2[i]}`];
        }
      }
      if(value==='很好3') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_good_3[i]}`];
        }
      }
      if(value==='好1') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.good_1[i]}`];
        }
      }
      if(value==='好2') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.good_2[i]}`];
        }
      }
      if(value==='好3') {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.good_3[i]}`];
        }
      }
      if(value==="一般1") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.common_1[i]}`];
        }
      }
      if(value==="一般2") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.common_2[i]}`];
        }
      }
      if(value==="一般3") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.common_3[i]}`];
        }
      }
      if(value==="差1") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.poor_1[i]}`];
        }
      }
      if(value==="差2") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.poor_2[i]}`];
        }
      }
      if(value==="差3") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.poor_3[i]}`];
        }
      }
      if(value==="非常差1") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_poor_1[i]}`];
        }
      }
      if(value==="非常差2") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_poor_2[i]}`];
        }
      }
      if(value==="非常差3") {
        for (let i = 0; i < 31; i++) {
          this.sczl[i]=this.contents[i][`content_${this.extend_arr.very_poor_3[i]}`];
        }
      }

      for (let i = 0; i < 31; i++) {
        this.sczls[`sczl_${i + 1}`]=this.sczl[i];
      }

      for(let i = 0; i < 31; i ++) {
        if(!this.content_judge(this.sczls[`sczl_${i + 1}`])) {
          for(let j = 1; j <= 5; j ++) {
            if(this.sczls[`sczl_${i + 1}`] === this.contents[i][`content_${j}`]) {
              document.getElementById(`${this.contents[i].name}`+j.toString()).checked=true;
            }
          }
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
  },

  mounted() {

  },

  async created() {
    this.init();

    if(this.content_judge(this.sczls.agr_id)) {
      this.notification_all("没有进行复诊查询");
      return ;
    }

    await this.$request.get("/patientagr/agr_select_agr_id/" + this.sczls.agr_id)
        .then((res) => {
          for(let key in this.sczls) {
            if(!this.content_judge(res.data[key])) {
              this.sczls[key]=res.data[key]
            }
          }
          console.log(res);
        })

    for (let i = 0; i < 31; i++) {
      this.sczl[i]=this.sczls[`sczl_${i + 1}`];
    }

    for(let i = 0; i < 31; i ++) {
      if(!this.content_judge(this.sczls[`sczl_${i + 1}`])) {
        for(let j = 1; j <= 5; j ++) {
          if(this.sczls[`sczl_${i + 1}`] === this.contents[i][`content_${j}`]) {
            document.getElementById(`${this.contents[i].name}`+j.toString()).checked=true;
          }
        }
      }
    }
  }
}
</script>

<template>
  <div>
    <div style="margin-left: 3%; width: 95%; display: flex;  box-sizing: border-box">
      <div style="width: 98%; display: flex; justify-content: center" v-if="!this.content_judge(this.sczls.agr_id)">
        <h2>WHO-HIV生存质量量表</h2>
      </div>
      <div style="width: 98%; display: flex; justify-content: center" v-else>
        <h2>WHO-HIV生存质量量表</h2>
        <h2 style="color: red">(没有病人信息)</h2>
      </div>

      <div>
        <el-button type="primary" @click="save_click">保存</el-button>
      </div>
    </div>

    <div style="margin-left: 3%; width: 95%;  box-sizing: border-box">
      <div style="width: 98%; display: flex; justify-content: center">
        <div style="width:14%"></div>
        <div style="width: 84%; display: flex; justify-content: space-around">
          <select style="width:100px; height: 35px; font-size: 18px;" id="extend_choose" @change="extend_choose_change()">
            <option value="请选择">请选择</option>
            <option value="很好1">很好1</option>
            <option value="很好2">很好2</option>
            <option value="很好3">很好3</option>
            <option value="好1">好1</option>
            <option value="好2">好2</option>
            <option value="好3">好3</option>
            <option value="一般1">一般1</option>
            <option value="一般2">一般2</option>
            <option value="一般3">一般3</option>
            <option value="差1">差1</option>
            <option value="差2">差2</option>
            <option value="差3">差3</option>
            <option value="非常差1">非常差1</option>
            <option value="非常差2">非常差2</option>
            <option value="非常差3">非常差3</option>
          </select>
          <el-button @click="sczl_for('1')">第一列</el-button>
          <el-button @click="sczl_for('2')">第二列</el-button>
          <el-button @click="sczl_for('3')">第三列</el-button>
          <el-button @click="sczl_for('4')">第四列</el-button>
          <el-button @click="sczl_for('5')">第五列</el-button>
        </div>
      </div>
    </div>

    <div style="margin-left: 3%; width: 95%;  box-sizing: border-box" v-for="(item, idx) in (contents)" :key="idx">
      <div v-if="item.flag===1" style="display: flex;">
        <div v-if="idx%2===0" class="ceil_28_30_1" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-else class="ceil_28_30_2" :style="{border: border_style}">
          {{item.title}}
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_30_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
        </div>
        <div v-else class="ceil_14_30_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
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
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'1'" :value="item.content_1" v-model="sczl[idx]">
          <label :for="item.name+'1'"></label>
          <label :for="item.name+'1'" style="width: 75%;">{{item.content_1}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'2'" :value="item.content_2" v-model="sczl[idx]">
          <label :for="item.name+'2'"></label>
          <label :for="item.name+'2'" style="width: 75%;">{{item.content_2}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'3'" :value="item.content_3" v-model="sczl[idx]">
          <label :for="item.name+'3'"></label>
          <label :for="item.name+'3'" style="width: 75%;">{{item.content_3}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'4'" :value="item.content_4" v-model="sczl[idx]">
          <label :for="item.name+'4'"></label>
          <label :for="item.name+'4'" style="width: 75%;">{{item.content_4}}</label>
        </div>
        <div v-if="idx%2===0" class="ceil_14_50_1" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
        </div>
        <div v-else class="ceil_14_50_2" :style="{border: border_style}" style="display: flex; justify-content: space-evenly">
          <input style="width: 25%" type="radio" :name="item.name" :id="item.name+'5'" :value="item.content_5" v-model="sczl[idx]">
          <label :for="item.name+'5'"></label>
          <label :for="item.name+'5'" style="width: 75%;">{{item.content_5}}</label>
        </div>
      </div>
    </div>

    <div style="margin-left: 3%; width: 95%; height: 35px;">
      <div style="width: 98%; height: 100%; display: flex; background-color: #e8e8e8; box-sizing: border-box" :style="{border: border_style}">
        <div style="width: 25%; padding-left: 10px"> 有其他人帮助您填写本表吗？</div>
        <div style="width: 30%; display: flex">
          <div style="width: 15%"></div>
          <input type="radio" name="sczl_help_st" id="sczl_help_st1" value="有" v-model="sczls.sczl_help_st">
          <label for="sczl_help_st1"></label>
          <div style="width: 5px;"></div>
          <label for="sczl_help_st1" style="width: 40px;">有</label>
        </div>
        <div style="width: 45%; display: flex">
          <div style="width: 7%;"></div>
          <input type="radio" name="sczl_help_st" id="sczl_help_st2" value="无" v-model="sczls.sczl_help_st">
          <label for="sczl_help_st2"></label>
          <div style="width: 5px;"></div>
          <label for="sczl_help_st2" style="width: 40px;">无</label>
        </div>
      </div>
    </div>

    <div style="width: 100%; height: 30px; box-sizing: border-box; margin-top: 20px; font-size: 20px; display: flex; justify-content: space-around">
      <div>检查医生签名: <input style="width: 300px;" v-model="sczls.sczl_physician_signature"></div>
      <div>
        填写日期:
        <input  type="date" v-model="sczls.sczl_date">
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
  background-color:#f8f4eb;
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
  background-color:#f8f4eb;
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
  background-color:#f8f4eb;;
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
  background-color:#f8f4eb;
  box-sizing: border-box;
}
.ceil_14_50_2 {
  width: 14%;
  height: 60px;
  padding-left:10px;
  background-color:#e8e8e8;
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