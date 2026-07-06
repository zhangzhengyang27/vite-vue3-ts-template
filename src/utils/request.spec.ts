import { describe, expect, it } from 'vitest'

import request from './request'

describe('request (axios 实例)', () => {
  it('是合法的 axios 实例，暴露 get/post 方法', () => {
    expect(typeof request.get).toBe('function')
    expect(typeof request.post).toBe('function')
  })

  it('baseURL 取自环境变量 VITE_API_BASE_URL', () => {
    expect(request.defaults.baseURL).toBe(import.meta.env.VITE_API_BASE_URL)
  })

  it('挂载了请求/响应拦截器且应用了超时配置', () => {
    expect(request.interceptors.request).toBeDefined()
    expect(request.interceptors.response).toBeDefined()
    expect(request.defaults.timeout).toBe(10000)
  })
})
