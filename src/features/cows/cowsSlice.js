import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchCowData = createAsyncThunk('cows/fetchAll', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.cows
  }
  return { breeds: [], purchases: [] }
})

const slice = createSlice({
  name: 'cows',
  initialState: { data: {}, entities: [], status: 'idle' },
  reducers: {
    addEntity(state, action) { state.entities.unshift(action.payload) },
    updateEntity(state, action) { const i = state.entities.findIndex(e => e.id === action.payload.id); if (i !== -1) state.entities[i] = action.payload },
    deleteEntity(state, action) { state.entities = state.entities.filter(e => e.id !== action.payload) }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCowData.fulfilled, (state, action) => { state.data = action.payload; state.entities = action.payload.purchases || []; state.status = 'succeeded' })
  }
})

export const { addEntity, updateEntity, deleteEntity } = slice.actions
export default slice.reducer
