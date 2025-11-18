<script>
export default {
  name: "Home"
}
</script>

<template>
    <div>
      <el-table :data="users">
        <el-table-column label="ID" prop="id"></el-table-column>
        <el-table-column label="用户名" prop="username"></el-table-column>
        <el-table-column label="姓名" prop="name"></el-table-column>
        <el-table-column label="地址" prop="address"></el-table-column>
      </el-table>

    </div>
</template>

<style scoped>

</style>