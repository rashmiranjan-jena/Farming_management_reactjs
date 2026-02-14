import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchProduction = createAsyncThunk('production/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.production
  }
  return {}
})

const slice = createSlice({
  name: 'production',
  initialState: { data: {}, records: [], status: 'idle' },
  reducers: {
    addRecord(state, action) { state.records.unshift(action.payload) },
    updateRecord(state, action) { const i = state.records.findIndex(r=>r.id===action.payload.id); if(i!==-1) state.records[i]=action.payload },
    deleteRecord(state, action) { state.records = state.records.filter(r=>r.id!==action.payload) }
  },
  extraReducers: (b)=>{ b.addCase(fetchProduction.fulfilled, (s,a)=>{ s.data = a.payload; s.records = a.payload?.dairy?.daily || []; s.status='succeeded' }) }
})

export const { addRecord, updateRecord, deleteRecord } = slice.actions
export default slice.reducer
