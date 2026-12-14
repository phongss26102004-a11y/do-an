import { Suspense } from "react"
import { Outlet } from "react-router-dom"
import Header from "./components/header/Header"
import Footer from "./components/footer/Footer"
import AuthModal from "../shared/components/modals/auth/AuthModal"
import AiChatbot from "../shared/components/chat/AiChatbot"
import EmployerChat from "../shared/components/chat/EmployerChat"
import PageLoading from "../shared/components/loading/PageLoading"

const Layout = () => {

    return (
        <div className="flex min-h-svh flex-col">
            <Header/>
            <div className="flex-1">
                <Suspense fallback={<PageLoading/>}>
                    <Outlet/>
                </Suspense>
            </div>
            <Footer/>
            <AuthModal/>
            <AiChatbot />
            <EmployerChat />
        </div>
    )
}

export default Layout
