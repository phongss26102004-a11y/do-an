import { Modal, Slider } from "antd"
import { useCallback, useEffect, useState } from "react"
import Cropper, { Area } from "react-easy-crop"
import { FaCropSimple, FaMagnifyingGlassPlus, FaRotate } from "react-icons/fa6"
import getCroppedImg from "../../utils/cropImage"

type ImageCropperProps = {
    open?: boolean
    src?: string
    onClose?: () => void
    onCrop?: (srcCropped: any) => void
    aspect?: number
}

export default function ImageCropper({open, src, onClose, onCrop, aspect = 1}: ImageCropperProps) {

    const [loading, setLoading] = useState(false)
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1)
    const [rotation, setRotation] = useState(0)

    useEffect(() => {
        setCrop({ x: 0, y: 0 })
        setZoom(1)
        setRotation(0)
    }, [src])

    const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null)

    const onCropComplete = useCallback((_: Area, cap: Area) => {
        setCroppedAreaPixels(cap)
    }, [])

    const handleOK = () => {
        setLoading(true)
        getCroppedImg(src, croppedAreaPixels, rotation).then((result) => {
            onCrop?.(result)
            onClose?.()
        }).catch(e => {
            console.error(e)
        }).finally(() => {
            setLoading(false)
        })
    }

    return (
        <Modal
            title={
                <span className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-primary-50 text-primary">
                        <FaCropSimple />
                    </span>
                    Chỉnh sửa hình ảnh
                </span>
            }
            open={open}
            onOk={handleOK}
            onCancel={onClose}
            onClose={onClose}
            confirmLoading={loading}
            okText="Áp dụng"
            cancelText="Hủy"
            okButtonProps={{ className: "!bg-brand-gradient !border-transparent" }}
            centered
            width={540}
            style={{
                transform: ''
            }}
        >
            {src && (
                <>
                    <div className="relative mt-4 w-full h-80 overflow-hidden rounded-xl bg-slate-900">
                        <Cropper
                            image={src}
                            crop={crop}
                            zoom={zoom}
                            rotation={rotation}
                            aspect={aspect}
                            maxZoom={10}
                            zoomSpeed={2}
                            onRotationChange={setRotation}
                            onCropChange={setCrop}
                            onZoomChange={setZoom}
                            onCropComplete={onCropComplete}
                        />
                    </div>
                    <div className="mt-4 space-y-3 rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200/70">
                        <div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                                    <FaMagnifyingGlassPlus className="text-primary" />
                                    Thu phóng
                                </span>
                                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                                    {zoom.toFixed(1)}x
                                </span>
                            </div>
                            <Slider
                                value={zoom}
                                min={1}
                                max={10}
                                step={0.1}
                                onChange={setZoom}
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="inline-flex items-center gap-2 font-medium text-slate-700">
                                    <FaRotate className="text-primary" />
                                    Quay
                                </span>
                                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                                    {Math.round(rotation)}°
                                </span>
                            </div>
                            <Slider
                                value={rotation}
                                min={0}
                                max={360}
                                step={1}
                                onChange={setRotation}
                            />
                        </div>
                    </div>
                </>
            )}
        </Modal>
    )
}
