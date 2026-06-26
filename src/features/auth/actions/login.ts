import { LoginFormData } from "../schemas/login-schema";

export const loginAction = async (data: LoginFormData) => {
  try {
    return { data, message: "login successfull", success: true };
  } catch (error) {
    throw error;
  }
};
