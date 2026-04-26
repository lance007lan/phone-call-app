import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Layout from '@/components/Layout/Layout'
import DialpadPage from '@/pages/DialpadPage'
import ContactsPage from '@/pages/ContactsPage'
import CallHistoryPage from '@/pages/CallHistoryPage'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <DialpadPage /> },
      { path: 'contacts', element: <ContactsPage /> },
      { path: 'history', element: <CallHistoryPage /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
