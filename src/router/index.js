import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'HomeView',
    component: ()=>import("../views/HomeView.vue"),
    redirect:'/login',
    meta:{
      title:"中医电子病历登记系统",
    },
    children:[
     {
        path: '/fiv_patient_baseim',
        name:'fiv_patient_baseim',
        component: ()=>import('../views/patientfiv/fiv_patient_baseim.vue')
      }
      ,{
        path: '/fiv_patient_currentdad',
        name:'fiv_patient_currentdad',
        component: ()=>import('../views/patientfiv/fiv_patient_currentdad.vue')
      }
      ,{
        path: '/fiv_patient_prsigni',
        name:'fiv_patient_prsigni',
        component: ()=>import('../views/patientfiv/fiv_patient_prsigni.vue')
      }
      ,{
        path: '/fiv_patient_PRO',
        name:'fiv_patient_PRO',
        component: ()=>import('../views/patientfiv/fiv_patient_pro.vue')
      }
      ,{
        path: '/fiv_patient_sczl',
        name:'fiv_patient_sczl',
        component: ()=>import('../views/patientfiv/fiv_patient_sczl.vue')
      }
      ,{
        path: '/test',
        name:'test',
        component: ()=>import('../views/patientfiv/test.vue')
        }
        ,{
            path: '/agr_patient_prsigni',
            name:'agr_patient_prsigni',
            component: ()=>import('../views/patientagr/agr_patient_prsigni.vue')
        }
        ,{
            path: '/agr_patient_pro',
            name:'agr_patient_pro',
            component: ()=>import('../views/patientagr/agr_patient_pro.vue')
        }
        ,{
            path: '/agr_patient_sczl',
            name:'agr_patient_sczl',
            component: ()=>import('../views/patientagr/agr_patient_sczl.vue')
        }
        ,{
            path: '/statistics',
            name:'statistics',
            component: ()=>import('../views/statistics.vue'),
        }
        ,{
            path: '/attachments1',
            name:'attachments1',
            component: ()=>import('../views/attachments1.vue')
        }
        ,{
            path: '/attachments2',
            name:'attachments2',
            component: ()=>import('../views/attachments2.vue')
        }
        ,{
            path: '/attachments3',
            name:'attachments3',
            component: ()=>import('../views/attachments3.vue')
        }
        ,{
            path: '/informed_consent',
            name:'informed_consent',
            component: ()=>import('../views/informed_consent.vue')
        }
        ,{
            path: '/supplementary_medical_record',
            name:'supplementary_medical_record',
            component: ()=>import('../views/supplementary_medical_record.vue')
        }
        ,{
            path: '/export',
            name:'export',
            component: ()=>import('../views/export.vue')
        }
        ,{
            path: '/println',
            name:'println',
            component: ()=>import('../views/println.vue')
        }
        ,{
            path: '/patientall',
            name:'patientall',
            component: ()=>import('../views/patientall.vue')
        }
        ,{
            path: '/patientallagr',
            name:'patientallagr',
            component: ()=>import('../views/patientallagr.vue')
        }
        ,{
            path: '/test2',
            name:'test2',
            component: ()=>import('../views/test2.vue')
        }
        ,{
            path: '/leadinto',
            name:'leadinto',
            component: ()=>import('../views/leadinto.vue')
        },
        {
            path: '/summary',
            name: 'summary',
            component: () => import('@/views/SummaryPage.vue')
        }
    ]
  },

  {
    path: '/login',
    name:'LoginDo',
    component: ()=> import('../views/Login.vue')
  },{
    path: '/register',
    name:'Regis_ter',
    component: ()=>import('../views/Register.vue')
  },{
        path: '/change',
        name:'Change',
        component: ()=>import('../views/Change.vue')
  },
  {
    path: '/man',
    name:'Man',
    component: ()=>import('../views/man.vue')
  }


]

const router = new VueRouter({
  routes
})

export default router
