import { DatePicker, Form, Input, Select } from "antd"
import Card from "../../../shared/components/cards/Card"
import { JOB_FIELDS } from "../../../shared/constants/jobField"
import { RANKS } from "../../../shared/constants/rank"
import { EXP } from "../../../shared/constants/exp"
import { FORM_OF_WORK } from "../../../shared/constants/formOfWork"
import { CITIES } from "../../../shared/constants/city"
import QuillTextEditor from "../../../shared/components/quill/QuillTextEditor"
import { Link, useParams } from "react-router-dom"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getJobById, updateJob } from "../../../shared/apis/jobApi"
import { toast } from "react-toastify"
import { Job } from "../../../shared/types/job"
import { cn } from "../../../shared/utils/cn"
import { ApiResponse } from "../../../shared/types/apiResponse"
import { useEffect } from "react"
import { SALARY } from "../../../shared/constants/salary"
import { CATEGORIES } from "../../../shared/constants/category"
import dayjs from "dayjs"
import { IconType } from "react-icons"
import { IoBriefcaseOutline, IoDocumentTextOutline } from "react-icons/io5"
import { FaCircleExclamation, FaFloppyDisk, FaPenToSquare } from "react-icons/fa6"

type SectionHeaderProps = {
    icon: IconType
    title: string
    description: string
}

const SectionHeader = ({ icon: Icon, title, description }: SectionHeaderProps) => (
    <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-100">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-xl text-primary">
            <Icon />
        </span>
        <div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">{title}</h2>
            <p className="text-sm text-slate-500">{description}</p>
        </div>
    </div>
)

