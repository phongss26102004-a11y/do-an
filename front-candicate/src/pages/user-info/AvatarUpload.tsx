import { ChangeEvent, useEffect, useState } from "react"
import { base64Converter } from "../../shared/utils/base64Converter"
import ImageCropper from "../../shared/components/modals/ImageCropper"
import { cn } from "../../shared/utils/cn"
import { FaCamera, FaCropSimple, FaUser } from "react-icons/fa6"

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
        <div className="flex flex-col items-center gap-4 text-center">
            <input
                id="user-avatar"
                className="!hidden"
                type="file"
                onChange={handleInputChange}
            />
            <div className="rounded-full bg-brand-gradient p-1 shadow-glow">
                <div className="relative size-32 overflow-hidden rounded-full bg-slate-100 ring-4 ring-white">
                    {preview ? (
                        <img src={preview} alt="User avatar" className="absolute inset-0 size-full object-cover"/>
                    ) : (
                        <div className="flex size-full items-center justify-center text-5xl text-slate-300">
                            <FaUser />
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={() => setOpen(true)}
                        aria-label="Cắt chỉnh ảnh"
                        className={cn(
                            "absolute inset-0 flex-col justify-center items-center gap-1 rounded-full",
                            "text-xs font-medium text-white bg-slate-900/50",
                            "transition-opacity opacity-0 hover:opacity-100",
                            imgSrc ? 'flex' : 'hidden'
                        )}
                    >
                        <FaCropSimple className="text-lg"/>
                        Cắt ảnh
                    </button>
                </div>
            </div>
            <label
                htmlFor="user-avatar"
                className="inline-flex items-center gap-2 px-4 h-10 rounded-xl bg-primary-50 text-sm font-semibold text-primary cursor-pointer hover:bg-primary-100 transition-colors"
            >
                <FaCamera />
                Đổi avatar
            </label>
            <p className="text-xs text-slate-500">
                {imgSrc ? "Di chuột vào ảnh và nhấp để cắt chỉnh" : "Chọn ảnh từ thiết bị của bạn"}
            </p>
            <ImageCropper
                open={open}
                onClose={() => setOpen(false)}
                src={imgSrc}
                onCrop={handleImageCrop}
            />
        </div>
    )
}
