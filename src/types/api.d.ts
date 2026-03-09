import type { UserRole } from '@/enums/user-role'

// 用户信息类型
export interface UserInfo {
  id: number
  name: string
  age: number
  role: UserRole
  createTime: string
  phone?: string
  email?: string
}

// 接口返回通用类型
export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}