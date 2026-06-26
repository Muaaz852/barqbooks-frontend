"use client";

import { Button, Input } from "@mantine/core";
import Image from "next/image";
import React, { useState } from "react";
import lock from "../../../../public/images/input-lock.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUpdatePasswordQuery } from "@/hooks/queries/auth-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";
import theme from "@/constants/theme";
import UpdatePasswordFormData, {
  schema,
} from "@/features/auth/schemas/update-password-schema";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const UpdatePasswordForm = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState<boolean>(false);
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdatePasswordFormData>({
    resolver: zodResolver(schema),
  });

  const updatePasswordQuery = useUpdatePasswordQuery();

  const onSubmit: SubmitHandler<UpdatePasswordFormData> = async (
    data: UpdatePasswordFormData
  ) => {
    try {
      const response = await updatePasswordQuery.mutateAsync(data);
      if (response?.success) {
        reset();
        notification({
          message: "Update Password Succenssfull",
          icon: NotificationType.SUCCESS,
        });
      } else {
        notification({
          message: "Update Password Failed",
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
        <div className="tw-flex tw-flex-col tw-gap-3">
          <div className="tw-mt-8">
            <Input
              styles={{
                input: {
                  border: `solid ${theme.secondary.border} 1px`,
                  position: "relative",
                },
              }}
              {...register("password")}
              size="md"
              placeholder="password"
              leftSection={<Image src={lock} alt="lock image" />}
              rightSectionPointerEvents="all"
              rightSection={
                <button
                  type="button"
                  className={`tw-flex tw-items-center tw-text-[1.5rem] tw-text-barqbooks-secondary-border tw-bg-transparent tw-hover:bg-transparent`}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <AiOutlineEye /> : <AiOutlineEyeInvisible />}
                </button>
              }
              type={showPassword ? "text" : "password"}
            />

            {errors.password && (
              <p className="tw-text-barqbooks-danger tw-text-sm">
                {errors.password.message}
              </p>
            )}
          </div>
          <div>
            <Input
              styles={{
                input: {
                  border: `solid ${theme.secondary.border} 1px`,
                  position: "relative",
                },
              }}
              {...register("confirmPassword")}
              size="md"
              placeholder="confirmPassword"
              leftSection={<Image src={lock} alt="lock image" />}
              rightSectionPointerEvents="all"
              rightSection={
                <button
                  type="button"
                  className="tw-flex tw-items-center tw-text-[1.5rem] tw-text-barqbooks-secondary-border tw-bg-transparent tw-hover:bg-transparent"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  {showConfirmPassword ? (
                    <AiOutlineEye />
                  ) : (
                    <AiOutlineEyeInvisible />
                  )}
                </button>
              }
              type={showConfirmPassword ? "text" : "password"}
            />

            {errors.confirmPassword && (
              <p className="tw-text-barqbooks-danger tw-text-sm">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
          <div className=" tw-relative">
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
              Update Password
            </Button>
          </div>
        </div>
      </form>
    </section>
  );
};

export default UpdatePasswordForm;
