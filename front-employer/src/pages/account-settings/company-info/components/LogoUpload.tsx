import { FaCropSimple } from "react-icons/fa6"
import ImageCropper from "../../../../shared/components/modals/ImageCropper"
import { cn } from "../../../../shared/utils/cn"
import { base64Converter } from "../../../../shared/utils/base64Converter"
import { ChangeEvent, useEffect, useState } from "react"
import { IoCameraOutline } from "react-icons/io5"

type LogoUploadProps = {
    src?: string,
    onChange?: (imgSrc: string | ArrayBuffer | null) => void
}

export default function LogoUpload({src, onChange}: LogoUploadProps) {

    const [open, setOpen] = useState(false)
    const [imgSrc, setImgSrc] = useState<any>()
    const [preview, setPreview] = useState<any>(src)

    useEffect(() => {
        setPreview(src)
    }, [src])

    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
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
        <div className="flex items-center gap-4">
            <input
                id="company-logo"
                className="hidden"
                type="file"
                onChange={handleInputChange}
                accept="image/*"
            />
            <div className="relative size-24 rounded-2xl bg-white ring-4 ring-white shadow-card">
                <img src={preview} alt="Company logo" className="absolute inset-0 size-full rounded-2xl object-cover"/>
                <button
                    onClick={() => setOpen(true)}
                    className={cn(
                        "absolute inset-0 flex-col justify-center items-center gap-1 rounded-2xl",
                        "bg-slate-900/45 text-white text-xs font-semibold",
                        "transition-opacity opacity-0 hover:opacity-100",
                        imgSrc ? 'flex' : 'hidden'
                    )}
                    aria-label="Cắt chỉnh logo"
                >
                    <FaCropSimple className="text-base"/>
                    Cắt ảnh
                </button>
                <label
                    htmlFor="company-logo"
                    className="absolute -bottom-2 -right-2 flex size-8 items-center justify-center rounded-full bg-brand-gradient text-white ring-2 ring-white shadow-glow cursor-pointer hover:brightness-110 transition-all"
                    aria-label="Chọn logo công ty"
                >
                    <IoCameraOutline className="text-base"/>
                </label>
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
