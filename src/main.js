import Vue from 'vue'
import './plugins/axios'
import App from './App.vue'
import router from './router'
import './plugins/element.js'
import store from './store'
import request from "@/utils/request"
import VueRouter from "vue-router"
import '@/assets/css/iconfont/iconfont.css'

Vue.config.productionTip = false
Vue.prototype.$request=request
// const originalPush = VueRouter.prototype.push
// VueRouter.prototype.push = function push(location) {
//   return originalPush.call(this, location).catch(err => err)
// }

import JsonExcel from 'vue-json-excel'
Vue.component('downloadExcel', JsonExcel)

// main.js
import htmlToPdf from '@/utils/htmlToPdf'
Vue.use(htmlToPdf)

import Print from 'vue-print-nb'
Vue.use(Print) // 注册

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
