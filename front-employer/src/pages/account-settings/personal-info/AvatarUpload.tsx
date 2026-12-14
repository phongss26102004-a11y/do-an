import { ChangeEvent, useEffect, useState } from "react"
import { base64Converter } from "../../../shared/utils/base64Converter"
import ImageCropper from "../../../shared/components/modals/ImageCropper"
import { cn } from "../../../shared/utils/cn"
import { FaCropSimple } from "react-icons/fa6"
import { IoCameraOutline } from "react-icons/io5"

type AvatarUploadProps = {
    src?: string,
    onChange?: (imgSrc: string | ArrayBuffer | null) => void
}

export default function AvatarUpload({src, onChange}: AvatarUploadProps) {

    const [open, setOpen] = useState(false)
    const [imgSrc, setImgSrc] = useState<any>()
    const [preview, setPreview] = useState<any>(src)

    useEffect(() => {
        setPreview(src)
    }, [src])

    const handleInputChnage = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if(file) {
            base64Converter(file).then(result => {
                setImgSrc(result)
                setPreview(result)
                onChange?.(result)
            })
        }
    }

    const handleImageCrop = (e: any) => {
        setPreview(e)
        onChange?.(e)
    }

    return (
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <input
                id="user-avatar"
                className="hidden"
                type="file"
                onChange={handleInputChnage}
            />
            <div className="relative size-24 shrink-0">
                <img
                    src={preview}
                    alt="User avatar"
                    className="size-full rounded-full object-cover ring-4 ring-white shadow-card"
                />
                <button
                    onClick={() => setOpen(true)}
                    className={cn(
                        "absolute inset-0 flex-col justify-center items-center gap-1 rounded-full",
                        "bg-slate-900/45 text-white text-xs font-semibold backdrop-blur-[1px]",
                        "transition-opacity opacity-0 hover:opacity-100",
                        imgSrc ? 'flex' : 'hidden'
                    )}
                    aria-label="Cắt chỉnh ảnh"
                >
                    <FaCropSimple className="text-base"/>
                    Cắt ảnh
                </button>
                <label
                    htmlFor="user-avatar"
                    className="absolute bottom-0 right-0 flex size-8 items-center justify-center rounded-full bg-brand-gradient text-white ring-2 ring-white shadow-glow cursor-pointer hover:brightness-110 transition-all"
                    aria-label="Đổi avatar"
                >
                    <IoCameraOutline className="text-base"/>
                </label>
            </div>
            <div className="flex flex-col gap-2">
                <label
                    htmlFor="user-avatar"
                    className="inline-flex w-max items-center gap-2 h-9 px-3.5 rounded-lg bg-white text-sm font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50 hover:ring-slate-300 cursor-pointer transition-colors"
                >
                    <IoCameraOutline className="text-base" />
                    Đổi avatar
                </label>
                <p className="text-xs text-slate-500">Sau khi tải ảnh lên, nhấn vào ảnh để cắt chỉnh.</p>
            </div>
            <ImageCropper
                open={open}
                onClose={() => setOpen(false)}
                src={imgSrc}
                onCrop={handleImageCrop}
            />
        </div>
    )
}
