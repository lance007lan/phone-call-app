import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { MemoryRouter } from 'react-router-dom'
import { baseApi } from '@/api/baseApi'
import activeCallReducer from '@/store/slices/activeCallSlice'
import type { ActiveCallState } from '@/types'

export function createTestStore(activeCall?: ActiveCallState) {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      activeCall: activeCallReducer,
    },
    middleware: (gDM) => gDM().concat(baseApi.middleware),
    preloadedState: activeCall ? { activeCall } : undefined,
  })
}

export function StoreDecorator(
  Story: React.ComponentType,
  { parameters }: { parameters: { activeCall?: ActiveCallState } },
) {
  const store = createTestStore(parameters?.activeCall)
  return (
    <Provider store={store}>
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    </Provider>
  )
}
