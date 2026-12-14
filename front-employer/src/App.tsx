import 'react-toastify/dist/ReactToastify.css'
import { ToastContainer } from "react-toastify"
import { RouterProvider } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import { router } from './routes'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Suspense } from 'react'
import GlobalLoading from './shared/components/loading/GlobalLoading.jsx'
import { antdTheme } from './theme'

const queryClient = new QueryClient()

function App() {

  return (
    <ConfigProvider theme={antdTheme}>
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={<GlobalLoading/>}>
          <RouterProvider router={router}/>
        </Suspense>
        <ToastContainer
          position="bottom-right"
          autoClose={3000}
          limit={5}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </QueryClientProvider>
    </ConfigProvider>
  )
}

export default App
