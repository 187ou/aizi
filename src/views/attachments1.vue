<script>
export default {
  name: "attachments1",
  data() {
    return {
      ataac1contents: [
        {flag: 1, title: '主要症状积分方法(0.2.4.6积分法)'},
        {flag: 2, title: '发热', content_1: '0分: 无', content_2: '2分: 经常发热，可不药自愈', content_3: '4分: 时常发热需服药才可好转', content_4: '6分: 反复发作，药后难愈'},
        {flag: 2, title: '咳嗽', content_1: '0分: 无', content_2: '2分: 偶尔', content_3: '4分: 经常，对日常生活有一定影响', content_4: '6分: 持续，严重影响日常生活'},
        {flag: 2, title: '乏力', content_1: '0分: 无', content_2: '2分: 精神不振，尚能从事体力活动', content_3: '4分: 精神疲倦，四肢乏力，勉强从事日常活动', content_4: '6分: 精神极度疲乏，周身无力，不能从事日常活动'},
        {flag: 2, title: '纳呆', content_1: '0分: 无', content_2: '2分: 食欲较差，食量减少1/3', content_3: '4分: 食欲不佳，食量减少 1/2', content_4: '6分: 终日不想进食，食量减少2/3以上'},
        {flag: 2, title: '纳呆', content_1: '0分: 无', content_2: '2分: 偶尔，2-3次/日，不影响生活', content_3: '4分: 经常，2-4次/日，未超过1个月', content_4: '6分: 持续，4次/日以上，超过一个月'},
        {flag: 2, title: '呕吐', content_1: '0分: 无', content_2: '2分: 能忍受，不治可自行好转', content_3: '4分: 食后即吐，难以进食', content_4: '6分: 剧烈，甚至呕吐黄水'},
        {flag: 1, title: '次要症状积分方法(0.1.2.3积分法)'},
        {flag: 2, title: '气短(胸闷)', content_1: '0分: 无', content_2: '1分: 活动后发作', content_3: '2分: 稍动则甚', content_4: '3分: 静息时就有发作'},
        {flag: 2, title: '恶心', content_1: '0分: 无', content_2: '1分: 偶尔', content_3: '2分: 经常，自觉恶心，不愿进食', content_4: '3分: 恶心厉害，难以进食'},
        {flag: 2, title: '自汗', content_1: '0分: 无', content_2: '1分: 平素皮肤微潮，稍动更甚', content_3: '2分: 平素皮肤潮湿，动则汗出', content_4: '3分: 稍动则汗出，如水渍状'},
        {flag: 2, title: '盗汗', content_1: '0分: 无', content_2: '1分: 汗量不多或为偶见', content_3: '2分: 汗量较多，衣被潮湿', content_4: '3分: 汗量极多，湿透衣被，屡屡出现'},
        {flag: 2, title: '头痛', content_1: '0分: 无', content_2: '1分: 偶尔，时间较短，可自止', content_3: '2分: 时有发作，持续时间较长，但可忍受', content_4: '3分: 发作频频，痛不可忍'},
        {flag: 2, title: '脱发', content_1: '0分: 无', content_2: '1分: 头发脱落较多', content_3: '2分: 无其他原因，头发成片脱落', content_4: '3分: 头发大面积脱落，无再生迹象'},
        {flag: 2, title: '胸痛', content_1: '0分: 无', content_2: '1分: 偶尔，可以自止，不影响生活', content_3: '2分: 经常，对日常生活有一定影响', content_4: '3分: 持续，严重影响日常生活'},
        {flag: 2, title: '腹痛/腹胀', content_1: '0分: 无', content_2: '1分: 偶尔，无其他原因', content_3: '2分: 时有发生，无其他原因 ', content_4: '3分: 经常发生，难以忍受'},
        {flag: 2, title: '肌肉痛/关节痛/腰痛', content_1: '0分: 无', content_2: '1分: 偶尔酸痛，无其他原因', content_3: '2分: 时有发作，每次持续时间不长', content_4: '3分: 经常发作，发后难止，不能忍受'},
        {flag: 2, title: '皮肤瘙痒', content_1: '0分: 无', content_2: '1分: 偶尔，可以忍受', content_3: '2分: 时有发作，每次持续时间不超过一个月', content_4: '3分: 难以忍受，持续且无好转倾向'},
        {flag: 2, title: '月经失常', content_1: '0分: 无', content_2: '1分: 按时而至，痛可忍受', content_3: '2分: 经来不定,时有疼痛,夹有血块', content_4: '3分: 经来不定,痛不可忍,夹有大量暗紫血块'},
        {flag: 1, title: '主要体征积分法(0.3.6.9积分法)'},
        {flag: 2, title: '皮疹', content_1: '0分: 无', content_2: '3分: 局部发生，持续时间较短', content_3: '6分: 多处发生，时间不超过一个月', content_4: '9分: 全身泛发迁延不愈，时间超过一个月'},
        {flag: 2, title: '黏膜溃疡', content_1: '0分: 无', content_2: '3分: 有两处以下小面积溃疡', content_3: '6分: 3-5处溃疡', content_4: '9分: 有6处以上或是大面积溃疡'},
        {flag: 2, title: '口糜', content_1: '0分: 无', content_2: '3分: 舌面布有白霉', content_3: '6分: 口腔舌面均有白霉', content_4: '9分: 口腔舌面满布白色腐糜'},
        {flag: 2, title: '疱疹', content_1: '0分: 无', content_2: '3分: 局部发生,治疗后即愈', content_3: '6分: 多处疱疹,治疗困难', content_4: '9分: 反复发生,疼痛难忍,病程迁延难愈'},
        {flag: 2, title: '卡波氏肉瘤', content_1: '0分: 无', content_2: '3分: 有一处', content_3: '6分: 有2-3处', content_4: '9分: 4处以上'},
        {flag: 2, title: '淋巴结肿大', content_1: '0分: 无', content_2: '3分: 1处以上肿大，大于0.5cm', content_3: '6分: 2处以上肿大，大于1cm', content_4: '9分: 多处肿大，大于2cm'},
      ],
      ataac1border_style: '1px solid #aab5b4',
    }
  }
}
</script>

