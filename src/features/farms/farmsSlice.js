import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { FARMS } from '../../api/endpoints'
import { USE_MOCK } from '../../utils/config'

const MOCK_RESPONSE = {
  farmTypes: ['goat', 'poultry'],
}

export const fetchMyFarms = createAsyncThunk('farms/fetchMy', async (_, { rejectWithValue }) => {
  if (USE_MOCK) return MOCK_RESPONSE
  try {
    const api = (await import('../../api/axios')).default
    const res = await api.get(FARMS.MY)
    return res.data
  } catch (e) {
    return rejectWithValue(e.response?.data || e.message)
  }
})

const slice = createSlice({
  name: 'farms',
  initialState: { farmTypes: [], selectedFarmId: null, status: 'idle', error: null },
  reducers: {
    selectFarm(state, action) {
      state.selectedFarmId = action.payload
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMyFarms.fulfilled, (state, action) => {
      state.farmTypes = action.payload.farmTypes || []
      state.status = 'succeeded'
    })
    builder.addCase(fetchMyFarms.rejected, (state, action) => {
      state.error = action.payload
      state.status = 'failed'
    })
  },
})

export const { selectFarm } = slice.actions
export default slice.reducer
