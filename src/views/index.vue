<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  EyeOutlined,
  UserOutlined,
  ShoppingCartOutlined,
  MonitorOutlined,
  ArrowRightOutlined,
  SettingOutlined,
} from '@ant-design/icons-vue'

const stats = ref([
  {
    label: '今日访问量',
    value: '12,580',
    trend: '+12.5%',
    icon: EyeOutlined,
    color: '#1890ff',
  },
  {
    label: '注册用户数',
    value: '3,241',
    trend: '+8.2%',
    icon: UserOutlined,
    color: '#52c41a',
  },
  {
    label: '今日订单数',
    value: '856',
    trend: '+3.7%',
    icon: ShoppingCartOutlined,
    color: '#faad14',
  },
  {
    label: '系统运行时长',
    value: '99.9%',
    trend: '稳定运行',
    icon: MonitorOutlined,
    color: '#f5222d',
  },
])

const activities = ref([
  {
    user: '张三',
    action: '新增了用户账号 "李四"',
    time: '2分钟前',
    type: 'success',
  },
  {
    user: '系统',
    action: '自动备份数据库完成',
    time: '15分钟前',
    type: 'info',
  },
  {
    user: '王五',
    action: '修改了系统配置参数',
    time: '1小时前',
    type: 'warning',
  },
  { user: '赵六', action: '导出用户数据报表', time: '2小时前', type: 'info' },
  {
    user: '系统',
    action: '检测到异常登录尝试，已拦截',
    time: '3小时前',
    type: 'error',
  },
])

const quickLinks = [
  {
    title: '用户管理',
    desc: '管理系统用户账号及权限',
    icon: UserOutlined,
    path: '/users',
    color: '#1890ff',
  },
  {
    title: '数据看板',
    desc: '查看业务数据统计图表',
    icon: MonitorOutlined,
    path: '/dashboard',
    color: '#52c41a',
  },
  {
    title: '系统配置',
    desc: '配置系统参数和功能开关',
    icon: SettingOutlined,
    path: '/settings',
    color: '#faad14',
  },
]

const router = useRouter()

const getTagColor = (type: string) => {
  const map: Record<string, string> = {
    success: 'success',
    info: 'default',
    warning: 'warning',
    error: 'error',
  }
  return map[type] || 'default'
}
</script>

<template>
  <DefaultLayout>
    <div class="home-page">
      <!-- 页面标题 -->
      <div class="page-header">
        <h2 class="page-title">工作台</h2>
        <p class="page-desc">
          欢迎使用 Vue3 PC Starter 管理系统，今天也要加油哦！
        </p>
      </div>

      <!-- 统计卡片 -->
      <div class="stats-grid">
        <a-card
          v-for="stat in stats"
          :key="stat.label"
          class="stat-card"
          hoverable
        >
          <div class="stat-content">
            <div class="stat-info">
              <p class="stat-label">{{ stat.label }}</p>
              <p class="stat-value">{{ stat.value }}</p>
              <p class="stat-trend">{{ stat.trend }}</p>
            </div>
            <div
              class="stat-icon"
              :style="{ background: stat.color + '20', color: stat.color }"
            >
              <component :is="stat.icon" style="font-size: 28px" />
            </div>
          </div>
        </a-card>
      </div>

      <!-- 快捷入口 + 动态 -->
      <div class="content-grid">
        <!-- 快捷入口 -->
        <a-card class="quick-card" title="快捷入口">
          <div class="quick-links">
            <div
              v-for="link in quickLinks"
              :key="link.path"
              class="quick-link"
              @click="router.push(link.path)"
            >
              <div
                class="quick-icon"
                :style="{ background: link.color + '15', color: link.color }"
              >
                <component :is="link.icon" style="font-size: 24px" />
              </div>
              <div class="quick-text">
                <p class="quick-title">{{ link.title }}</p>
                <p class="quick-desc">{{ link.desc }}</p>
              </div>
              <ArrowRightOutlined class="quick-arrow" />
            </div>
          </div>
        </a-card>

        <!-- 最近动态 -->
        <a-card class="activity-card" title="最近动态">
          <a-timeline>
            <a-timeline-item
              v-for="item in activities"
              :key="item.time"
              :color="getTagColor(item.type)"
            >
              <p class="activity-text">
                <span class="activity-user">{{ item.user }}</span>
                {{ item.action }}
              </p>
              <p class="activity-time">{{ item.time }}</p>
            </a-timeline-item>
          </a-timeline>
        </a-card>
      </div>
    </div>
  </DefaultLayout>
</template>

<style scoped>
.home-page {
  padding: 0;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 8px;
}

.page-desc {
  color: rgba(0, 0, 0, 0.45);
  margin: 0;
  font-size: 14px;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  border-radius: 12px;
  border: none;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.stat-card:hover {
  transform: translateY(-2px);
}

.stat-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.stat-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  margin: 0 0 8px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 6px;
}

.stat-trend {
  font-size: 12px;
  color: #52c41a;
  margin: 0;
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.content-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.quick-card,
.activity-card {
  border-radius: 12px;
  border: none;
}

.quick-links {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.quick-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.quick-link:hover {
  background: #f5f5f5;
}

.quick-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.quick-text {
  flex: 1;
}

.quick-title {
  font-size: 14px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 4px;
}

.quick-desc {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  margin: 0;
}

.quick-arrow {
  color: rgba(0, 0, 0, 0.25);
}

.activity-text {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  margin: 0;
}

.activity-time {
  font-size: 12px;
  color: rgba(0, 0, 0, 0.45);
  margin: 4px 0 0;
}

.activity-user {
  font-weight: 500;
  color: rgba(0, 0, 0, 0.85);
}
</style>
