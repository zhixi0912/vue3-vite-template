<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  HomeOutlined,
  UserOutlined,
  PieChartOutlined,
  SettingOutlined,
} from '@ant-design/icons-vue'

interface Props {
  collapsed?: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['update:collapsed'])

const collapsedModel = computed({
  get: () => props.collapsed,
  set: (value) => emit('update:collapsed', value)
})

const route = useRoute()

const menuItems = [
  {
    path: '/',
    icon: HomeOutlined,
    title: '首页',
  },
  {
    path: '/users',
    icon: UserOutlined,
    title: '用户管理',
  },
  {
    path: '/dashboard',
    icon: PieChartOutlined,
    title: '数据看板',
  },
  {
    path: '/settings',
    icon: SettingOutlined,
    title: '系统配置',
  },
]

const selectedKeys = computed(() => [route.path])
</script>

<template>
  <a-layout-sider
    :collapsed="collapsedModel"
    @update:collapsed="(value) => emit('update:collapsed', value)"
    :trigger="null"
    collapsible
    class="app-sidebar"
    theme="dark"
    :width="200"
  >
    <a-menu
      v-model:selectedKeys="selectedKeys"
      theme="dark"
      mode="inline"
      class="sidebar-menu"
    >
      <a-menu-item v-for="item in menuItems" :key="item.path">
        <router-link :to="item.path">
          <component :is="item.icon" />
          <span>{{ item.title }}</span>
        </router-link>
      </a-menu-item>
    </a-menu>
  </a-layout-sider>
</template>

<style scoped>
.app-sidebar {
  min-height: calc(100vh - var(--layout-header-height));
  background: #001529;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
}

.sidebar-menu {
  border-right: none;
}

:deep(.ant-menu-item) {
  margin: 4px 8px;
  border-radius: 6px;
}

:deep(.ant-menu-item-selected) {
  background: linear-gradient(135deg, #1890ff20 0%, #1890ff40 100%) !important;
  border-left: 3px solid #1890ff;
}

:deep(.ant-menu-item:hover:not(.ant-menu-item-selected)) {
  background-color: rgba(24, 144, 255, 0.15) !important;
}

:deep(.ant-menu-item a) {
  color: rgba(255, 255, 255, 0.75);
  display: flex;
  align-items: center;
  gap: 10px;
}

:deep(.ant-menu-item-selected a) {
  color: #1890ff;
}

:deep(.anticon) {
  font-size: 18px;
}
</style>
