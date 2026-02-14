import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { AUTH } from '../../api/endpoints'
import { USE_MOCK, MOCK_USERS } from '../../utils/config'

export const login = createAsyncThunk('auth/login', async (creds, { rejectWithValue }) => {
  if (USE_MOCK) {
    const user = MOCK_USERS.find((u) => u.email === creds.email && u.password === creds.password)
    if (!user) return rejectWithValue({ message: 'Invalid credentials' })
    // return mock token and user data
    return { token: 'mock-token-' + user.id, user: { id: user.id, email: user.email }, roles: user.roles }
  }
  try {
    const api = (await import('../../api/axios')).default
    const res = await api.post(AUTH.LOGIN, creds)
    return res.data
  } catch (e) {
    return rejectWithValue(e.response?.data || e.message)
  }
})

export const refreshToken = createAsyncThunk('auth/refresh', async (_, { rejectWithValue }) => {
  try {
    const api = (await import('../../api/axios')).default
    const res = await api.post(AUTH.REFRESH)
    return res.data
  } catch (e) {
    return rejectWithValue(e.response?.data || e.message)
  }
})

const slice = createSlice({
  name: 'auth',
  initialState: { token: null, user: null, roles: [], status: 'idle', error: null },
  reducers: {
    logout(state) {
      state.token = null
      state.user = null
      state.roles = []
    },
    setToken(state, action) {
      state.token = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload.token
      state.user = action.payload.user
      state.roles = action.payload.roles || []
      state.status = 'succeeded'
    })
    builder.addCase(login.rejected, (state, action) => {
      state.error = action.payload
      state.status = 'failed'
    })
    builder.addCase(refreshToken.fulfilled, (state, action) => {
      state.token = action.payload.token
    })
  },
})

export const { logout } = slice.actions
export default slice.reducer
