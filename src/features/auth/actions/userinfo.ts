"use server"

import FormField from "../schemas/userInfo-schema";

export const userInfoAction = async (data: FormField) => {
    try {
        const response = await { success: true, data: data, message: 'User Info Completed' };
        return response
    } catch (error) {
        throw error;
    }
}