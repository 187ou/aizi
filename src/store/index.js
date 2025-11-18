import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    patientfivuse: {
      id: localStorage.getItem('patientfivuseid') || '', // 从 localStorage 获取病人初诊id
    },
    adminuser: {
      name: localStorage.getItem('adminuserName') || '', // 从 localStorage 获取用户名
    },
    patientagruse: {
      id: localStorage.getItem('patientagruseid') || '', // 从 localStorage 获取病人复诊id
    },
    patientfivusepri: {
      id: localStorage.getItem('patientfivusepriid') || '', // 从 localStorage 获取初诊用户身份证
    },
    patientedit: {
      idc: localStorage.getItem('patienteditidc') || '', //编辑用户身份证存储
    },
  },
  getters: {
    getpatientfivuse: (state) => state.patientfivuse,
    getpatientfivusepri: (state) => state.patientfivusepri,
    getpatientagruse: (state) => state.patientagruse,
    getadminuser: (state) => state.adminuser.name,
    getpatientedit: (state) => state.patientedit,
  },
  mutations: {
    setpatientfivuse(state, id) {
      state.patientfivuse.id = id;
      localStorage.setItem('patientfivuseid', id); // 存储到 localStorage
    },
    setpatientfivusepri(state, id) {
      state.patientfivusepri.id = id;
      localStorage.setItem('patientfivuseidpri', id); // 存储到 localStorage
    },
    setpatientagruse(state, id) {
      state.patientagruse.id = id;
      localStorage.setItem('patientagruseid', id); // 存储到 localStorage
    },
    setAdminUser(state, name) {
      state.adminuser.name = name;
      localStorage.setItem('adminuserName', name); // 存储到 localStorage
    },
    setpatientedit(state, idc) {
      state.patientedit.idc = idc;
      localStorage.setItem('patienteditidc', idc); // 存储到 localStorage
    },
  },
  actions: {
    updatepatientfivuse({ commit }, id) {
      commit('setpatientfivuse', id);
    },
    updatepatientfivusepri({ commit }, id) {
      commit('setpatientfivusepri', id);
    },
    updatepatientagruse({ commit }, id) {
      commit('setpatientagruse', id);
    },
    updateAdminUser({ commit }, name) {
      commit('setAdminUser', name); // 更新 Vuex 状态并同步到 localStorage
    },
    updatepatientedit({ commit }, idc) {
      commit('setpatientedit', idc);
    },
  },
  modules: {},
})
