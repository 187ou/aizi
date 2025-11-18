<template>
  <div class="rooM">
    <!-- 搜索区域 -->
    <div class="header_rooM">
      <el-input v-model="input" placeholder="请输入病人身份证" style="width: 400px"></el-input>
      <el-button type="primary" class="dio_rooM" style="margin:0 5px;" @click="idc_s()" plain>查询</el-button>
      <el-button plain type="warning" @click="reset()" style="height:40px;margin-right: 10px">重置</el-button>
      <!--  -->
    </div>
    <!-- 表格 -->
    <div class="content_rooM">
      <el-table :data="tableData" style="width: 100%">
        <!--        <el-table-column prop="id" label="ID" width="120"></el-table-column>-->
        <el-table-column prop="name" label="姓名"  width="80%">
        </el-table-column>
        <el-table-column prop="identification_card" label="身份证" >
        </el-table-column>
        <el-table-column prop="telephone" label="电话" >
        </el-table-column>
        <el-table-column style="width:300px" prop="op" label="操作" class="op_dorm">
          <template slot-scope="scope">
            <el-button size="mini" @click="handleEdit(scope.row.identification_card)" plain>
              打印
            </el-button>
            <el-button size="mini" @click="exprots(scope.row.identification_card)" plain>
              导出
            </el-button>
            <el-button size="mini" @click="edits(scope.row.fvr_id,scope.row.identification_card)" plain>
              编辑
            </el-button>
            <el-button
                size="mini"
                type="danger"
                @click="handleDelete(scope.row.fvr_id)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

    </div>
    <!-- 分页 -->
    <div class="block" style="margin-top: 20px;margin-left: 35%">
      <el-pagination
          @current-change="handleCurrentChange"
          :current-page="pageNum"
          background
          :page-sizes="[100, 200, 300, 400]"
          :page-size="5"
          layout="total, prev, pager, next"
          :total="total">
      </el-pagination>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  data() {
    return {
      input: null,
      idc:"",
      PageSize:7,
      pageNum:1,//当前页码
      total:10,
      tableData: [],
      formLabelWidth: "120px",
      tableshow:true
    };
  },
  mounted() {
    this.load()
  },
  methods: {
    // 编辑事件
    handleEdit(idc) {
      // 在第一个页面中，获取用户名后更新 Vuex
      this.$store.dispatch('updatepatientfivusepri',idc);
      this.$router.push('/println');
    },
    exprots(idc){
      this.$store.dispatch('updatepatientfivusepri',idc);
      this.$router.push('/export');
    },
    edits(id,idc){
      this.$store.dispatch('updatepatientfivuse', id);
      this.$store.dispatch('updatepatientedit', idc);
      this.$router.push('/fiv_patient_baseim');
    },
    //分页查询
    load(){
      this.$request.get("/patientfvr/selectByPage",{
        params:{
          pageNum:this.pageNum,
          pageSize:this.PageSize,
        }
      }).then(res=>{
        this.total=res.data.total
        this.tableData=res.data.person_list
      })
    },
    reset(){
      this.load()
      this.input=null
    },
    // 切换页面
    handleCurrentChange(pagNumber){
      this.pageNum=pagNumber;
      if(this.input==null){
        this.load()
      }else{
        this.idc_s()
      }
    },
    //删除事件
    handleDelete(fvr_id) {
      this.$confirm('您确认删除吗？', '确认删除', {type: "warning"}).then(response => {
        this.$request.delete('/patientfvr/delete/' + fvr_id).then(res => {
          if (res.code === '200') {   // 表示操作成功
            this.$message.success('操作成功')
            location.reload();
            // this.load(1)
          } else {
            this.$message.error(res.msg)  // 弹出错误的信息
          }
        })
      }).catch(() => {
      })
    },
    idc_s() {
      this.$request.get("/patientfvr/selectByPagename",{
        params:{
          pageNum:this.pageNum,
          pageSize:this.PageSize,
          idc:this.input
        }
      }).then(res=>{
        this.total=res.data.total
        this.tableData=res.data.person_list
      })
    }
  },
};
</script>

<style>
.rooM {
  margin: 20px;
}

.rooM .header_rooM {
  display: flex;
}

.dio_rooM {
  color: white;
}

.header_rooM {
  margin-bottom: 50px;
}
</style>