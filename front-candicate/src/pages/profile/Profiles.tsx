import { useState } from "react"

import ProfileItem from "../../shared/components/profile/ProfileItem"
import Pagination from "../../shared/components/pagination/Pagination"
import { Form, Input } from "antd"
import { Link } from "react-router-dom"
import { FaMagnifyingGlass, FaPlus, FaRegIdBadge } from "react-icons/fa6"
import ConfirmationModal from "../../shared/components/modals/ConfirmationModal"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { deleteProfile, getProfilesWithPage } from "../../shared/apis/profileApi"
import { toast } from "react-toastify"
import PageHeader from "../../shared/components/layout/PageHeader"
import StateMessage from "../../shared/components/state/StateMessage"

const Profiles = () => {

    const [search, setSearch] = useState("")
    const [page, setPage] = useState(1)
    const [openDelete, setOpenDelete] = useState({
        open: false,
        id: ''
    })
    const queryClient = useQueryClient()
    const {data, isLoading, isError } = useQuery({
        queryKey: ['my-profiles', page, search],
        queryFn: () => getProfilesWithPage({
            page: page - 1,
            size: 6,
            sortBy: 'updatedAt',
            direction: 'desc',
            search
        }),
        retry: 0
    })

    const deleteMutation = useMutation({
        mutationFn: (id: string) => deleteProfile(id),
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['my-profiles']})
            queryClient.invalidateQueries({queryKey: ['all-profiles']})
            setOpenDelete({
                open: false,
                id: ''
            })
            toast.success(data.message ?? 'Xóa hồ sơ thành công!')
        }
    })

    const handleSearch = (value: { search: string}) => {
        setPage(1)
        setSearch(value.search)
    }

    const handleDelete = () => {
        if(openDelete.id) {
            deleteMutation.mutate(openDelete.id)
        }
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full">
                <PageHeader
                    icon={FaRegIdBadge}
                    title="Hồ sơ của tôi"
                    description="Quản lý hồ sơ của bạn tại đây"
                    actions={
                        <Link
                            to="/tao-ho-so"
                            className="inline-flex items-center gap-2 px-5 h-11 bg-brand-gradient text-white font-semibold rounded-xl shadow-glow hover:brightness-110 transition-all whitespace-nowrap"
                        >
                            <FaPlus className="text-sm" />
                            Thêm hồ sơ
                        </Link>
                    }
                />
                <div className="surface-card p-4 mb-6">
                    <Form
                        onFinish={handleSearch}
                        className="w-full"
                    >
                        <Form.Item
                            name="search"
                            className="!mb-0"
                        >
                            <div className="flex flex-col sm:flex-row gap-3">
                                <Input
                                    placeholder="Tìm kiếm hồ sơ"
                                    onChange={(e) => setSearch(e.target.value)}
                                    prefix={<FaMagnifyingGlass className="text-slate-400 mr-1" />}
                                    className="sm:max-w-md"
                                />
                                <button
                                    className="px-5 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold whitespace-nowrap transition-colors"
                                    type="submit"
                                >
                                    Tìm kiếm
                                </button>
                            </div>
                        </Form.Item>
                    </Form>
                </div>
                {(isLoading || isError) && (
                    <div className="surface-card">
                        <StateMessage loading={isLoading} error={isError} />
                    </div>
                )}
                {data?.result.profiles.length === 0 && (
                    <div className="surface-card py-6">
                        <StateMessage
                            empty
                            emptyText="Chưa có hồ sơ."
                            emptyAction={
                                <Link
                                    to="/tao-ho-so"
                                    className="mt-2 inline-flex items-center gap-2 px-5 h-11 bg-brand-gradient text-white font-semibold rounded-xl shadow-glow hover:brightness-110 transition-all"
                                >
                                    <FaPlus className="text-sm" />
                                    Tạo hồ sơ
                                </Link>
                            }
                        />
                    </div>
                )}
                <div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                    {data?.result.profiles.map(profile  =>
                        <ProfileItem
                            profile={profile}
                            key={profile.id}
                            className="w-full"
                            onDelete={(id) => setOpenDelete({
                                open: true,
                                id
                            })}
                        />
                    )}
                </div>
                <Pagination
                    onPageChange={setPage}
                    currentPage={page}
                    totalPages={data?.result.totalPages!}
                />
                <ConfirmationModal
                    title={"Xóa hồ sơ"}
                    description={`Bạn chắc chắn muốn xóa hồ sơ "${data?.result.profiles.find(_ => _.id === openDelete.id)?.name}"?`}
                    isOpen={openDelete.open}
                    onConfirm={handleDelete}
                    onClose={() => setOpenDelete({
                        open: false,
                        id: ''
                    })}
                    confirmButtonClassName="bg-rose-500 text-white hover:bg-rose-600"
                    confirmText="Xóa"
                    loading={deleteMutation.isPending}
                />
            </section>
        </main>

    )
}

export default Profiles
