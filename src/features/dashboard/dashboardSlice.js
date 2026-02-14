import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { DASHBOARD } from '../../api/endpoints'
import { USE_MOCK } from '../../utils/config'

const MOCK_DASHBOARD = {
  dashboard: {
    goat: { total: 120, healthy: 110, sick: 6, dead: 4 },
    poultry: { total: 1500, eggs_today: 980, mortality: 10 },
    cow: { total: 55, milk_today: 420, due_vaccinations: 3 },
  },
}

export const fetchDashboard = createAsyncThunk('dashboard/fetch', async (_, { rejectWithValue }) => {
  if (USE_MOCK) return MOCK_DASHBOARD
  try {
    const api = (await import('../../api/axios')).default
    const res = await api.get(DASHBOARD.DATA)
    return res.data
  } catch (e) {
    return rejectWithValue(e.response?.data || e.message)
  }
})

const slice = createSlice({
  name: 'dashboard',
  initialState: { data: {}, status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchDashboard.fulfilled, (state, action) => {
      state.data = action.payload.dashboard || {}
      state.status = 'succeeded'
    })
    builder.addCase(fetchDashboard.rejected, (state, action) => {
      state.error = action.payload
      state.status = 'failed'
    })
  },
})

export default slice.reducer
