<template>
  <div class="reg_bg">
    <div style="display: flex; background-color: white;width:300px;height: 450px; border-radius: 5px; overflow: hidden;margin-left: 475px;margin-top: 60px" class="reg_container">
      <div style="flex: 1; display: flex; align-items: center; justify-content: center;">
        <el-form :model="user" style="width: 85%;" :rules="rules" ref="registerRef;">
          <div style="font-size: 20px; font-weight: bold; text-align: center; margin-bottom: 20px">
            中医艾滋病病历录入系统
          </div>
          <el-form-item label="姓名" prop="name" label-width="60px" :rules="rules.name" class="custom-form-item">
            <div class="input-wrapper">
              <el-input prefix-icon="el-icon-user" size="medium" placeholder="请输入姓名" v-model="user.name" class="input-field"></el-input>
            </div>
          </el-form-item>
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
          <el-form-item label="确认密码" prop="confirmPass" label-width="80px" :rules="rules.confirmPass" class="custom-form-item">
            <div class="input-wrapper">
              <el-input prefix-icon="el-icon-lock" size="medium" show-password placeholder="请确认密码" v-model="user.confirmPass" class="input-field"></el-input>
            </div>
          </el-form-item>


          <el-form-item>
            <el-button type="info" style="width: 100%;background-color: #1890ff" @click="register">注 册</el-button>
          </el-form-item>
          <div style="display: flex">
            <div style="flex: 1">已经有账号了？请 <span style="color: #6e77f2; cursor: pointer"
                                                       @click="$router.push('/login')">登录</span></div>
          </div>
        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Regis_ter",
  data() {
    const validatePassword = (rule, confirmPass, callback) => {
      if (confirmPass === '') {
        callback(new Error('请确认密码'))
      } else if (confirmPass !== this.user.password) {
        callback(new Error('两次输入的密码不一致'))
        this.st = 'no'
      } else {
        this.st = "pass"
        callback()
      }
    }

    return {
      user: {
        account: '',
        password: '',
        confirmPass: '',
        name:''
      },
      st: 'pass',
      rules: {
        name: [
          { required: true, message: '请输入姓名', trigger: 'blur' }
        ],
        account: [
          { required: true, message: '请输入账号', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' }
        ],
        confirmPass: [
          { validator: validatePassword, trigger: 'blur' }
        ]
      }
    }
  },
  created() {},
  methods: {
    handleBlur() {
      // 手动触发验证规则，校验账号是否为空
      this.$refs.registerRef.validateField('account')
    },

    // 校验账号和密码
    validateForm() {
      const accountRegex = /^[0-9]{6,11}$/;  // 账号为6-11位数字
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{7,}$/;  // 密码必须含有字母和数字，且长度大于6

      if (!accountRegex.test(this.user.account)) {
        this.$message.warning('账号应为6-11位数字');
        return false;
      }

      if (!passwordRegex.test(this.user.password)) {
        this.$message.warning('密码应包含字母与数字，且长度大于6位');
        return false;
      }

      if (this.user.password !== this.user.confirmPass) {
        this.$message.warning('两次密码输入不一致');
        return false;
      }

      return true;
    },

    // 点击注册按钮时的注册方法
    register() {
      // 先进行表单验证
      if (this.validateForm()) {
        this.$request.post('/register', this.user).then(res => {
          if (res.code === '200') {
            this.$router.push('/login');
            this.$message.success('注册成功');
          } else {
            this.$message.error(res.msg);
          }
        });
      }
    }
  }
}
</script>

<style scoped>
.reg_bg {
  background: url("../assets/login.png");
  background-size: 100% 117%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.reg_container {
  display: flex;
  background-image: url("../assets/c_bg.png");
  width: 300px;
  border-radius: 5px;
  height: 350px;
  margin-right: 480px;
  margin-bottom: 50px;
}
</style>
