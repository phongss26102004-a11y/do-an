import { Form, Input } from "antd";
import Card from "../../shared/components/cards/Card";
import { IoMegaphoneOutline } from "react-icons/io5";
import { FaArrowRight } from "react-icons/fa6";
import { BsBriefcase } from "react-icons/bs";

export default function RecruitmentCampaigns() {


    const onSubmit = (data: any) => {
        console.log(data)
    }

    return (
        <div className="p-4 sm:p-6">
            <Card className="relative mx-auto max-w-2xl overflow-hidden p-0 animate-fade-in-up">
                <div className="relative overflow-hidden bg-hero-gradient px-6 py-8 sm:px-8 text-white">
                    <div className="absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_right,black_30%,transparent_75%)]"></div>
                    <div className="relative flex items-center gap-4">
                        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-2xl ring-1 ring-white/25 backdrop-blur">
                            <IoMegaphoneOutline />
                        </span>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight">Tạo chiến dịch tuyển dụng của bạn</h3>
                            <p className="text-sm text-emerald-50/90">Đặt tên cho chiến dịch để dễ dàng quản lý tin đăng và hồ sơ ứng viên</p>
                        </div>
                    </div>
                </div>
                <div className="p-6 sm:p-8">
                    <Form
                        onFinish={onSubmit}
                        layout="vertical"
                    >
                        <Form.Item
                            label="Tên chiến dịch tuyển dụng"
                            name="recruitment_campaign_name"
                            rules={[
                                {
                                    required: true,
                                    message: 'Tên chiến dịch tuyển dụng không được để trống'
                                }
                            ]}
                        >
                            <Input
                                size="large"
                                prefix={<BsBriefcase className="mr-1 text-slate-400" />}
                                placeholder={`VD: Tuyển dụng nhân viên Marketing tháng ${new Date().getMonth() + 1} ...`}
                            />
                        </Form.Item>
                        <Form.Item className="mb-0!">
                            <button
                                type="submit"
                                className="bg-brand-gradient flex items-center justify-center gap-2 rounded-xl text-white font-semibold text-base w-full h-12 shadow-glow hover:brightness-110 transition-all"
                            >
                                Tiếp theo <FaArrowRight className="text-sm" />
                            </button>
                        </Form.Item>
                    </Form>
                </div>
            </Card>
        </div>
    )
}
