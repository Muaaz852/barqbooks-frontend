import ResetPasswordFormData from "../schemas/reset-password-schema";

export const resetPasswordAction = async (data: ResetPasswordFormData) => {
  try {
    const response = await {
      success: true,
      data: data,
      message: "Password Successfully Reset",
    };
    return response;
  } catch (error) {
    throw error;
  }
};