const UpdateJob = () => {

    const { jobId } = useParams()
    const [form] = Form.useForm()
    const queryClient = useQueryClient()
    const { data, isLoading, isError } = useQuery({
        queryKey: ["job", jobId],
        queryFn: () => getJobById(jobId!),
        enabled: !!jobId,
        retry: 1,
    })
    const updateMutation = useMutation({
        mutationFn: updateJob,
        onSuccess: (data) => {
            toast.success(data.message ?? "Cập nhật tin tuyển dụng thành công!")
            queryClient.setQueryData<ApiResponse<Job>>(['job', jobId], data)
            queryClient.invalidateQueries({queryKey: ["my-jobs"]})
            queryClient.invalidateQueries({queryKey: ["all-jobs"]})
        },
    })

    useEffect(() => {
        if(data?.result) {
            form.setFieldsValue({
                ...data.result,
            })
        }
    }, [data])

    const onSubmit = (values: Job) => {
        const formData: Job = {
            ...values,
            id: jobId!
        }
        updateMutation.mutate(formData)
    }

    return (
        <div className="flex flex-col gap-6 p-4 sm:p-6">
            <Card className="relative overflow-hidden">
                <div className="pointer-events-none absolute -right-10 -top-12 size-44 rounded-full bg-primary-400/15 blur-3xl"></div>
                <div className="relative flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-gradient text-xl text-white shadow-glow">
                        <FaPenToSquare />
                    </span>
                    <div className="min-w-0">
                        <h1 className="text-xl font-bold tracking-tight text-slate-900">Chỉnh sửa tin tuyển dụng</h1>
                        <p className="text-sm text-slate-500 line-clamp-1">
                            {data?.result?.title ?? "Cập nhật thông tin cho tin tuyển dụng của bạn."}
                        </p>
                    </div>
                </div>
            </Card>
            {isLoading && (
                <Card>
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <div className="relative size-10">
                            <div className="absolute inset-0 rounded-full border-4 border-primary-100"></div>
                            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                        </div>
                        <p className="text-sm font-medium text-slate-500">Đang tải dữ liệu...</p>
                    </div>
                </Card>
            )}
            {isError && (
                <Card>
                    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
                        <span className="flex size-14 items-center justify-center rounded-2xl bg-rose-50 text-2xl text-rose-500"><FaCircleExclamation /></span>
                        <p className="font-medium text-slate-700">Có lỗi xảy ra, vui lòng thử lại sau!</p>
                    </div>
                </Card>
            )}
            {data?.result ? <Form
                layout="vertical"
                className="flex w-full flex-col gap-6"
                onFinish={onSubmit}
                scrollToFirstError
                initialValues={{
                    ...data.result,
                    deadline: dayjs(data.result.deadline, "YYYY-MM-DD"),
                }}
            >
                <Card className="sm:p-6 pb-1 sm:pb-1">
                    <SectionHeader
                        icon={IoBriefcaseOutline}
                        title="Thông tin việc làm"
                        description="Thông tin chung về vị trí bạn cần tuyển"
                    />
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-5">
                        <Form.Item
                            label="Tiêu đề tin tuyển dụng"
                            name="title"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập tiêu đề tin tuyển dụng!"
                                }
                            ]}
                        >
                            <Input
                                type="text"
                                placeholder="VD: Tuyển dụng nhân viên kinh doanh"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Ngành nghề"
                            name="category"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn ngành nghề!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Ngành nghề"
                                options={CATEGORIES.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Lĩnh vực công việc"
                            name="job_field"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn lĩnh vực!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Lĩnh vực công việc"
                                options={JOB_FIELDS.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Số lượng tuyển"
                            name="number_of_recruits"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập số lượng tuyển!"
                                }
                            ]}
                        >
                            <Input
                                type="number"
                                min={1}
                                placeholder="Nhập số lượng tuyển"
                            />
                        </Form.Item>
                        <Form.Item
                            label="Giới tính"
                            name="gender"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn giới tính!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Chọn giới tính"
                                options={[
                                    {
                                        value: 0,
                                        label: "Không yêu cầu"
                                    },
                                    {
                                        value: 1,
                                        label: "Nam",
                                    },
                                    {
                                        value: 2,
                                        label: "Nữ",
                                    }
                                ]}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Cấp bậc"
                            name="rank"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn cấp bậc!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Chọn cấp bậc"
                                options={RANKS.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Kinh nghiệm"
                            name="exp"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn kinh nghiệm!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Chọn kinh nghiệm"
                                options={EXP.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Mức lương"
                            name="salary"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập mức lương!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Mức lương"
                                options={SALARY.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Hình thức làm việc"
                            name="form_of_work"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn hình thức làm việc!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                placeholder="Chọn hình thức làm việc"
                                options={FORM_OF_WORK.map(item => (
                                    {
                                        value: item.id,
                                        label: item.name
                                    }
                                ))}
                            />
                        </Form.Item>
                        <Form.Item
                            label="Khu vực"
                            name="location"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng chọn khu vực!"
                                }
                            ]}
                        >
                            <Select
                                showSearch
                                mode="multiple"
                                placeholder="Chọn khu vực"
                                options={CITIES.map(item => (
                                    {
                                        value: item,
                                        label: item
                                    }
                                ))}
                            />
                        </Form.Item>
                    </div>
                </Card>
                <Card className="sm:p-6 pb-1 sm:pb-1">
                    <SectionHeader
                        icon={IoDocumentTextOutline}
                        title="Chi tiết việc làm"
                        description="Mô tả công việc, yêu cầu và quyền lợi dành cho ứng viên"
                    />
                    <Form.Item
                        label="Mô tả công việc"
                        name="description"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập mô tả công việc!"
                            }
                        ]}
                    >
                        <QuillTextEditor
                            placeholder="Nội dung mô tả công việc"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Yêu cầu ứng viên"
                        name="requirement"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập yêu cầu ứng viên!"
                            }
                        ]}
                    >
                        <QuillTextEditor
                            placeholder="Nội dung yêu cầu ứng viên"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Quyền lợi ứng viên"
                        name="benefit"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập quyền lợi ứng viên!"
                            }
                        ]}
                    >
                        <QuillTextEditor
                            placeholder="Nội dung quyền lợi ứng viên"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Thu nhập"
                        name="salary_details"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng mô tả thu nhập!"
                            }
                        ]}
                    >
                        <QuillTextEditor
                            placeholder="Nội dung mô tả thu nhập"
                        />
                    </Form.Item>
                    <Form.Item
                        label="Địa chỉ làm việc"
                        name="location_details"
                        rules={[
                            {
                                required: true,
                                message: "Vui lòng nhập địa chỉ làm việc!"
                            }
                        ]}
                    >
                        <QuillTextEditor
                            placeholder="Nội dung địa chỉ làm việc"
                        />
                    </Form.Item>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-5">
                        <Form.Item
                            label="Hạn nộp CV"
                            name="deadline"
                            rules={[
                                {
                                    required: true,
                                    message: "Vui lòng nhập hạn nộp hồ sơ!"
                                }
                            ]}
                        >
                            <DatePicker
                                className="w-full"
                                format="DD/MM/YYYY"
                                placeholder="Chọn ngày hết hạn nộp hồ sơ"
                            />
                        </Form.Item>
                    </div>
                </Card>
                <Card className="flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-slate-500">Vui lòng kiểm tra kỹ thông tin trước khi lưu thay đổi.</p>
                    <div className="flex gap-3 justify-end">
                        <Link
                            to="/jobs"
                            className="inline-flex items-center justify-center h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700! font-semibold transition-colors"
                        >
                            Hủy
                        </Link>
                        <button
                            className={cn(
                                "inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-brand-gradient text-white font-semibold shadow-glow hover:brightness-110 transition-all",
                                updateMutation.isPending && "opacity-60 cursor-progress"
                            )}
                            type="submit"
                            disabled={updateMutation.isPending}
                        >
                            {!updateMutation.isPending && <FaFloppyDisk className="text-sm" />}
                            {updateMutation.isPending ? "Đang lưu..." : "Lưu thay đổi"}
                        </button>
                    </div>
                </Card>
            </Form> : <></>}
        </div>
    )
}

export default UpdateJob
