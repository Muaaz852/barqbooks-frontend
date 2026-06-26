import UpdatePasswordFormData from "../schemas/update-password-schema";

export const updatePasswordAction = async (data: UpdatePasswordFormData) => {
  try {
    const response = await {
      success: true,
      data: data,
      message: "Password Successfully Update",
    };
    return response;
  } catch (error) {
    throw error;
  }
};
