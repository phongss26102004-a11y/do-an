import { useNavigate } from "react-router-dom"
import { FaPlus } from "react-icons/fa6"
import ProfileForm from "../../shared/components/profile/ProfileForm"
import { Profile } from "../../shared/types/profile"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createProfile } from "../../shared/apis/profileApi"
import { toast } from "react-toastify"
import PageHeader from "../../shared/components/layout/PageHeader"

const AddProfile = () => {

    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const addMutation = useMutation({
        mutationFn: createProfile,
        onSuccess: (data) => {
            if(data.result) queryClient.setQueryData(['profile', data.result.id], data)
            queryClient.invalidateQueries({queryKey: ['my-profiles']})
            queryClient.invalidateQueries({queryKey: ['all-profiles']})
            toast.success(data.message ?? "Thêm mới hồ sơ thành công!")
            navigate("/ho-so-ung-vien")
        }
    })

    const onSubmit = (value: Profile) => {
        addMutation.mutate(value)
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full max-w-5xl mx-auto">
                <PageHeader
                    icon={FaPlus}
                    title="Thêm hồ sơ"
                    description="Linh hoạt ứng tuyển với các hồ sơ khác nhau."
                />
                <ProfileForm
                    onSubmit={onSubmit}
                    isLoading={addMutation.isPending}
                    onCancel={() => navigate("/ho-so-ung-vien")}
                />
            </section>
        </main>
    )
}

export default AddProfile
