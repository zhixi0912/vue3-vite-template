import request from './axios'
import { MOCK_BASE_URL } from '@/utils/config'

export interface Response<T = unknown> {
  data: T
  message: string
  code: number | string
}

export interface PageParams {
  page: number
  pageSize: number
}

export interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

/**
 * 用户信息
 */
export interface UserInfo {
  id: number | string
  name: string
  email: string
  role: string
  status: number
  createTime: string
}

interface UserListResponse extends Response {
  data: PageResult<UserInfo>
}

export const getUserList = (params: PageParams & Record<string, unknown>) => {
  return request<UserListResponse>({
    url: `${MOCK_BASE_URL}/users`,
    method: 'get',
    params,
  })
}

export const getUserDetail = (id: string | number) => {
  return request<Response<UserInfo>>({
    url: `${MOCK_BASE_URL}/users/${id}`,
    method: 'get',
  })
}
