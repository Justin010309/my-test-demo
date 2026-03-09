import axios from 'axios'

// 创建 axios 实例
const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 5000
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可添加 token 等请求头
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 只返回数据部分
    return response.data
  },
  (error) => {
    console.error('请求错误：', error)
    return Promise.reject(error)
  }
)

export default request