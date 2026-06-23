/**
 * @file local-storage.ts
 * @description 本地存储
 */
import { CONFIG_PAGE, TOKEN_KEY } from './config'

export function getLocalConfigPage(): Record<string, string | boolean> | null {
  const json = localStorage.getItem(CONFIG_PAGE)
  return json ? JSON.parse(json) : null
}
export function setLocalConfigPage(data: Record<string, string | boolean>) {
  localStorage.setItem(CONFIG_PAGE, JSON.stringify(data || ''))
}

export function getLocalToken() {
  const token = localStorage.getItem(TOKEN_KEY)
  return !token || token === 'undefined' ? '' : token
}
export function setLocalToken(data: string) {
  localStorage.setItem(TOKEN_KEY, data)
}
export function clearLocalToken() {
  localStorage.removeItem(TOKEN_KEY)
}
