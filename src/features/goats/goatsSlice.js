import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchGoatData = createAsyncThunk('goats/fetchAll', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.goats
  }
  return { breeds: [], purchases: [], tags: [] }
})

const slice = createSlice({
  name: 'goats',
  initialState: { data: {}, entities: [], status: 'idle' },
  reducers: {
    addEntity(state, action) { state.entities.unshift(action.payload) },
    updateEntity(state, action) {
      const i = state.entities.findIndex(e => e.id === action.payload.id)
      if (i !== -1) state.entities[i] = action.payload
    },
    deleteEntity(state, action) { state.entities = state.entities.filter(e => e.id !== action.payload) }
  },
  extraReducers: (builder) => {
    builder.addCase(fetchGoatData.fulfilled, (state, action) => { state.data = action.payload; state.entities = action.payload.tags || []; state.status = 'succeeded' })
  }
})

export const { addEntity, updateEntity, deleteEntity } = slice.actions
export default slice.reducer
