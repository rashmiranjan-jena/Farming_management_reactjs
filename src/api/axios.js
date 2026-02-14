import axios from 'axios'

let storeRef = null
export function injectStore(s) {
  storeRef = s
}

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
})

// Attach token using injected store
api.interceptors.request.use((config) => {
  try {
    const token = storeRef?.getState()?.auth?.token
    if (token) config.headers.Authorization = `Bearer ${token}`
  } catch (e) {
    // noop
  }
  return config
})

let isRefreshing = false
let subscribers = []

function onRefreshed(token) {
  subscribers.forEach((cb) => cb(token))
  subscribers = []
}

function addSubscriber(cb) {
  subscribers.push(cb)
}

api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config
    if (err.response && err.response.status === 401 && !original._retry) {
      original._retry = true
      if (!isRefreshing) {
        isRefreshing = true
        try {
          // use a plain axios instance to avoid interceptor recursion
          const plain = axios.create({ baseURL: '/api', headers: { 'Content-Type': 'application/json' } })
          const res = await plain.post('/auth/refresh')
          isRefreshing = false
          const token = res.data?.token
          if (token && storeRef) {
            storeRef.dispatch({ type: 'auth/setToken', payload: token })
            onRefreshed(token)
          }
        } catch (e) {
          isRefreshing = false
          if (storeRef) storeRef.dispatch({ type: 'auth/logout' })
          return Promise.reject(e)
        }
      }

      return new Promise((resolve) => {
        addSubscriber((token) => {
          original.headers.Authorization = `Bearer ${token}`
          resolve(axios(original))
        })
      })
    }
    return Promise.reject(err)
  }
)

export default api
