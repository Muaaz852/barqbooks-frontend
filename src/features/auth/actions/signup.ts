"use server"

import FormField from "../schemas/signup-schema";

export const signupAction = async (data: FormField) => {
    try {
        const response = await { success: true, data: data, message: 'Signup successful' }
        return response
    } catch (error) {
        throw error;
    }
}