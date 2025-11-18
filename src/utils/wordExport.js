import { saveAs } from "file-saver";
import { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, AlignmentType } from "docx";

// 创建表格单元格
function createCell(text, options = {}) {
  return new TableCell({
    children: [new Paragraph({ text, ...options })],
    width: { size: 100, type: WidthType.DXA },
    margins: { top: 100, bottom: 100, left: 100, right: 100 }
  });
}

// 创建表格行
function createRow(cells) {
  return new TableRow({ children: cells });
}

// 构建年龄分布表格
function buildAgeTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("总 计", { alignment: AlignmentType.CENTER }),
        createCell("＜10y", { alignment: AlignmentType.CENTER }),
        createCell("～20y", { alignment: AlignmentType.CENTER }),
        createCell("～30y", { alignment: AlignmentType.CENTER }),
        createCell("～40y", { alignment: AlignmentType.CENTER }),
        createCell("～50y", { alignment: AlignmentType.CENTER }),
        createCell("＞51y", { alignment: AlignmentType.CENTER }),
        createCell("平均年龄", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("5(3.3%)", { alignment: AlignmentType.CENTER }),
        createCell("12(8.0%)", { alignment: AlignmentType.CENTER }),
        createCell("25(16.7%)", { alignment: AlignmentType.CENTER }),
        createCell("45(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("38(25.3%)", { alignment: AlignmentType.CENTER }),
        createCell("25(16.7%)", { alignment: AlignmentType.CENTER }),
        createCell("(35.2)", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建性别比例表格
function buildGenderTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("总 数", { alignment: AlignmentType.CENTER }),
        createCell("男", { alignment: AlignmentType.CENTER }),
        createCell("女", { alignment: AlignmentType.CENTER }),
        createCell("男：女", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("95(63.3%)", { alignment: AlignmentType.CENTER }),
        createCell("55(36.7%)", { alignment: AlignmentType.CENTER }),
        createCell("1.73:1", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建病程表格
function buildDiseaseDurationTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("总 数", { alignment: AlignmentType.CENTER }),
        createCell("最短时间", { alignment: AlignmentType.CENTER }),
        createCell("最长时间", { alignment: AlignmentType.CENTER }),
        createCell("平均时间( )", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("1个月", { alignment: AlignmentType.CENTER }),
        createCell("8年", { alignment: AlignmentType.CENTER }),
        createCell("(3.2年)", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建感染途径表格
function buildInfectionRoutesTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("总 计", { alignment: AlignmentType.CENTER }),
        createCell("有偿供血", { alignment: AlignmentType.CENTER }),
        createCell("输入血制品", { alignment: AlignmentType.CENTER }),
        createCell("性传播", { alignment: AlignmentType.CENTER }),
        createCell("母婴垂直传播", { alignment: AlignmentType.CENTER }),
        createCell("吸 毒", { alignment: AlignmentType.CENTER }),
        createCell("原因不明", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("25(16.7%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("45(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("8(5.3%)", { alignment: AlignmentType.CENTER }),
        createCell("12(8.0%)", { alignment: AlignmentType.CENTER }),
        createCell("45(30.0%)", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建病情阶段表格
function buildDiseaseStagesTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("总人数", { alignment: AlignmentType.CENTER }),
        createCell("急性感染期", { alignment: AlignmentType.CENTER }),
        createCell("无症状感染期", { alignment: AlignmentType.CENTER }),
        createCell("艾滋病期", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("75(50.0%)", { alignment: AlignmentType.CENTER }),
        createCell("60(40.0%)", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建症状分布表格
function buildSymptomsTable() {
  // 模拟症状数据（实际项目中应该从API获取）
  const symptomData = {
    '发热': 45,
    '咳嗽': 38,
    '乏力': 52,
    '纳呆': 28,
    '腹泻': 32,
    '呕吐': 18,
    '气短': 25,
    '自汗': 35,
    '盗汗': 42,
    '恶心': 22,
    '脱发': 15,
    '头痛': 30,
    '胸痛': 20,
    '腹痛': 28,
    '腰痛': 25,
    '肌肉痛': 18,
    '关节痛': 22,
    '皮疹': 35,
    '皮肤瘙痒': 40,
    '月经失调': 12,
    '粘膜溃疡': 8,
    '口糜': 10,
    '疱疹': 15,
    '卡波西肉瘤': 5,
    '淋巴结肿大': 30
  };

  const symptoms = [
    ['发热', '恶心', '皮肤瘙痒'],
    ['咳嗽', '脱发', '月经失调'],
    ['乏力', '头痛', '粘膜溃疡'],
    ['纳呆', '胸痛', '口糜'],
    ['腹泻', '腹痛', '疱疹'],
    ['呕吐', '腰痛', '卡波西肉瘤'],
    ['气短', '肌肉痛', '淋巴结肿大'],
    ['自汗', '关节痛', ''],
    ['盗汗', '皮疹', '']
  ];

  const rows = symptoms.map(row => 
    createRow([
      createCell(row[0] || '', { alignment: AlignmentType.LEFT }),
      createCell(row[0] ? (symptomData[row[0]] || 0).toString() : '', { alignment: AlignmentType.CENTER }),
      createCell(row[1] || '', { alignment: AlignmentType.LEFT }),
      createCell(row[1] ? (symptomData[row[1]] || 0).toString() : '', { alignment: AlignmentType.CENTER }),
      createCell(row[2] || '', { alignment: AlignmentType.LEFT }),
      createCell(row[2] ? (symptomData[row[2]] || 0).toString() : '', { alignment: AlignmentType.CENTER })
    ])
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("症状", { alignment: AlignmentType.CENTER }),
        createCell("人数", { alignment: AlignmentType.CENTER }),
        createCell("症状", { alignment: AlignmentType.CENTER }),
        createCell("人数", { alignment: AlignmentType.CENTER }),
        createCell("症状", { alignment: AlignmentType.CENTER }),
        createCell("人数", { alignment: AlignmentType.CENTER })
      ]),
      ...rows
    ]
  });
}

// 主导出函数
export async function exportStatisticsToWord() {
  const doc = new Document({
    sections: [
      {
        children: [
          // 标题
          new Paragraph({ 
            text: "中医药治疗艾滋病试点项目", 
            heading: "Title",
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "临床技术情况调查表", 
            heading: "Title",
            alignment: AlignmentType.CENTER,
            spacing: { after: 400 }
          }),
          
          // 一、一般资料
          new Paragraph({ 
            text: "一、一般资料", 
            heading: "Heading1",
            spacing: { before: 200, after: 200 }
          }),
          
          // 1.患者年龄分布情况
          new Paragraph({ 
            text: "1.患者年龄分布情况",
            spacing: { before: 200, after: 200 }
          }),
          buildAgeTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 2.患者性别比例情况
          new Paragraph({ 
            text: "2.患者性别比例情况",
            spacing: { before: 200, after: 200 }
          }),
          buildGenderTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 3.患者病程情况
          new Paragraph({ 
            text: "3.患者病程情况",
            spacing: { before: 200, after: 200 }
          }),
          buildDiseaseDurationTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 4.患者感染的途径
          new Paragraph({ 
            text: "4.患者感染的途径",
            spacing: { before: 200, after: 200 }
          }),
          buildInfectionRoutesTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 5.入选患者病情阶段分布情况
          new Paragraph({ 
            text: "5.入选患者病情阶段分布情况",
            spacing: { before: 200, after: 200 }
          }),
          buildDiseaseStagesTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 6.入选患者主要证型分布情况
          new Paragraph({ 
            text: "6.入选患者主要证型分布情况：",
            spacing: { before: 200, after: 200 }
          }),
          buildSyndromeTypesTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 症状与体征分布情况
          new Paragraph({ 
            text: "症状与体征分布情况：",
            spacing: { before: 200, after: 200 }
          }),
          buildSymptomsTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 二、治疗情况
          new Paragraph({ 
            text: "二、治疗情况：",
            heading: "Heading1",
            spacing: { before: 200, after: 200 }
          }),
          new Paragraph({ 
            text: "治疗方法：中药汤剂、固定处方、其他中医疗法；",
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "治疗情况：",
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "接受中医、中西医结合治疗情况",
            spacing: { after: 200 }
          }),
          buildTreatmentTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 三、治疗结果
          new Paragraph({ 
            text: "三、治疗结果",
            heading: "Heading1",
            spacing: { before: 200, after: 200 }
          }),
          new Paragraph({ 
            text: "中医临床症状、体征、中医证候变化情况",
            spacing: { after: 200 }
          }),
          buildTcmEfficacyTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 证型疗效表格
          buildSyndromeEfficacyTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 临床主、次症状与体征治疗变化情况
          new Paragraph({ 
            text: "临床主、次症状与体征治疗变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildSymptomEfficacyTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 治疗前后患者体重变化情况
          new Paragraph({ 
            text: "治疗前后患者体重变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildWeightChangeTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 治疗前后患者感冒次数变化情况
          new Paragraph({ 
            text: "治疗前后患者感冒次数变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildColdFrequencyTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 治疗前后CD4变化情况
          new Paragraph({ 
            text: "治疗前后CD4变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildCD4ChangeTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 治疗前后病毒载量变化情况
          new Paragraph({ 
            text: "治疗前后病毒载量变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildVirusChangeTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 治疗前后淋巴细胞计数变化情况
          new Paragraph({ 
            text: "治疗前后淋巴细胞计数变化情况",
            spacing: { before: 200, after: 200 }
          }),
          buildLymphocyteChangeTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 中医、中西医结合组临床症状、体征变化情况比较
          new Paragraph({ 
            text: "中医、中西医结合组临床症状、体征变化情况比较",
            spacing: { before: 200, after: 200 }
          }),
          buildTreatmentComparisonTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 中医、中西医结合组治疗前后CD4变化情况比较
          new Paragraph({ 
            text: "中医、中西医结合组治疗前后CD4变化情况比较：",
            spacing: { before: 200, after: 200 }
          }),
          buildCD4ComparisonTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 中医、中西医结合组治疗前后病毒载量变化情况比较
          new Paragraph({ 
            text: "中医、中西医结合组治疗前后病毒载量变化情况比较",
            spacing: { before: 200, after: 200 }
          }),
          buildViralLoadComparisonTable(),
          new Paragraph({ text: "", spacing: { after: 200 } }),
          
          // 四、总结与讨论
          new Paragraph({ 
            text: "四、总结与讨论（总体阐述）",
            heading: "Heading1",
            spacing: { before: 200, after: 200 }
          }),
          new Paragraph({ 
            text: "1、XX试点艾滋病患者临床特点：",
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "2、XX试点艾滋病患者临床疗效：",
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "3、患者依从性：",
            spacing: { after: 200 }
          }),
          new Paragraph({ 
            text: "4、本试点项目经验与体会，存在问题；",
            spacing: { after: 200 }
          }),
        ],
      },
    ],
  });
  
  const blob = await Packer.toBlob(doc);
  saveAs(blob, "临床技术情况调查表.docx");
}

// 构建证型分布表格
function buildSyndromeTypesTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("证  型", { alignment: AlignmentType.CENTER }),
        createCell("急性期\nn(%)", { alignment: AlignmentType.CENTER }),
        createCell("无症状期\nn(%)", { alignment: AlignmentType.CENTER }),
        createCell("艾滋病期\nn(%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("热毒内蕴证", { alignment: AlignmentType.LEFT }),
        createCell("8(5.3%)", { alignment: AlignmentType.CENTER }),
        createCell("12(8.0%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("肝郁气滞证", { alignment: AlignmentType.LEFT }),
        createCell("5(3.3%)", { alignment: AlignmentType.CENTER }),
        createCell("18(12.0%)", { alignment: AlignmentType.CENTER }),
        createCell("10(6.7%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("肺脾两虚证", { alignment: AlignmentType.LEFT }),
        createCell("2(1.3%)", { alignment: AlignmentType.CENTER }),
        createCell("20(13.3%)", { alignment: AlignmentType.CENTER }),
        createCell("12(8.0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("气虚血瘀证", { alignment: AlignmentType.LEFT }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("18(12.0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("阴虚内热证", { alignment: AlignmentType.LEFT }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("8(5.3%)", { alignment: AlignmentType.CENTER }),
        createCell("3(2.0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("气阴两虚证", { alignment: AlignmentType.LEFT }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("2(1.3%)", { alignment: AlignmentType.CENTER }),
        createCell("2(1.3%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("脾肾阳虚证", { alignment: AlignmentType.LEFT }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("（其他）", { alignment: AlignmentType.LEFT }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("合计", { alignment: AlignmentType.LEFT }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("75(50.0%)", { alignment: AlignmentType.CENTER }),
        createCell("60(40.0%)", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建治疗情况表格
function buildTreatmentTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("中医治疗", { alignment: AlignmentType.CENTER }),
        createCell("中西医结合治疗", { alignment: AlignmentType.CENTER }),
        createCell("中医：中西医", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("60(40.0%)", { alignment: AlignmentType.CENTER }),
        createCell("90(60.0%)", { alignment: AlignmentType.CENTER }),
        createCell("2:3", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建中医疗效表格
function buildTcmEfficacyTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("总积分( )", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("90(60.0%)", { alignment: AlignmentType.CENTER }),
        createCell("45(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("(85.5)", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建证型疗效表格
function buildSyndromeEfficacyTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("证  型", { alignment: AlignmentType.CENTER }),
        createCell("例数", { alignment: AlignmentType.CENTER }),
        createCell("有效\nn(%)", { alignment: AlignmentType.CENTER }),
        createCell("稳定\nn(%)", { alignment: AlignmentType.CENTER }),
        createCell("无效\nn(%)", { alignment: AlignmentType.CENTER }),
        createCell("总积分( )", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("p", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("热毒内蕴证", { alignment: AlignmentType.LEFT }),
        createCell("35", { alignment: AlignmentType.CENTER }),
        createCell("25(71.4%)", { alignment: AlignmentType.CENTER }),
        createCell("8(22.9%)", { alignment: AlignmentType.CENTER }),
        createCell("2(5.7%)", { alignment: AlignmentType.CENTER }),
        createCell("(85.2)", { alignment: AlignmentType.CENTER }),
        createCell("(65.8)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("肝郁气滞证", { alignment: AlignmentType.LEFT }),
        createCell("33", { alignment: AlignmentType.CENTER }),
        createCell("18(54.5%)", { alignment: AlignmentType.CENTER }),
        createCell("12(36.4%)", { alignment: AlignmentType.CENTER }),
        createCell("3(9.1%)", { alignment: AlignmentType.CENTER }),
        createCell("(82.1)", { alignment: AlignmentType.CENTER }),
        createCell("(68.5)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("肺脾两虚证", { alignment: AlignmentType.LEFT }),
        createCell("34", { alignment: AlignmentType.CENTER }),
        createCell("20(58.8%)", { alignment: AlignmentType.CENTER }),
        createCell("10(29.4%)", { alignment: AlignmentType.CENTER }),
        createCell("4(11.8%)", { alignment: AlignmentType.CENTER }),
        createCell("(80.5)", { alignment: AlignmentType.CENTER }),
        createCell("(70.2)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("气虚血瘀证", { alignment: AlignmentType.LEFT }),
        createCell("33", { alignment: AlignmentType.CENTER }),
        createCell("15(45.5%)", { alignment: AlignmentType.CENTER }),
        createCell("12(36.4%)", { alignment: AlignmentType.CENTER }),
        createCell("6(18.2%)", { alignment: AlignmentType.CENTER }),
        createCell("(78.9)", { alignment: AlignmentType.CENTER }),
        createCell("(72.1)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("阴虚内热证", { alignment: AlignmentType.LEFT }),
        createCell("11", { alignment: AlignmentType.CENTER }),
        createCell("8(72.7%)", { alignment: AlignmentType.CENTER }),
        createCell("2(18.2%)", { alignment: AlignmentType.CENTER }),
        createCell("1(9.1%)", { alignment: AlignmentType.CENTER }),
        createCell("(75.2)", { alignment: AlignmentType.CENTER }),
        createCell("(65.8)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("气阴两虚证", { alignment: AlignmentType.LEFT }),
        createCell("4", { alignment: AlignmentType.CENTER }),
        createCell("4(100%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("(70.5)", { alignment: AlignmentType.CENTER }),
        createCell("(60.2)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("脾肾阳虚证", { alignment: AlignmentType.LEFT }),
        createCell("0", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("0(0%)", { alignment: AlignmentType.CENTER }),
        createCell("(0)", { alignment: AlignmentType.CENTER }),
        createCell("(0)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("合  计", { alignment: AlignmentType.LEFT }),
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("90(60.0%)", { alignment: AlignmentType.CENTER }),
        createCell("44(29.3%)", { alignment: AlignmentType.CENTER }),
        createCell("16(10.7%)", { alignment: AlignmentType.CENTER }),
        createCell("(82.1)", { alignment: AlignmentType.CENTER }),
        createCell("(68.5)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建症状疗效表格
function buildSymptomEfficacyTable() {
  const symptoms = [
    '发热', '咳嗽', '乏力', '纳呆', '腹泻', '呕吐', '气短', '自汗', '盗汗',
    '恶心', '脱发', '头痛', '胸痛', '腹痛', '肌肉痛', '关节痛', '腰痛',
    '皮肤瘙痒', '月经失调', '皮疹', '粘膜溃疡', '口靡', '疱疹', '卡波西肉瘤', '淋巴结肿大'
  ];

  const rows = symptoms.map(symptom => 
    createRow([
      createCell(symptom, { alignment: AlignmentType.LEFT }),
      createCell("150", { alignment: AlignmentType.CENTER }),
      createCell("90(60.0%)", { alignment: AlignmentType.CENTER }),
      createCell("45(30.0%)", { alignment: AlignmentType.CENTER }),
      createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
      createCell("(85.2)", { alignment: AlignmentType.CENTER }),
      createCell("(65.8)", { alignment: AlignmentType.CENTER }),
      createCell("", { alignment: AlignmentType.CENTER }),
      createCell("", { alignment: AlignmentType.CENTER })
    ])
  );

  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("症 状", { alignment: AlignmentType.CENTER }),
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("有效", { alignment: AlignmentType.CENTER }),
        createCell("稳定", { alignment: AlignmentType.CENTER }),
        createCell("无效", { alignment: AlignmentType.CENTER }),
        createCell("积分变化( )", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      ...rows
    ]
  });
}

// 构建体重变化表格
function buildWeightChangeTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("增 加", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("减 轻", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("75(50.0%)", { alignment: AlignmentType.CENTER }),
        createCell("60(40.0%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("(65.2)", { alignment: AlignmentType.CENTER }),
        createCell("(68.5)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建感冒次数变化表格
function buildColdFrequencyTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("增 加", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("减 轻", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("10(6.7%)", { alignment: AlignmentType.CENTER }),
        createCell("45(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("95(63.3%)", { alignment: AlignmentType.CENTER }),
        createCell("(3.2)", { alignment: AlignmentType.CENTER }),
        createCell("(1.8)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建CD4变化表格
function buildCD4ChangeTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("( )", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("85(56.7%)", { alignment: AlignmentType.CENTER }),
        createCell("50(33.3%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("(285)", { alignment: AlignmentType.CENTER }),
        createCell("(325)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建病毒载量变化表格
function buildVirusChangeTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("80(53.3%)", { alignment: AlignmentType.CENTER }),
        createCell("55(36.7%)", { alignment: AlignmentType.CENTER }),
        createCell("15(10.0%)", { alignment: AlignmentType.CENTER }),
        createCell("(12500)", { alignment: AlignmentType.CENTER }),
        createCell("(8500)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建淋巴细胞计数变化表格
function buildLymphocyteChangeTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("150", { alignment: AlignmentType.CENTER }),
        createCell("(1.2)", { alignment: AlignmentType.CENTER }),
        createCell("(1.5)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建治疗比较表格
function buildTreatmentComparisonTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("组   别", { alignment: AlignmentType.CENTER }),
        createCell("例  数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("总有效率", { alignment: AlignmentType.CENTER }),
        createCell("X2 值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("（%）", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中  医", { alignment: AlignmentType.LEFT }),
        createCell("60", { alignment: AlignmentType.CENTER }),
        createCell("35(58.3%)", { alignment: AlignmentType.CENTER }),
        createCell("18(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("7(11.7%)", { alignment: AlignmentType.CENTER }),
        createCell("88.3", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中西医", { alignment: AlignmentType.LEFT }),
        createCell("90", { alignment: AlignmentType.CENTER }),
        createCell("55(61.1%)", { alignment: AlignmentType.CENTER }),
        createCell("27(30.0%)", { alignment: AlignmentType.CENTER }),
        createCell("8(8.9%)", { alignment: AlignmentType.CENTER }),
        createCell("91.1", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建CD4比较表格
function buildCD4ComparisonTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("组  别", { alignment: AlignmentType.CENTER }),
        createCell("例 数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("差值", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中医", { alignment: AlignmentType.LEFT }),
        createCell("60", { alignment: AlignmentType.CENTER }),
        createCell("32(53.3%)", { alignment: AlignmentType.CENTER }),
        createCell("20(33.3%)", { alignment: AlignmentType.CENTER }),
        createCell("8(13.3%)", { alignment: AlignmentType.CENTER }),
        createCell("280", { alignment: AlignmentType.CENTER }),
        createCell("310", { alignment: AlignmentType.CENTER }),
        createCell("30", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中西医", { alignment: AlignmentType.LEFT }),
        createCell("90", { alignment: AlignmentType.CENTER }),
        createCell("53(58.9%)", { alignment: AlignmentType.CENTER }),
        createCell("30(33.3%)", { alignment: AlignmentType.CENTER }),
        createCell("7(7.8%)", { alignment: AlignmentType.CENTER }),
        createCell("288", { alignment: AlignmentType.CENTER }),
        createCell("335", { alignment: AlignmentType.CENTER }),
        createCell("47", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
}

// 构建病毒载量比较表格
function buildViralLoadComparisonTable() {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      createRow([
        createCell("组  别", { alignment: AlignmentType.CENTER }),
        createCell("例数", { alignment: AlignmentType.CENTER }),
        createCell("有 效", { alignment: AlignmentType.CENTER }),
        createCell("稳 定", { alignment: AlignmentType.CENTER }),
        createCell("无 效", { alignment: AlignmentType.CENTER }),
        createCell("治疗前", { alignment: AlignmentType.CENTER }),
        createCell("治疗后", { alignment: AlignmentType.CENTER }),
        createCell("差 值", { alignment: AlignmentType.CENTER }),
        createCell("t值", { alignment: AlignmentType.CENTER }),
        createCell("P", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("n", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("n(%)", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("( ）", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中医", { alignment: AlignmentType.LEFT }),
        createCell("60", { alignment: AlignmentType.CENTER }),
        createCell("30(50.0%)", { alignment: AlignmentType.CENTER }),
        createCell("22(36.7%)", { alignment: AlignmentType.CENTER }),
        createCell("8(13.3%)", { alignment: AlignmentType.CENTER }),
        createCell("(12800)", { alignment: AlignmentType.CENTER }),
        createCell("(9200)", { alignment: AlignmentType.CENTER }),
        createCell("(3600)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ]),
      createRow([
        createCell("中西医", { alignment: AlignmentType.LEFT }),
        createCell("90", { alignment: AlignmentType.CENTER }),
        createCell("50(55.6%)", { alignment: AlignmentType.CENTER }),
        createCell("33(36.7%)", { alignment: AlignmentType.CENTER }),
        createCell("7(7.8%)", { alignment: AlignmentType.CENTER }),
        createCell("(12300)", { alignment: AlignmentType.CENTER }),
        createCell("(8200)", { alignment: AlignmentType.CENTER }),
        createCell("(4100)", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER }),
        createCell("", { alignment: AlignmentType.CENTER })
      ])
    ]
  });
} 