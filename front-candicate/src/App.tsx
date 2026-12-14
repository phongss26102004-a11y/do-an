import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { RouterProvider } from "react-router-dom"
import { Suspense } from "react"
import { ToastContainer } from "react-toastify"
import { ConfigProvider } from "antd"
import { router } from "./router/router"
import { antdTheme } from "./theme"
import PageLoading from "./shared/components/loading/PageLoading"
import 'react-toastify/dist/ReactToastify.css'

const queryClient = new QueryClient()

function App() {

  return (
    <ConfigProvider theme={antdTheme}>
      <QueryClientProvider client={queryClient}>
        <Suspense fallback={<PageLoading fullScreen/>}>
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
