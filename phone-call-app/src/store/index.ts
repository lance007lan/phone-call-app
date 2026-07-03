import { configureStore } from '@reduxjs/toolkit'
import { baseApi } from '@/api/baseApi'
import activeCallReducer from './slices/activeCallSlice'

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    activeCall: activeCallReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

/** Creates a fresh isolated store — for tests only */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createTestStore(preloadedState?: Partial<RootState>) {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      activeCall: activeCallReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
    preloadedState: preloadedState as RootState,
  })
}
