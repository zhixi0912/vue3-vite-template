<script setup lang="ts">
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { message, Modal } from 'ant-design-vue'

const systemForm = reactive({
  siteName: 'Vue3 PC Starter',
  siteDesc: '一个高质量的 Vue3 PC 端项目脚手架',
  maxUploadSize: 10,
  sessionTimeout: 30,
  enableRegistration: true,
  enableEmailNotify: false,
  debugMode: false,
  logLevel: 'info',
})

const apiForm = reactive({
  baseUrl: '/api',
  timeout: 30000,
  retryCount: 3,
  enableCache: true,
  cacheDuration: 5,
})

const notifyForm = reactive({
  emailHost: 'smtp.example.com',
  emailPort: 465,
  emailUser: 'noreply@example.com',
  enableDingtalk: false,
  dingtalkWebhook: '',
})

const activeTab = ref('system')

function handleSave() {
  message.success('配置已保存')
}

function handleReset() {
  Modal.confirm({
    title: '重置确认',
    content: '确定要重置当前配置为默认值吗？',
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      message.success('已重置为默认配置')
    },
  })
}
</script>

<template>
  <DefaultLayout>
    <div class="settings-page">
      <a-tabs v-model:activeKey="activeTab" type="card" class="settings-tabs">
        <!-- 系统配置 -->
        <a-tab-pane key="system" tab="系统设置">
          <a-form
            :model="systemForm"
            :label-col="{ span: 6 }"
            :wrapper-col="{ span: 18 }"
            class="settings-form"
          >
            <a-divider orientation="left">基本信息</a-divider>
            <a-form-item label="站点名称">
              <a-input
                v-model:value="systemForm.siteName"
                placeholder="请输入站点名称"
                style="max-width: 360px"
              />
            </a-form-item>
            <a-form-item label="站点描述">
              <a-textarea
                v-model:value="systemForm.siteDesc"
                :rows="3"
                placeholder="请输入站点描述"
                style="max-width: 360px"
              />
            </a-form-item>
            <a-divider orientation="left">功能开关</a-divider>
            <a-form-item label="最大上传大小(MB)">
              <a-input-number
                v-model:value="systemForm.maxUploadSize"
                :min="1"
                :max="100"
              />
            </a-form-item>
            <a-form-item label="会话超时(分钟)">
              <a-input-number
                v-model:value="systemForm.sessionTimeout"
                :min="5"
                :max="1440"
              />
            </a-form-item>
            <a-form-item label="允许用户注册">
              <a-switch v-model:checked="systemForm.enableRegistration" />
            </a-form-item>
            <a-form-item label="开启邮件通知">
              <a-switch v-model:checked="systemForm.enableEmailNotify" />
            </a-form-item>
            <a-divider orientation="left">调试设置</a-divider>
            <a-form-item label="开启调试模式">
              <a-switch v-model:checked="systemForm.debugMode" />
              <a-typography-text
                type="warning"
                style="margin-left: 8px; font-size: 12px"
                >生产环境请勿开启</a-typography-text
              >
            </a-form-item>
            <a-form-item label="日志级别">
              <a-select
                v-model:value="systemForm.logLevel"
                style="width: 160px"
              >
                <a-select-option value="debug">DEBUG</a-select-option>
                <a-select-option value="info">INFO</a-select-option>
                <a-select-option value="warn">WARN</a-select-option>
                <a-select-option value="error">ERROR</a-select-option>
              </a-select>
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <!-- API配置 -->
        <a-tab-pane key="api" tab="接口配置">
          <a-form
            :model="apiForm"
            :label-col="{ span: 6 }"
            :wrapper-col="{ span: 18 }"
            class="settings-form"
          >
            <a-divider orientation="left">请求设置</a-divider>
            <a-form-item label="接口基础路径">
              <a-input
                v-model:value="apiForm.baseUrl"
                placeholder="/api"
                style="max-width: 300px"
              />
            </a-form-item>
            <a-form-item label="请求超时(ms)">
              <a-input-number
                v-model:value="apiForm.timeout"
                :min="1000"
                :max="120000"
                :step="1000"
              />
            </a-form-item>
            <a-form-item label="失败重试次数">
              <a-input-number
                v-model:value="apiForm.retryCount"
                :min="0"
                :max="5"
              />
            </a-form-item>
            <a-divider orientation="left">缓存设置</a-divider>
            <a-form-item label="开启接口缓存">
              <a-switch v-model:checked="apiForm.enableCache" />
            </a-form-item>
            <a-form-item v-if="apiForm.enableCache" label="缓存时长(分钟)">
              <a-input-number
                v-model:value="apiForm.cacheDuration"
                :min="1"
                :max="60"
              />
            </a-form-item>
          </a-form>
        </a-tab-pane>

        <!-- 通知配置 -->
        <a-tab-pane key="notify" tab="通知设置">
          <a-form
            :model="notifyForm"
            :label-col="{ span: 6 }"
            :wrapper-col="{ span: 18 }"
            class="settings-form"
          >
            <a-divider orientation="left">邮件服务</a-divider>
            <a-form-item label="SMTP 服务器">
              <a-input
                v-model:value="notifyForm.emailHost"
                placeholder="smtp.example.com"
                style="max-width: 300px"
              />
            </a-form-item>
            <a-form-item label="SMTP 端口">
              <a-input-number
                v-model:value="notifyForm.emailPort"
                :min="1"
                :max="65535"
              />
            </a-form-item>
            <a-form-item label="发件人邮箱">
              <a-input
                v-model:value="notifyForm.emailUser"
                placeholder="noreply@example.com"
                style="max-width: 300px"
              />
            </a-form-item>
            <a-divider orientation="left">钉钉机器人</a-divider>
            <a-form-item label="开启钉钉通知">
              <a-switch v-model:checked="notifyForm.enableDingtalk" />
            </a-form-item>
            <a-form-item v-if="notifyForm.enableDingtalk" label="Webhook 地址">
              <a-input
                v-model:value="notifyForm.dingtalkWebhook"
                placeholder="https://oapi.dingtalk.com/robot/..."
                style="max-width: 400px"
              />
            </a-form-item>
          </a-form>
        </a-tab-pane>
      </a-tabs>

      <!-- 底部操作 -->
      <div class="settings-footer">
        <a-button @click="handleReset">恢复默认</a-button>
        <a-button type="primary" @click="handleSave">保存配置</a-button>
      </div>
    </div>
  </DefaultLayout>
</template>

<style scoped>
.settings-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.settings-tabs {
  border-radius: 12px;
}

.settings-form {
  padding: 16px 0;
  max-width: 700px;
}

.settings-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}
</style>
