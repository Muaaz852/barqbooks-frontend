"use client";

import { Box, Button, Divider, Input } from "@mantine/core";
import Image from "next/image";
import React, { useState } from "react";
import mailImage from "../../../../public/images/input-email.svg";
import lock from "../../../../public/images/input-lock.svg";
import google from "../../../../public/images/google.svg";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import {
  LoginFormData,
  loginSchema,
} from "@/features/auth/schemas/login-schema";
import { useLoginQuery } from "@/hooks/queries/auth-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";
import theme from "@/constants/theme";
import { useRouter } from "next/navigation";
import Link from "next/link";

const LoginForm = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });
  const router = useRouter();
  const loginQuery = useLoginQuery();

  const onSubmit: SubmitHandler<LoginFormData> = async (
    data: LoginFormData
  ) => {
    try {
      const response = await loginQuery.mutateAsync(data);
      if (response?.success) {
        reset();
        notification({
          message: "Login Succenssfull",
          icon: NotificationType.SUCCESS,
        });
      } else {
        notification({
          message: "Login Failed",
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
    <section
      className={`tw-border tw-mx-3 tw-my-3 tw-flex tw-flex-col tw-gap-[12px] tw-bg-white tw-w-full tw-max-w-[420px] tw-px-[30px] tw-py-[50px] tw-rounded-[8px]`}
    >
      <div className="tw-pb-8">
        <h1 className="tw-font-semibold tw-text-[20px]">
          Sign in to BarqBooks
        </h1>
        <span className="tw-text-barqbooks-secondary-dark">
          Login by Your Secure Account
        </span>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="tw-flex tw-flex-col tw-gap-[12px]"
      >
        <Box>
          <Input
            styles={{
              input: {
                border: `1px ${theme.secondary.border} solid`,
              },
            }}
            {...register("email")}
            size="md"
            radius="md"
            placeholder="email@name.com"
            leftSection={
              <Image src={mailImage} alt="mail image" width={20} height={20} />
            }
          />
          {errors.email && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.email.message}
            </p>
          )}
        </Box>
        <Box>
          <Input
            styles={{
              input: {
                border: `1px ${theme.secondary.border} solid`,
                position: "relative",
              },
            }}
            {...register("password")}
            size="md"
            radius="md"
            placeholder="Password"
            leftSection={
              <Image src={lock} alt="lock image" width={20} height={20} />
            }
            rightSectionPointerEvents="all"
            rightSection={
              <button
                type="button"
                className="tw-flex tw-items-center tw-text-[1.5rem] tw-text-barqbooks-sky tw-bg-barqbooks-white"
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
        </Box>
        <Box>
          <span className="tw-text-barqbooks-secondary-dark tw-text-[14px] ">
            Forget password?
          </span>{" "}
          <Link
            href={"/reset-password"}
            className="tw-text-barqbooks-primary tw-font-semibold tw-text-[14px]"
          >
            Reset
          </Link>
        </Box>

        <Button
          type="submit"
          size="md"
          radius="md"
          fullWidth
          styles={{
            root: {
              backgroundColor: theme.primary.default,
              fontSize: "14px",
            },
          }}
        >
          Sign in
        </Button>
        <Button
          styles={{
            root: {
              border: `1px ${theme.secondary.border} solid`,
              color: theme.secondary.dark,
              fontSize: "14px",
            },
          }}
          size="md"
          radius="md"
          fullWidth
          leftSection={
            <Image src={google} alt="google image" width={20} height={20} />
          }
          variant="default"
        >
          Sign in with Google
        </Button>

        <Divider
          styles={{
            label: {
              fontSize: 14,
              color: theme.secondary.color,
            },
          }}
          my="xs"
          label="New on our platform?"
          labelPosition="center"
        />

        <Button
          onClick={() => router.push("/signup")}
          variant="default"
          styles={{
            root: {
              border: `1px ${theme.secondary.border} solid`,
              color: theme.secondary.color,
              fontSize: "14px",
              backgroundColor: theme.secondary.extraLight,
            },
          }}
          size="md"
          radius="md"
          fullWidth
        >
          Create your free account
        </Button>

        <p className="tw-text-barqbooks-secondary-dark tw-text-[14px] tw-mt-2 tw-text-center ">
          Enjoy our{" "}
          <Link href={"/"} className="tw-text-barqbooks-primary tw-font-[500]">
            14-days free trial.{" "}
          </Link>
          No credit card required
        </p>
      </form>
    </section>
  );
};

export default LoginForm;