<template>
  <div>
    <div style="width: 95%; display: flex; justify-content: center"><h2>附一 症状体征积分表</h2></div>

    <div style="margin-left:2%; width:95%;" v-for="(item, idx) in ataac1contents" :key="idx">
      <div style="width: 100%; font-weight: bold" v-if="item.flag===1">
        <div class="ceil_100_35_1" v-if="idx%2===0" :style="{border: ataac1border_style}">
          {{item.title}}
        </div>

        <div class="ceil_100_35_2" v-else :style="{border: ataac1border_style}">
          {{item.title}}
        </div>
      </div>

      <div style="width: 100%; display: flex" v-else>
        <div style="width: 100%; display: flex" v-if="idx%2===0">
          <div class="ceil_20_70_1" :style="{border: ataac1border_style}">
            {{item.title}}
          </div>

          <div class="ceil_80_70_1" style="display: flex" :style="{border: ataac1border_style}">
            <div style="width: 50%;">
              <div style="height: 50%">{{item.content_1}}</div>
              <div style="height: 50%">{{item.content_3}}</div>
            </div>

            <div style="width: 50%">
              <div style="height: 50%">{{item.content_2}}</div>
              <div style="height: 50%">{{item.content_4}}</div>
            </div>
          </div>
        </div>

        <div style="width: 100%; display: flex" v-else>
          <div class="ceil_20_70_2" :style="{border: ataac1border_style}">
            {{item.title}}
          </div>

          <div class="ceil_80_70_2" style="display: flex" :style="{border: ataac1border_style}">
            <div style="width: 50%;">
              <div style="height: 50%">{{item.content_1}}</div>
              <div style="height: 50%">{{item.content_3}}</div>
            </div>

            <div style="width: 50%">
              <div style="height: 50%">{{item.content_2}}</div>
              <div style="height: 50%">{{item.content_4}}</div>
            </div>
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<style scoped>
.ceil_20_70_1 {
  width: 20%;
  height: 70px;
  font-size: 20px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_20_70_2 {
  width: 20%;
  height: 70px;
  font-size: 20px;
  padding-left: 10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_80_70_1 {
  width: 80%;
  height: 70px;
  font-size: 20px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_80_70_2 {
  width: 80%;
  height: 70px;
  font-size: 20px;
  padding-left: 10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
.ceil_100_35_1 {
  width: 100%;
  height: 35px;
  font-size: 20px;
  padding-left:10px;
  background-color: #e8e8e8;
  box-sizing: border-box;
}
.ceil_100_35_2 {
  width: 100%;
  height: 35px;
  font-size: 20px;
  padding-left: 10px;
  background-color: #f8f4eb;
  box-sizing: border-box;
}
div {
  font-size: 18px;
}
</style>