import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { USE_MOCK } from '../../utils/config'

export const fetchInventory = createAsyncThunk('inventory/fetch', async () => {
  if (USE_MOCK) {
    const { default: MOCK } = await import('../../mock/data')
    return MOCK.inventory
  }
  return { feed: [], medicine: [] }
})

const slice = createSlice({
  name: 'inventory',
  initialState: { data: {}, items: [], status: 'idle' },
  reducers: {
    addItem(state, action) { state.items.unshift(action.payload) },
    updateItem(state, action) { const i = state.items.findIndex(it => it.id === action.payload.id); if (i!==-1) state.items[i] = action.payload },
    deleteItem(state, action) { state.items = state.items.filter(it => it.id !== action.payload) }
  },
  extraReducers: (b) => { b.addCase(fetchInventory.fulfilled, (s,a)=>{ s.data = a.payload; s.items = (a.payload.feed || []).map(i=>({ ...i, id: i.id||i.name })) ; s.status='succeeded' }) }
})

export const { addItem, updateItem, deleteItem } = slice.actions
export default slice.reducer
