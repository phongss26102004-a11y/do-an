import DesktopHeader from "./DesktopHeader"
import MobileHeader from "./MobileHeader"

const Header = () => {

    return (
        <div className="sticky top-0 z-40 w-full border-b border-slate-200/70 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
            <DesktopHeader/>
            <MobileHeader/>
        </div>
    )
}

export default Header
