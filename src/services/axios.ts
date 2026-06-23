import type { AxiosInstance, AxiosRequestConfig } from 'axios'
import axios from 'axios'
import { message } from 'ant-design-vue'
import router from '@/router'
import { getLocalToken, clearLocalToken } from '@/utils/local-storage'

/** 创建请求实例 */
function createInstance() {
  const instance = axios.create()
  // 请求拦截器
  instance.interceptors.request.use(
    (config) => {
      setConfig(config)
      return config
    },
    (error) => Promise.reject(error),
  )
  // 响应拦截器
  instance.interceptors.response.use(
    (response) => {
      if (response.data?.code === 403) {
        clearLocalToken()
        router.push('/login')
      }
      return response.data
    },
    (error) => {
      if (error.response) {
        switch (error.response.status) {
          case 401:
            message.error('登录超时，请重新登录')
            clearLocalToken()
            router.push('/login')
            break
          case 404:
            message.error('资源不存在')
            break
          case 500:
            message.error('服务器异常')
            break
          default:
            message.error(error.response.data?.message || '请求失败')
        }
      }
      return Promise.reject(error)
    },
  )
  return instance
}

// 设置请求头
function setConfig(config: AxiosRequestConfig) {
  const token = getLocalToken()
  if (token) {
    if (!config.headers) config.headers = {}
    config.headers['Authorization'] = 'Bearer ' + token
  }
}

/** 创建请求方法 */
function createRequest(instance: AxiosInstance) {
  return async <T>(config: AxiosRequestConfig): Promise<T> => {
    const defaultConfig: AxiosRequestConfig = {
      baseURL: '',
      headers: {},
      timeout: 30000,
      withCredentials: false,
    }
    const mergeConfig = Object.assign(defaultConfig, config)
    return instance(mergeConfig)
  }
}

/** 用于请求的实例 */
const instance = createInstance()

/** 用于请求的方法 */
export default createRequest(instance)
