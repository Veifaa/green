import { configureStore, createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { request } from '../api'

export const loadCatalog = createAsyncThunk('catalog/load', async () => {
  const [products, categories] = await Promise.all([request('/products/all'), request('/categories/all')])
  return { products, categories }
})
const catalog = createSlice({
  name: 'catalog',
  initialState: { products: [], categories: [], status: 'loading' },
  reducers: {},
  extraReducers: builder => builder
    .addCase(loadCatalog.pending, state => { state.status = 'loading' })
    .addCase(loadCatalog.rejected, state => { state.status = 'error' })
    .addCase(loadCatalog.fulfilled, (state, action) => Object.assign(state, action.payload, { status: 'ready' })),
})

const storageKey = 'green-plot-cart'
function restoreCart() {
  try {
    const rows = JSON.parse(localStorage.getItem(storageKey))
    return Array.isArray(rows) ? rows.filter(row => Number.isInteger(row.id) && Number.isInteger(row.qty) && row.qty > 0) : []
  } catch { return [] }
}

const cart = createSlice({
  name: 'cart',
  initialState: restoreCart(),
  reducers: {
    add(state, {payload}) {
      const row = state.find(item => item.id === payload.id)
      if (row) row.qty = Math.min(row.qty + payload.qty, 99)
      else state.push(payload)
    },
    adjust(state, {payload}) {
      const row = state.find(item => item.id === payload.id)
      if (row) row.qty = Math.max(1, Math.min(row.qty + payload.delta, 99))
    },
    remove: (state, action) => state.filter(row => row.id !== action.payload),
    clear: () => [],
  },
})

export const { add, adjust, remove, clear } = cart.actions
export const store = configureStore({ reducer: { catalog: catalog.reducer, cart: cart.reducer } })
store.subscribe(() => {
  try { localStorage.setItem(storageKey, JSON.stringify(store.getState().cart)) } catch { return }
})

