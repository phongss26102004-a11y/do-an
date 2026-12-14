import { useState } from "react"
import { Company } from "../../../../shared/types/company"
import LogoUpload from "./LogoUpload"
import BusinessTypeOptions from "./BusinessTypeOptions"
import { Form, Input, Select } from "antd"
import { COMPANY_FIELDS } from "../../../../shared/constants/companyField"
import TextEditor from "../../../../shared/components/quill/QuillTextEditor"
import CoverPhotoUpload from "./CoverPhotoUpload"
import placeholderImg from "../../../../assets/images/placeholder.webp"
import { cn } from "../../../../shared/utils/cn"
import useCompany from "../../../../shared/hooks/useCompany"
import { FaFloppyDisk } from "react-icons/fa6"

type CompanyFormProps = {
    company?: Company
    onCloseForm?: () => void
}

const SIZE_OPTIONS = ['1-9', '10-24', '25-99', '100-499', '500-1000', '1000+', '3000+', '5000+', '10000+',]

type SectionTitleProps = {
    title: string
    description?: string
}

const SectionTitle = ({ title, description }: SectionTitleProps) => (
    <div className="flex items-start gap-3 mb-4">
        <span className="mt-0.5 h-5 w-1.5 shrink-0 rounded-full bg-brand-gradient"></span>
        <div>
            <h3 className="font-semibold tracking-tight text-slate-900">{title}</h3>
            {description ? <p className="text-sm text-slate-500">{description}</p> : null}
        </div>
    </div>
)

export default function EditCompany({company, onCloseForm}: CompanyFormProps) {

    const [logo, setLogo] = useState(company?.logo_url)
    const [coverPhoto, setCoverPhoto] = useState(company?.cover_photo)
    const [businessType, setBusinessType] = useState(company?.business_type)
    const { update, isUpdating } = useCompany()

    const onSubmit = (value: any) => {
        const data: Company = {
            ...value,
            logo_url: logo,
            cover_photo: coverPhoto,
            business_type: businessType,
        }

        update(data, {
            onSuccess: () => {
                onCloseForm?.()
            }
        })
    }

    return (
        <div className="rounded-2xl border border-slate-200/80 p-4 sm:p-6">
            <SectionTitle
                title="Ảnh bìa & ảnh đại diện"
                description="Hình ảnh nhận diện thương hiệu của doanh nghiệp"
            />
            <div className="relative mb-8 sm:pb-12">
                <CoverPhotoUpload src={coverPhoto} onChange={(e) => setCoverPhoto(e as string)}/>
                <div className="mt-4 sm:mt-0 sm:absolute sm:left-6 sm:bottom-0">
                    <LogoUpload src={logo ? logo : placeholderImg} onChange={(e) => setLogo(e as string)}/>
                </div>
            </div>
            <SectionTitle title="Loại hình kinh doanh"/>
            <div className="flex w-full mb-8">
                <BusinessTypeOptions selectedValue={businessType} onChange={setBusinessType}/>
            </div>
            <SectionTitle title="Thông tin doanh nghiệp"/>
            <Form
                layout="vertical"
                onFinish={onSubmit}
                className="w-full"
                initialValues={company}
            >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
                    <Form.Item
                        label={`Mã số thuế ${businessType === 1 ? ' người đại diện' : ''}`}
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập mã số thuế!'
                            }
                        ]}
                        name="tax_code"
                    >
                        <Input
                            placeholder="Nhập mã số thuế"
                        />
                    </Form.Item>
                    <Form.Item
                        label={businessType === 0 ? 'Tên công ty' : 'Tên hộ kinh doanh'}
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập tên công ty!'
                            }
                        ]}
                        name="name"
                    >
                        <Input
                            placeholder="Nhập tên công ty"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Website"
                        name="website"
                    >
                        <Input
                            placeholder="https://..."
                        />
                    </Form.Item>
                    <Form.Item
                        label="Lĩnh vực hoạt động"
                        name="fields"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng chọn lĩnh vực hoạt động!"
                            }
                        ]}
                    >
                        <Select
                            showSearch
                            mode="multiple"
                            className="w-full"
                            placeholder="Chọn lĩnh vực hoạt động"
                            options={COMPANY_FIELDS.map(item => (
                                {
                                    value: item.id,
                                    label: item.name
                                }
                            ))}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Quy mô công ty"
                        name="size"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng chọn quy mô công ty!"
                            }
                        ]}
                    >
                        <Select
                            showSearch
                            className="w-full"
                            placeholder="Chọn quy mô công ty"
                            options={SIZE_OPTIONS.map(item => (
                                {
                                    value: item,
                                    label: `${item} nhân viên`
                                }
                            ))}
                        />
                    </Form.Item>
                    <Form.Item
                        label="Địa chỉ"
                        name="address"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập địa chỉ!'
                            }
                        ]}
                    >
                        <Input
                            placeholder="Địa chỉ"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Email"
                        name="email"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập email!'
                            }
                        ]}
                    >
                        <Input
                            placeholder="Nhập email"
                            type="email"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Số điện thoại"
                        name="phone"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập số điện thoại!'
                            }
                        ]}
                    >
                        <Input
                            placeholder="Nhập số điện thoại"
                            type="tel"
                        />
                    </Form.Item>
                    <Form.Item
                        className="md:col-span-2"
                        label="Mô tả công ty"
                        name="description"
                        rules={[
                            {
                                required: true,
                                message: 'Vui lòng nhập mô tả công ty!'
                            }
                        ]}
                    >
                        <TextEditor
                            placeholder="Mô tả công ty"
                        />
                    </Form.Item>
                </div>
                <div className="flex w-full justify-end gap-3 pt-5 border-t border-slate-100">
                    <button
                        type="button"
                        className="h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold transition-colors"
                        onClick={onCloseForm}
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        className={cn(
                            "inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-brand-gradient text-white font-semibold shadow-glow hover:brightness-110 transition-all",
                            isUpdating && "opacity-60 cursor-progress"
                        )}
                    >
                        {!isUpdating && <FaFloppyDisk className="text-sm" />}
                        {isUpdating ? "Đang xử lý..." : "Lưu thay đổi"}
                    </button>
                </div>
            </Form>
        </div>
    )
}
