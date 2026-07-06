import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios'

// Axios 实例：baseURL 读取环境变量，默认走 /api 代理
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 10000,
})

// 请求拦截器：注入 token
request.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => Promise.reject(error),
)

// 响应拦截器：原样返回 response，由下方封装函数统一剥离 data
request.interceptors.response.use(
  (response: AxiosResponse) => response,
  error => {
    // 统一错误处理（如 401 跳登录、消息提示等）可在此扩展
    return Promise.reject(error)
  },
)

// 泛型封装：直接返回响应体 data，调用方拿到的就是业务数据
export async function get<T = unknown>(
  url: string,
  params?: object,
  config?: AxiosRequestConfig,
): Promise<T> {
  const res = await request.get<T>(url, { params, ...config })
  return res.data
}

export async function post<T = unknown>(
  url: string,
  data?: object,
  config?: AxiosRequestConfig,
): Promise<T> {
  const res = await request.post<T>(url, data, config)
  return res.data
}

export default request
