"use client";

import React from "react";
import { Button, Input } from "@mantine/core";
import Image from "next/image";
import mailImage from "../../../../public/images/input-email.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useResetPasswordQuery } from "@/hooks/queries/auth-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";
import ResetPasswordFormData, {
  schema,
} from "../schemas/reset-password-schema";
import theme from "@/constants/theme";
import { useRouter } from "next/navigation";

const ResetPasswordForm = () => {
  const router = useRouter();
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordFormData>({
    resolver: zodResolver(schema),
  });

  const resetPasswordQuery = useResetPasswordQuery();

  const onSubmit: SubmitHandler<ResetPasswordFormData> = async (
    data: ResetPasswordFormData
  ) => {
    try {
      const response = await resetPasswordQuery.mutateAsync(data);
      if (response?.success) {
        reset();
        router.push("/mail");
        notification({
          message: "Reset Password Succenssfull",
          icon: NotificationType.SUCCESS,
        });
      } else {
        notification({
          message: "Reset Failed",
          icon: NotificationType.FAILURE,
        });
      }
    } catch (error) {
      notification({
        message:
          error instanceof Error
            ? error.message
            : "An unexpected error occurred.",
        icon: NotificationType.FAILURE,
      });
    }
  };

  return (
    <section className="tw-bg-barqbooks-white tw-rounded-[8px] tw-w-[25rem] tw-p-6 tw-m-6 ">
      <form onSubmit={handleSubmit(onSubmit)}>
        <p className="tw-text-barqbooks-secondary-extraDark tw-font-semibold tw-text-[20px]">
          Reset Your Password!
        </p>
        <p className="tw-text-barqbooks-secondary-dark">Enter your email</p>
        <div className="tw-mt-8">
          <Input
            styles={{
              input: {
                border: `solid ${theme.secondary.border} 1px`,
              },
            }}
            {...register("email")}
            size="md"
            placeholder="email@name.com"
            leftSection={<Image src={mailImage} alt="mail image" />}
          />
          {errors.email && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.email.message}
            </p>
          )}
        </div>
        <div className="tw-mt-3 tw-relative">
          <Button
            styles={{
              root: {
                backgroundColor: theme.primary.default,
                fontSize: "14px",
                fontWeight: 500,
              },
            }}
            type="submit"
            size="md"
            fullWidth
          >
            Reset
          </Button>
        </div>
      </form>
    </section>
  );
};

export default ResetPasswordForm;
