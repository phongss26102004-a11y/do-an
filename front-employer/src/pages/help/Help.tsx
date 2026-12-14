import { FaArrowRight, FaHeadset, FaPhone } from "react-icons/fa6";
import Card from "../../shared/components/cards/Card";
import { IoChatbubbleEllipses, IoMail } from "react-icons/io5";
import ContainerTitle from "../../shared/components/ContainerTitle";
import { IconType } from "react-icons";

type ContactItem = {
    href: string
    icon: IconType
    label: string
    value: string
}

const CONTACTS: ContactItem[] = [
    { href: "tel:+84453542343", icon: FaPhone, label: "Hotline", value: "453542343" },
    { href: "tel:+84475839292", icon: FaPhone, label: "Hotline", value: "475839292" },
    { href: "mailto:help.jobportal@gmail.com", icon: IoMail, label: "Email hỗ trợ", value: "help.jobportal@gmail.com" },
    { href: "#", icon: IoChatbubbleEllipses, label: "Trực tuyến", value: "Trò chuyện trực tiếp" },
]

export default function Help() {

    return (
        <ContainerTitle title="Trợ giúp">
            <div className="flex flex-col gap-6 p-4 sm:p-6">
                <section className="relative overflow-hidden rounded-3xl bg-hero-gradient px-6 py-8 sm:px-10 sm:py-10 text-white animate-fade-in-up">
                    <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_right,black_30%,transparent_75%)]"></div>
                    <div className="pointer-events-none absolute -right-16 -bottom-24 size-72 rounded-full bg-cyan-300/20 blur-3xl"></div>
                    <div className="relative flex items-center gap-5">
                        <span className="hidden sm:flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl ring-1 ring-white/25 backdrop-blur">
                            <FaHeadset />
                        </span>
                        <div>
                            <h1 className="text-2xl font-bold tracking-tight">Hotline CSKH & Hỗ trợ dịch vụ</h1>
                            <p className="mt-1 text-emerald-50/90">Chúng tôi rất sẵn lòng được hỗ trợ bạn</p>
                        </div>
                    </div>
                </section>
                <Card>
                    <div className="flex items-center gap-3 mb-5">
                        <span className="h-5 w-1.5 rounded-full bg-brand-gradient"></span>
                        <h2 className="text-lg font-semibold tracking-tight text-slate-900">Kênh liên hệ</h2>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {CONTACTS.map(({ href, icon: Icon, label, value }) => (
                            <a
                                key={value}
                                href={href}
                                className="group flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-slate-200 transition-all duration-300 hover:ring-primary/40 hover:shadow-card-hover hover:-translate-y-0.5"
                            >
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-lg text-primary transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                                    <Icon />
                                </span>
                                <div className="min-w-0 grow">
                                    <p className="text-xs font-medium text-slate-400">{label}</p>
                                    <p className="font-semibold text-slate-900 truncate">{value}</p>
                                </div>
                                <FaArrowRight className="shrink-0 text-xs text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
                            </a>
                        ))}
                    </div>
                </Card>
            </div>
        </ContainerTitle>
    )
}
