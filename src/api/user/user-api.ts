import request from '@/api/request'
import type { UserInfo } from '@/types/api'

// 模拟接口：获取用户列表
export function getUserList() {
  // 本地模拟数据，实际项目替换为真实接口
  return Promise.resolve({
    code: 200,
    message: 'success',
    data: [
      {
        id: 1,
        name: '张三',
        age: 25,
        role: 'admin',
        createTime: '2024-03-09'
      },
      {
        id: 2,
        name: '李四',
        age: 30,
        role: 'user',
        createTime: '2024-03-10'
      }
    ] as UserInfo[]
  })
}

// 模拟接口：获取用户详情
export function getUserDetail(id: number) {
  return Promise.resolve({
    code: 200,
    message: 'success',
    data: {
      id,
      name: id === 1 ? '张三' : '李四',
      age: id === 1 ? 25 : 30,
      role: id === 1 ? 'admin' : 'user',
      createTime: id === 1 ? '2024-03-09' : '2024-03-10',
      phone: '13800138000',
      email: 'test@example.com'
    } as UserInfo
  })
}