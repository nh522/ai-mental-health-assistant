<template>
  <div class="navbar">
    <div class="flex-box">
    <el-button @click="handleCollapse">
    <el-icon><Expand /></el-icon>
    </el-button>
    <p class="page-title">{{ route.meta.title }}</p>
    </div> 
    <div class="flex-box"></div>
    <el-dropdown @command="handleCommand">
      <div class="flex-box">
        <el-avatar src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
        <p class="user-name">用户名称</p>
        <el-icon><ArrowDown /></el-icon>
      </div>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item  command="logout">
            退出登录
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>
<script setup>
import { Expand } from '@element-plus/icons-vue';
import { useAdminStore } from '@/stores/admin'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { logout } from '@/api/admin'

const adminStore = useAdminStore()
const router = useRouter()
const route = useRoute()

const handleCommand = (command) => {
  console.log(command);
  if (command === 'logout') {
    // 退出登录
    ElMessageBox.confirm('退出登录成功', '提示', {
      confirmButtonText: '确定退出',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      logout().then(res => {
        //清空token和userInfo信息
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        ElMessage.success('退出登录成功')
        router.push('/auth/login')
      })
    })
  }
}

const handleCollapse = () => {
  adminStore.toggleCollapsed()
}

// import { useRouter } from 'vue-router'
// const router = useRouter()
</script>
<style lang="scss" scoped>
.navbar {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 15px;
  background: white;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  border-bottom: 1px solid #e5e7eb;
  .flex-box {
  display: flex;
  align-items: center;
  justify-content: center;
}
.page-title {
  margin-left: 20px;
  font-size: 26px;
  font-weight: bold;
  color: #1f2937;
}
}
</style>
