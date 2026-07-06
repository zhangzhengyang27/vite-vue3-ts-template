import { get } from '@/utils/request'

export interface User {
  id: number
  name: string
  email: string
}

// 示例接口：获取用户列表（演示 API 分层 + 泛型封装）
export function getUserList(): Promise<User[]> {
  return get<User[]>('/users')
}
