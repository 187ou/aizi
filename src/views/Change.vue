<template>
  <div class="cha_bg">
    <div class="cha_container" style="display: flex; background-color: white;height: 400px; width: 300px; border-radius: 5px; overflow: hidden;margin-left: 470px;margin-top: 70px;">
      <div style="flex: 1; display: flex; align-items: center; justify-content: center">
        <el-form :model="user" style="width: 80%" :rules="rules" ref="registerRef">
          <div style="font-size: 20px; font-weight: bold; text-align: center; margin-bottom: 20px">请修改您的密码</div>
          <el-form-item prop="account">
            <el-input prefix-icon="el-icon-user" size="medium" placeholder="请输入账号"
                      v-model="user.account"></el-input>
          </el-form-item>
          <el-form-item prop="password">
            <el-input prefix-icon="el-icon-lock" size="medium" show-password placeholder="请输入原密码"
                      v-model="user.password"></el-input>
          </el-form-item>
          <el-form-item prop="newpassword">
            <el-input prefix-icon="el-icon-lock" size="medium" show-password placeholder="请输入新密码"
                      v-model="user.newpassword"></el-input>
          </el-form-item>
          <el-form-item prop="confirmPass">
            <el-input prefix-icon="el-icon-lock" size="medium" show-password placeholder="请确认密码"
                      v-model="user.confirmPass"></el-input>
          </el-form-item>

          <el-form-item>
            <el-button type="info" style="width: 100%;background-color: #1890ff" @click="Change">确认修改</el-button>
          </el-form-item>

        </el-form>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "Change",
  data() {
    const validatePassword = (rule, confirmPass, callback) => {
      if (confirmPass === '') {
        callback(new Error('请确认密码'))
      } else if (confirmPass !== this.user.newpassword) {
        callback(new Error('两次输入的密码不一致'))
      } else {
        callback()
      }
    }

    return {
      user: {
        account: '',
        password: '',
        newpassword: '',
        confirmPass: ''
      },
      rules: {
        account: [
          { required: true, message: '请输入账号', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入原密码', trigger: 'blur' }
        ],
        newpassword: [
          { required: true, message: '请输入新密码', trigger: 'blur' }
        ],
        confirmPass: [
          { validator: validatePassword, trigger: 'blur' }
        ]
      }
    }
  },
  created() {},
  methods: {
    // 校验账号和密码
    validateForm() {
      const accountRegex = /^[0-9]{6,11}$/;  // 账号为6-11位数字
      const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{7,}$/;  // 密码必须含有字母和数字，且长度大于6

      if (!accountRegex.test(this.user.account)) {
        this.$message.warning('账号应为6-11位数字');
        return false;
      }

      if (!passwordRegex.test(this.user.password)) {
        this.$message.warning('原密码应包含字母与数字，且长度大于6位');
        return false;
      }

      if (!passwordRegex.test(this.user.newpassword)) {
        this.$message.warning('新密码应包含字母与数字，且长度大于6位');
        return false;
      }

      if (this.user.newpassword !== this.user.confirmPass) {
        this.$message.warning('两次密码输入不一致');
        return false;
      }

      return true;
    },

    // 修改密码的处理方法
    Change() {
      // 先进行表单验证
      if (this.validateForm()) {
        this.$request.post('/change', this.user).then(res => {
          if (res.code === '200') {
            this.$router.push('/login')
            this.$message.success('密码修改成功')
          } else {
            this.$message.error(res.msg)
          }
        })
      }
    }
  }
}
</script>

<style scoped>
.cha_bg {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: url("../assets/login.png");
  background-size: 100% 900px;
}
.cha_container {
  display: flex;
  background-image: url("../assets/c_bg.png");
  width: 300px;
  border-radius: 5px;
  height: 400px;
  margin-right: 480px;
  margin-top: 60px;
}
</style>
