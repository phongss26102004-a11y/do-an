import { useNavigate, useParams } from "react-router-dom"
import { FaPenToSquare } from "react-icons/fa6"
import { Profile } from "../../shared/types/profile"
import ProfileForm from "../../shared/components/profile/ProfileForm"
import { getProfile, updateProfile } from "../../shared/apis/profileApi"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"
import PageHeader from "../../shared/components/layout/PageHeader"
import StateMessage from "../../shared/components/state/StateMessage"

const UpdateProfile = () => {

    const { profileId } = useParams()
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const { data, isLoading, isError } = useQuery({
        queryKey: ['profile', profileId],
        queryFn: () => getProfile(profileId!),
        enabled: !!profileId,
        retry: 0
    })

    const updateMutation = useMutation({
        mutationFn: ({id, value}: {id: string, value: Profile}) => updateProfile(id, value),
        onSuccess: (data) => {
            queryClient.setQueryData(['profile', profileId], data)
            queryClient.invalidateQueries({queryKey: ['my-profiles']})
            queryClient.invalidateQueries({queryKey: ['all-profiles']})
            toast.success(data.message ?? "Cập nhật hồ sơ thành công!")
        }
    })

    const onSubmit = (value: Profile) => {
        updateMutation.mutate({
            id: profileId!,
            value
        })
    }

    return (
        <main className="container mx-auto py-8 px-4">
            <section className="w-full max-w-5xl mx-auto">
                <PageHeader
                    icon={FaPenToSquare}
                    title="Chỉnh sửa hồ sơ"
                    description="Cập nhật thông tin để hồ sơ của bạn luôn nổi bật."
                />
                {(isLoading || isError || !data?.result) && (
                    <div className="surface-card">
                        <StateMessage loading={isLoading} error={isError || !data?.result} />
                    </div>
                )}
                {(!!data?.result && !isLoading && !isError)
                ? <ProfileForm
                    initialValues={data.result}
                    onSubmit={onSubmit}
                    isLoading={updateMutation.isPending}
                    onCancel={() => navigate("/ho-so-ung-vien")}
                />
                : <></>}

            </section>
        </main>
    )
}

export default UpdateProfile
