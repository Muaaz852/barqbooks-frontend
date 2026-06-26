"use server";
import { cookies } from "next/headers";
type APIWrapperProps = {
    url: string;
    method: string;
    body?: object;
    isFormData?: boolean;
    responseType?: "json" | "blob",
    tag?: string;
}
const API = async ({ url, method, body, isFormData, responseType, tag }: APIWrapperProps) => {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_BASE_URL}${url}`, {
                method,
                headers: {
                    ...(isFormData
                        ? {}
                        : { "Content-Type": "application/json" }),
                    'Cookie': `token=${token}`
                },
                body: isFormData ? body as FormData : JSON.stringify(body),
                next: tag ? { tags: [tag] } : undefined
            },
        )

        if (responseType === "blob") {
            return response.blob();
        }
        return response.json()
    } catch (error) {
        throw error;
    }
}

export default API;
