// api/patient.js
import request from '@/utils/request'

export default {
    // 1 患者年龄分布
    getAgeDistribution() {
        return request.get('/data/age')
    },

    // 2 患者性别比例
    getGenderRatio() {
        return request.get('/data/gender')
    },

    // 3 患者病程情况
    getDiseaseDuration() {
        return request.get('/data/illnesstime')
    },

    // 4 感染途径分布
    getInfectionRoutes() {
        return request.get('/data/Transmissionroute')
    },

    // 5 病情阶段分布
    getDiseaseStages() {
        return request.get('/data/Diagnosisillness')
    },

    // 6 主要证型分布
    getSyndromeTypes() {
        return request.get('/data/evidencetypes')
    },

    // 7 症状与体征分布
    getSymptomDistribution() {
        return request.get('data/bodytype')
    },

    // 8 治疗情况
    getTreatmentMethods() {
        return request.get('data/treatmentplan')
    },

    // 9 治疗结果 - 症状变化主
    getTcmChanges() {
        return request.get('/data/treaResult')
    },

    // 10 治疗结果 - 症状变化次
    getSymptoms() {
        return request.get('data/treaSize')
    },

    // 11 治疗前后体重变化
    getWeightChanges() {
        return request.get('/data/treaWeight')
    },

    // 12 治疗前后感冒次数变化
    getColdChange() {
        return request.get('/data/treaCold')
    },

    // 13 CD4变化情况
    getCD4Changes() {
        return request.get('/data/treaCd4')
    },

    // 14 病毒载量变化
    getViralLoadChanges() {
        return request.get('/data/treaViral')
    },

    // 15 淋巴载量变化
    getLymphocyteChange() {
        return request.get('/data/treaLymphocyte')
    },

    // 16 中医与中西医结合疗效比较
    getTreatmentComparison() {
        return request.get('/data/treaZhongyijijixinglinchangzhuangtai')
    },

    // 17 CD4变化情况比较
    getCD4Comparison() {
        return request.get('/data/treaZhongyijijixingcd4')
    },

    // 18 病毒载量变化情况
    getViralLoadComparison() {
        return request.get('/data/treaZhongyijijixingviral')
    }
}
