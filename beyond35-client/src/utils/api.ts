import Taro from '@tarojs/taro'

function getApiBase(): string {
  try {
    // 优先使用存储值（适用于微信端设置 ngrok 域名）
    const v = Taro.getStorageSync('API_BASE')
    if (v) return v
  } catch {}
  // H5 场景读取 window.API_BASE
  if ((Taro.getEnv && Taro.getEnv() === 'WEB') && (window as any).API_BASE) {
    return (window as any).API_BASE
  }
  return 'https://fa491b5bf6e0.ngrok-free.app'
}

const API_BASE = getApiBase()

export async function apiGet<T>(path: string, params?: Record<string, any>): Promise<T> {
  const query = params
    ? '?' + Object.entries(params)
        .filter(([, v]) => v !== undefined && v !== null && v !== '')
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(String(v))}`)
        .join('&')
    : ''
  const res = await Taro.request<{ data: T }>({
    url: `${API_BASE}${path}${query}`,
    method: 'GET',
    header: {
      // 绕过 ngrok 浏览器警告页，避免返回 HTML
      'ngrok-skip-browser-warning': '1',
      'Accept': 'application/json'
    },
  })
  // @ts-ignore Taro 返回使用 data 字段
  return (res.data?.data ?? res.data) as T
}

