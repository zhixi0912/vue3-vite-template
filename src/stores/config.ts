/**
 * @file config.ts
 * @description 用于存储和管理全局配置
 */
import { getLocalConfigPage, setLocalConfigPage } from '@/utils/local-storage'

export default defineStore('configPage', () => {
  const config = getLocalConfigPage() || {
    debug: false,
    sidebarCollapsed: false,
  }

  const setLocal = setLocalConfigPage
  return {
    config,
    setLocal,
  }
})
