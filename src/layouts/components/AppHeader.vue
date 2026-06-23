<script setup lang="ts">
import useUserStore from '@/stores/user'
import { useLogout } from '@/hooks/useAuth'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  BellOutlined,
  UserOutlined,
  SettingOutlined,
  LogoutOutlined,
  DownOutlined,
} from '@ant-design/icons-vue'

interface Props {
  isCollapsed: boolean
}

defineProps<Props>()
const emit = defineEmits<{ toggle: [] }>()

const userStore = useUserStore()

const handleMenuClick = ({ key }: { key: string }) => {
  if (key === 'logout') {
    useLogout()
  }
}
</script>

<template>
  <header class="app-header">
    <!-- 左侧：Logo + 折叠按钮 -->
    <div class="header-left">
      <div class="logo">
        <span class="logo-icon">⚡</span>
        <Transition name="fade">
          <span v-if="!isCollapsed" class="logo-text">Vue3 PC Starter</span>
        </Transition>
      </div>
      <a-button
        type="text"
        class="collapse-btn"
        @click="emit('toggle')"
      >
        <MenuUnfoldOutlined v-if="isCollapsed" />
        <MenuFoldOutlined v-else />
      </a-button>
    </div>

    <!-- 右侧：用户信息 -->
    <div class="header-right">
      <a-tooltip title="消息通知" placement="bottom">
        <a-button type="text" class="header-action-btn">
          <BellOutlined />
        </a-button>
      </a-tooltip>

      <a-dropdown :trigger="['click']">
        <div class="user-info">
          <a-avatar :size="32" class="user-avatar">
            <template #icon><UserOutlined /></template>
            {{ userStore.userInfo.userName?.charAt(0) || 'U' }}
          </a-avatar>
          <span class="user-name">{{ userStore.userInfo.userName || '管理员' }}</span>
          <DownOutlined class="arrow-icon" />
        </div>
        <template #overlay>
          <a-menu @click="handleMenuClick">
            <a-menu-item key="profile">
              <UserOutlined /> 个人中心
            </a-menu-item>
            <a-menu-item key="settings">
              <SettingOutlined /> 系统设置
            </a-menu-item>
            <a-menu-divider />
            <a-menu-item key="logout">
              <LogoutOutlined /> 退出登录
            </a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
    </div>
  </header>
</template>

<style scoped>
.app-header {
  height: var(--layout-header-height);
  background: linear-gradient(135deg, #001529 0%, #1890ff 100%);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 100;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #fff;
  font-weight: 700;
  font-size: 18px;
  min-width: 120px;
}

.logo-icon {
  font-size: 22px;
}

.logo-text {
  white-space: nowrap;
  background: linear-gradient(90deg, #fff 0%, #a8edea 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.collapse-btn {
  color: rgba(255, 255, 255, 0.8) !important;
  font-size: 18px !important;
  transition: color 0.2s;
}

.collapse-btn:hover {
  color: #fff !important;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 8px;
}

.header-action-btn {
  color: rgba(255, 255, 255, 0.8) !important;
}

.header-action-btn:hover {
  color: #fff !important;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 8px;
  border-radius: 6px;
  transition: background 0.2s;
}

.user-info:hover {
  background: rgba(255, 255, 255, 0.15);
}

.user-avatar {
  background: linear-gradient(135deg, #1890ff, #52c41a) !important;
  color: #fff;
  font-weight: 600;
}

.user-name {
  color: #fff;
  font-size: 14px;
  font-weight: 500;
}

.arrow-icon {
  color: rgba(255, 255, 255, 0.7);
  font-size: 12px;
}
</style>
