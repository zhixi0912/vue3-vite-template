<script setup lang="ts">
import {
  HomeOutlined,
  ArrowLeftOutlined,
  QuestionCircleOutlined,
} from '@ant-design/icons-vue'

const router = useRouter()
</script>

<template>
  <div class="not-found-page">
    <div class="not-found-content">
      <!-- 404 图形 -->
      <div class="error-graphic">
        <svg
          viewBox="0 0 480 200"
          class="error-svg"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <text
            x="0"
            y="180"
            font-size="200"
            font-weight="800"
            fill="url(#textGrad)"
            opacity="0.12"
          >
            404
          </text>
          <defs>
            <linearGradient id="textGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1890ff" />
              <stop offset="100%" stop-color="#52c41a" />
            </linearGradient>
          </defs>
        </svg>
        <div class="error-icon-wrap">
          <QuestionCircleOutlined
            class="error-icon"
            style="font-size: 80px; color: #1890ff"
          />
        </div>
      </div>

      <!-- 文字说明 -->
      <h1 class="error-title">页面走丢了</h1>
      <p class="error-desc">
        抱歉，您访问的页面不存在或已被删除。<br />
        请检查地址是否正确，或返回首页重新开始。
      </p>

      <!-- 操作按钮 -->
      <div class="error-actions">
        <a-button type="primary" size="large" @click="router.push('/')">
          <HomeOutlined /> 返回首页
        </a-button>
        <a-button size="large" @click="router.go(-1)">
          <ArrowLeftOutlined /> 返回上一页
        </a-button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.not-found-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e8f0fe 100%);
}

.not-found-content {
  text-align: center;
  padding: 40px;
}

.error-graphic {
  position: relative;
  display: inline-block;
  margin-bottom: 16px;
}

.error-svg {
  width: 320px;
  height: 140px;
  display: block;
}

.error-icon-wrap {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.error-icon {
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.error-title {
  font-size: 32px;
  font-weight: 700;
  color: rgba(0, 0, 0, 0.85);
  margin: 0 0 16px;
}

.error-desc {
  font-size: 16px;
  color: rgba(0, 0, 0, 0.65);
  line-height: 1.8;
  margin: 0 0 36px;
}

.error-actions {
  display: flex;
  justify-content: center;
  gap: 16px;
}
</style>
