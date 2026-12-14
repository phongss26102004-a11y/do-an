import { FaLocationDot, FaMap } from "react-icons/fa6"

type ContactInformationProps = {
    address: string
}

const ContactInformation = ({ address }: ContactInformationProps) => {

    return (
        <div className="w-full surface-card p-6 lg:sticky lg:top-24">
            <h2 className="flex items-center gap-3 text-lg font-bold text-slate-900 mb-4"><span className="h-6 w-1.5 rounded-full bg-brand-gradient"></span>Thông tin liên hệ</h2>
            <div className="flex items-center gap-3 font-medium text-slate-800 mb-2">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary-50 text-primary"><FaLocationDot/></span>
                Địa chỉ công ty
            </div>
            <p className="text-slate-500 mb-4 pl-11">
                {address}
            </p>
            <div className="h-px bg-slate-100 w-full mb-4"></div>
            <div className="flex items-center gap-3 font-medium text-slate-800 mb-3">
                <span className="flex size-8 items-center justify-center rounded-lg bg-primary-50 text-primary"><FaMap/></span>
                Xem bản đồ
            </div>
            <div className="relative w-full pt-80 lg:pt-[100%] overflow-hidden rounded-xl ring-1 ring-slate-200">
                <iframe
                    src={`https://maps.google.com/maps?q=${address}&output=embed`}
                    className="size-full absolute top-0 left-0"
                    loading="lazy"
                    allowFullScreen
                    title="">
                </iframe>
            </div>
        </div>
    )
}

export default ContactInformation