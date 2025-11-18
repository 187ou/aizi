<template>
  <div class="log_bg">
    <div class="login-container">
      <div class="form-container">
        <el-form :model="user" style="width: 80%;" :rules="rules" ref="loginRef">
          <div class="form-title">
            中医艾滋病病历录入系统
          </div>
          <el-form-item label="账号" prop="account" label-width="60px" :rules="rules.account" class="custom-form-item">
            <div class="input-wrapper">
              <el-input
                  prefix-icon="el-icon-user"
                  size="medium"
                  placeholder="请输入账号"
                  v-model="user.account"
                  class="input-field">
              </el-input>
            </div>
          </el-form-item>

          <el-form-item label="密码" prop="password" label-width="60px" :rules="rules.password" class="custom-form-item">
            <div class="input-wrapper">
              <el-input prefix-icon="el-icon-lock" size="medium" show-password placeholder="请输入密码" v-model="user.password" class="input-field"></el-input>
            </div>
          </el-form-item>

          <el-form-item>
            <el-button type="primary" style="width: 100%" @click="login">登 录</el-button>
          </el-form-item>

          <div class="register-link">
            <div>还没有账号？请 <span class="register-text" @click="$router.push('/register')">注册</span></div>
          </div>
        </el-form>
      </div>
    </div>

    <el-dialog title="忘记密码" :visible.sync="forgetPassDialogVis" width="30%">
      <el-form :model="forgetUserForm" label-width="80px" style="padding-right: 20px">
        <el-form-item label="用户名">
          <el-input v-model="forgetUserForm.account" autocomplete="off" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item label="手机号">
          <el-input v-model="forgetUserForm.phone" autocomplete="off" placeholder="请输入手机号"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="forgetPassDialogVis = false">取 消</el-button>
        <el-button type="primary" @click="resetPassword">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: "LoginDo",
  data() {
    return {

      forgetUserForm: {},   // 忘记密码的表单数据
      forgetPassDialogVis: false,
      code: '',  // 验证码组件传递过来的code
      user: {
        account: '',
        password: '',
      },
      rules: {

        account: [
          { required: true, message: '请输入账号', trigger: 'blur' },
          { validator: this.validateAccount, trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { validator: this.validatePassword, trigger: 'blur' }
        ],
        code: [
          { validator: true, trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    // 校验账号：6-11位数字
    validateAccount(rule, value, callback) {
      const accountRegex = /^[0-9]{6,11}$/;
      if (!value) {
        callback(new Error('请输入账号'));
      } else if (!accountRegex.test(value)) {
        callback(new Error('账号应为6-11位数字'));
      } else {
        callback();
      }
    },

    // 校验密码：包含字母与数字，且长度大于6位
    validatePassword(rule, value, callback) {
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{7,}$/;
      if (!value) {
        callback(new Error('请输入密码'));
      } else if (!passwordRegex.test(value)) {
        callback(new Error('密码应包含字母与数字，且长度大于6位'));
      } else {
        callback();
      }
    },

    handleForgetPass() {
      // 初始化表单的数据
      this.forgetUserForm = {};
      this.forgetPassDialogVis = true;
    },

    resetPassword() {
      this.$request.put('/password', this.forgetUserForm).then(res => {
        if (res.code === '200') {
          this.$message.success('重置成功');
          this.forgetPassDialogVis = false;
        } else {
          this.$message.error(res.msg);
        }
      });
    },

    login() {
      this.$refs['loginRef'].validate((valid) => {
        if (valid) {
          // 验证通过
          this.$request.post('/login', this.user).then(res => {
            if (res.code === '200') {
              // 在第一个页面中，获取用户id后更新 Vuex
              this.$store.dispatch('updatepatientfivuse', "");
              this.$store.dispatch('updateAdminUser', res.data.name);
              this.$store.dispatch('updatepatientedit',null);

              this.$router.push('/patientall');
              this.$message.success('登录成功');

            } else {
              this.$message.error(res.msg);
            }
          });
        }
      });
    }
  }
}
</script>

<style scoped>
.log_bg {
  background: url("../assets/login.png");
  background-size: 100% 102%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Container */
.login-container {
  display: flex;
  background-image: url("../assets/c_bg.png");
  width: 300px;
  border-radius: 5px;
  height: 350px;
  //margin-right: 30px;
  margin-bottom: 5%;
}

/* Form container */
.form-container {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Title */
.form-title {
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
}

/* Custom form item */
.custom-form-item .el-form-item__label {
  color: #000;
  font-weight: normal;
  padding-right: 10px;
}

/* Input wrapper */
.input-wrapper {
  display: flex;
  align-items: center;
  width: 100%;
}

/* Input field style */
.input-field {
  flex: 1;
}

/* Register link style */
.register-link {
  display: flex;
}

.register-text {
  color: #0f9876;
  cursor: pointer;
}

/* 去除红色星号 */
.custom-form-item .el-form-item__label.is-required::after {
  content: none !important;
}
</style>
