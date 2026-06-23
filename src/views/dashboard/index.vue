<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import {
  UserOutlined,
  ShoppingCartOutlined,
  DollarOutlined,
  LineChartOutlined,
} from '@ant-design/icons-vue'

const metricCards = [
  {
    label: '月度活跃用户',
    value: 18420,
    unit: '人',
    color: '#1890ff',
    icon: UserOutlined,
    change: '+12.5%',
  },
  {
    label: '月度新增订单',
    value: 3256,
    unit: '笔',
    color: '#52c41a',
    icon: ShoppingCartOutlined,
    change: '+8.3%',
  },
  {
    label: '月度营业额',
    value: 128600,
    unit: '元',
    color: '#faad14',
    icon: DollarOutlined,
    change: '+15.2%',
  },
  {
    label: '客单价',
    value: 394.8,
    unit: '元',
    color: '#f5222d',
    icon: LineChartOutlined,
    change: '+6.1%',
  },
]

const selectedRange = ref('week')

// 饼图数据
const pieData = [
  { name: '直接访问', value: 335, color: '#1890ff' },
  { name: '邮件营销', value: 310, color: '#52c41a' },
  { name: '联盟广告', value: 234, color: '#faad14' },
  { name: '视频广告', value: 135, color: '#f5222d' },
  { name: '搜索引擎', value: 548, color: '#722ed1' },
]

// 进度条数据
const progressData = [
  { label: '产品A', value: 88, color: '#1890ff' },
  { label: '产品B', value: 72, color: '#52c41a' },
  { label: '产品C', value: 65, color: '#faad14' },
  { label: '产品D', value: 45, color: '#f5222d' },
  { label: '产品E', value: 30, color: '#8c8c8c' },
]

const totalPie = pieData.reduce((sum, item) => sum + item.value, 0)
</script>

<template>
  <DefaultLayout>
    <div class="dashboard-page">
      <!-- 核心指标 -->
      <div class="metrics-grid">
        <a-card
          v-for="card in metricCards"
          :key="card.label"
          class="metric-card"
          hoverable
        >
          <div class="metric-body">
            <div>
              <p class="metric-label">{{ card.label }}</p>
              <p class="metric-value">
                {{ card.value.toLocaleString() }}
                <span class="metric-unit">{{ card.unit }}</span>
              </p>
              <span class="metric-change" style="color: #52c41a">{{
                card.change
              }}</span>
            </div>
            <div
              class="metric-icon"
              :style="{ background: card.color + '18', color: card.color }"
            >
              <component :is="card.icon" style="font-size: 30px" />
            </div>
          </div>
        </a-card>
      </div>

      <!-- 折线图区域（模拟） -->
      <a-card class="chart-card" :bordered="false">
        <template #title>
          <div class="chart-header">
            <span class="chart-title">访问趋势</span>
            <a-radio-group v-model:value="selectedRange" size="small">
              <a-radio-button value="week">近7天</a-radio-button>
              <a-radio-button value="month">近30天</a-radio-button>
              <a-radio-button value="quarter">近90天</a-radio-button>
            </a-radio-group>
          </div>
        </template>
        <!-- 用 SVG 折线模拟图表 -->
        <div class="chart-area">
          <svg
            viewBox="0 0 700 200"
            class="line-chart-svg"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="uvGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#1890ff" stop-opacity="0.3" />
                <stop offset="100%" stop-color="#1890ff" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="pvGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#52c41a" stop-opacity="0.3" />
                <stop offset="100%" stop-color="#52c41a" stop-opacity="0" />
              </linearGradient>
            </defs>
            <!-- UV 面积 -->
            <polygon
              points="0,140 100,110 200,132 300,60 400,110 500,134 600,76 700,80 700,200 0,200"
              fill="url(#uvGrad)"
            />
            <!-- PV 面积 -->
            <polygon
              points="0,170 100,155 200,169 300,140 400,162 500,168 600,152 700,148 700,200 0,200"
              fill="url(#pvGrad)"
            />
            <!-- UV 折线 -->
            <polyline
              points="0,140 100,110 200,132 300,60 400,110 500,134 600,76 700,80"
              fill="none"
              stroke="#1890ff"
              stroke-width="2.5"
            />
            <!-- PV 折线 -->
            <polyline
              points="0,170 100,155 200,169 300,140 400,162 500,168 600,152 700,148"
              fill="none"
              stroke="#52c41a"
              stroke-width="2.5"
            />
          </svg>
          <div class="chart-legend">
            <span class="legend-item" style="color: #1890ff">● 访问量(UV)</span>
            <span class="legend-item" style="color: #52c41a"
              >● 页面浏览(PV)</span
            >
          </div>
        </div>
      </a-card>

      <!-- 下方两列 -->
      <div class="bottom-grid">
        <!-- 流量来源（饼图模拟） -->
        <a-card class="pie-card" :bordered="false" title="流量来源分布">
          <div class="pie-list">
            <div v-for="item in pieData" :key="item.name" class="pie-item">
              <div class="pie-bar-wrap">
                <span class="pie-name">{{ item.name }}</span>
                <a-progress
                  :percent="Math.round((item.value / totalPie) * 100)"
                  :stroke-color="item.color"
                  :show-info="false"
                  style="flex: 1"
                />
                <span class="pie-value">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </a-card>

        <!-- 产品销售占比 -->
        <a-card class="progress-card" :bordered="false" title="产品销售占比">
          <div class="progress-list">
            <div
              v-for="item in progressData"
              :key="item.label"
              class="progress-item"
            >
              <div class="progress-header">
                <span class="progress-label">{{ item.label }}</span>
                <span class="progress-percent">{{ item.value }}%</span>
              </div>
              <a-progress
                :percent="item.value"
                :stroke-color="item.color"
                :show-info="false"
                :stroke-width="8"
              />
            </div>
          </div>
        </a-card>
      </div>
    </div>
  </DefaultLayout>
</template>

<style scoped>
.dashboard-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.metric-card {
  border-radius: 12px;
  border: none;
}

.metric-body {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.metric-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.45);
  margin: 0 0 8px;
}

.metric-value {
  font-size: 26px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 6px;
}

.metric-unit {
  font-size: 13px;
  font-weight: 400;
  color: rgba(0, 0, 0, 0.45);
  margin-left: 2px;
}

.metric-change {
  font-size: 12px;
}

.metric-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.chart-card {
  border-radius: 12px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chart-title {
  font-size: 16px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}

.chart-area {
  height: 220px;
  position: relative;
}

.line-chart-svg {
  width: 100%;
  height: 190px;
  display: block;
}

.chart-legend {
  display: flex;
  gap: 20px;
  justify-content: center;
  margin-top: 8px;
}

.legend-item {
  font-size: 13px;
}

.bottom-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.pie-card,
.progress-card {
  border-radius: 12px;
}

.pie-list,
.progress-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.pie-item .pie-bar-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

.pie-name {
  width: 80px;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
  flex-shrink: 0;
}

.pie-value {
  width: 45px;
  text-align: right;
  font-size: 13px;
  color: rgba(0, 0, 0, 0.85);
  font-weight: 500;
  flex-shrink: 0;
}

.progress-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
}

.progress-label {
  font-size: 13px;
  color: rgba(0, 0, 0, 0.65);
}

.progress-percent {
  font-size: 13px;
  font-weight: 600;
  color: rgba(0, 0, 0, 0.85);
}
</style>
