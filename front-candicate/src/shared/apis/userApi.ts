import { ApiResponse } from "../types/apiResponse";
import { User, UserUpdateRequest } from "../types/user";
import http from "../utils/http";

export const updateUserApi = async (value: UserUpdateRequest) => {
    const res = await http.put<ApiResponse<User>>("/identity/users/update/my-info", value)
    return res.data
}
export type ChangePasswordRequest = {
    current_password: string
    new_password: string
    confirm_password: string
}

export const changePasswordApi = async (value: ChangePasswordRequest) => {
    const res = await http.put<ApiResponse<boolean>>("/identity/users/change-password", value)
    return res.data
}
