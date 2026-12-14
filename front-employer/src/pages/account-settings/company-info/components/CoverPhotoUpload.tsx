import { ChangeEvent, useEffect, useState } from "react"
import { base64Converter } from "../../../../shared/utils/base64Converter"
import { cn } from "../../../../shared/utils/cn"
import { FaCloudArrowUp, FaCropSimple } from "react-icons/fa6"
import { IoCameraOutline } from "react-icons/io5"
import ImageCropper from "../../../../shared/components/modals/ImageCropper"

type CoverPhotoUploadProps = {
    src?: string,
    onChange?: (imgSrc: string | ArrayBuffer | null) => void
}

const CoverPhotoUpload = ({src, onChange} : CoverPhotoUploadProps) => {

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
        <div className="flex items-center gap-4 w-full">
            <input
                id="cover-photo"
                className="hidden"
                type="file"
                onChange={handleInputChange}
                accept="image/*"
            />
            <div className="relative w-full aspect-[7/2] min-h-32 rounded-2xl bg-slate-50">
                {preview ? (
                    <img
                        src={preview}
                        alt="Cover photo"
                        className="absolute inset-0 size-full rounded-2xl object-cover ring-1 ring-slate-200"
                    />
                ) : (
                    <label
                        htmlFor="cover-photo"
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-slate-200 text-center cursor-pointer transition-colors hover:border-primary/50 hover:bg-primary-50/40 group"
                    >
                        <span className="flex size-11 items-center justify-center rounded-2xl bg-white text-xl text-primary shadow-card transition-transform group-hover:-translate-y-0.5">
                            <FaCloudArrowUp />
                        </span>
                        <span className="text-sm font-semibold text-slate-700">Chọn ảnh bìa công ty</span>
                        <span className="text-xs text-slate-400">Tỉ lệ khuyến nghị 7:2</span>
                    </label>
                )}
                <button
                    onClick={() => setOpen(true)}
                    className={cn(
                        "absolute inset-0 flex-col justify-center items-center gap-1 rounded-2xl",
                        "bg-slate-900/40 text-white text-sm font-semibold",
                        "transition-opacity opacity-0 hover:opacity-100",
                        imgSrc ? 'flex' : 'hidden'
                    )}
                    aria-label="Cắt chỉnh ảnh bìa"
                >
                    <FaCropSimple className="text-lg"/>
                    Cắt ảnh
                </button>
                {preview ? (
                    <label
                        htmlFor="cover-photo"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 h-9 px-3 rounded-lg bg-white/90 text-sm font-semibold text-slate-700 shadow-card backdrop-blur cursor-pointer hover:bg-white transition-colors"
                    >
                        <IoCameraOutline className="text-base"/>
                        <span className="hidden sm:inline">Đổi ảnh bìa</span>
                    </label>
                ) : null}
            </div>
            <ImageCropper
                aspect={7 / 2}
                open={open}
                onClose={() => setOpen(false)}
                src={imgSrc}
                onCrop={handleImageCrop}
            />
        </div>
    )
}

export default CoverPhotoUpload
