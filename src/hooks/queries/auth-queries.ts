import { loginAction } from "@/features/auth/actions/login";
import { LoginFormData } from "@/features/auth/schemas/login-schema";
import { useMutation } from "@tanstack/react-query";
import { signupAction } from "@/features/auth/actions/signup";
import { userInfoAction } from "@/features/auth/actions/userinfo";
import SignupFormField from "@/features/auth/schemas/signup-schema";
import UserInfoFormField from "@/features/auth/schemas/userInfo-schema";
import ResetPasswordFormData from "@/features/auth/schemas/reset-password-schema";
import { resetPasswordAction } from "@/features/auth/actions/reset-password";
import { updatePasswordAction } from "@/features/auth/actions/update-password";
import UpdatePasswordFormData from "@/features/auth/schemas/update-password-schema";

// export const useRegisterUserQuery = () => {
// //   eslint-disable-next-line @typescript-eslint/ban-ts-comment
// //   @ts-expect-error
//   return useMutation({
//     mutationFn: () => {
//       //   Server Action
//     },
//   });
// };

export const useLoginQuery = () => {
  return useMutation({
    mutationFn: (data: LoginFormData) => {
      const response = loginAction(data);
      return response;
    },
  });
};

export const useRegisterUserQuery = () => {
  return useMutation({
    mutationFn: (data: SignupFormField) => signupAction(data),
  });
};

export const useUserInfoQuery = () => {
  return useMutation({
    mutationFn: (data: UserInfoFormField) => userInfoAction(data),
  });
};
export const useResetPasswordQuery = () => {
  return useMutation({
    mutationFn: (data: ResetPasswordFormData) => resetPasswordAction(data),
  });
};
export const useUpdatePasswordQuery = () => {
  return useMutation({
    mutationFn: (data: UpdatePasswordFormData) => updatePasswordAction(data),
  });
};
