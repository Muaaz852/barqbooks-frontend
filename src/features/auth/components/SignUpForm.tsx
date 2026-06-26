"use client";
import { Box, Button, Divider, Input } from "@mantine/core";
import at from "../../../../public/images/input-at.svg";
import email from "../../../../public/images/input-email.svg";
import lock from "../../../../public/images/input-lock.svg";
import googleIcon from "../../../../public/images/google.svg";
import chevronLeft from "../../../../public/images/chevron-left.svg";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";
import { schema } from "../schemas/signup-schema";
import FormField from "../schemas/signup-schema";
import Link from "next/link";
import { useRegisterUserQuery } from "@/hooks/queries/auth-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";
import { AiOutlineEye } from "react-icons/ai";
import { AiOutlineEyeInvisible } from "react-icons/ai";
import theme from "@/constants/theme";

const SignupForm = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormField>({
    resolver: zodResolver(schema),
  });

  const signupQuery = useRegisterUserQuery();
  const onSubmit: SubmitHandler<FormField> = async (data: FormField) => {
    try {
      const response = await signupQuery.mutateAsync(data);

      if (response.success) {
        reset();
        router.push("/user-info");
        notification({
          message: response.message,
          icon: NotificationType.SUCCESS,
        });
      } else {
        notification({
          message: response.message,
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
    <div className="tw-border tw-mx-3 tw-my-3 tw-flex tw-flex-col tw-gap-[12px] tw-bg-barqbooks-white tw-w-full tw-max-w-[420px] tw-p-[30px] tw-rounded-[8px]  ">
      <div className="tw-pb-8">
        <h1 className="tw-font-[600] tw-text-xl">Create a Free Account</h1>
        <span className="tw-text-[16px] tw-text-barqbooks-secondary-dark">
          Try BarqBooks free 14 days!
        </span>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="tw-flex tw-flex-col tw-gap-[12px]"
      >
        <Box>
          <Input
            size="md"
            styles={{
              input: {
                border: `solid ${theme.secondary.border} 1px`,
              },
            }}
            {...register("username")}
            radius="md"
            className="tw-w-full"
            placeholder="username"
            leftSection={
              <Image alt="username" src={at} width={20} height={20} />
            }
          />
          {errors.username && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.username.message}
            </p>
          )}
        </Box>
        <Box>
          <Input
            size="md"
            styles={{
              input: {
                border: `solid ${theme.secondary.border} 1px`,
              },
            }}
            {...register("email")}
            radius="md"
            placeholder="example@gmail.com"
            leftSection={
              <Image alt="username" src={email} width={20} height={20} />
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
            size="md"
            styles={{
              input: {
                border: `solid ${theme.secondary.border} 1px`,
              },
            }}
            {...register("password")}
            radius="md"
            type={showPassword ? "text" : "password"}
            placeholder="password"
            leftSection={
              <Image
                alt="username"
                src={lock}
                width={20}
                height={20}
                className="tw-cursor-pointer"
              />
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
          />
          {errors.password && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.password.message}
            </p>
          )}
        </Box>
        <Button
          size="md"
          type="submit"
          radius="md"
          styles={{
            root: {
              backgroundColor: theme.primary.default,
              fontSize: 14,
            },
          }}
          fullWidth
        >
          Create My Free Account
        </Button>
        <Button
          size="md"
          variant="default"
          radius="md"
          styles={{
            root: {
              color: theme.secondary.dark,
              fontSize: 14,
            },
          }}
          leftSection={
            <Image alt="chevron" src={googleIcon} width={20} height={20} />
          }
          justify="center"
          fullWidth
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
          label="Already have an account?"
          labelPosition="center"
        />
        <Button
          size="md"
          onClick={() => redirect("/")}
          radius="md"
          variant="default"
          styles={{
            root: {
              backgroundColor: theme.secondary.extraLight,
              color: theme.secondary.color,
              fontSize: 14,
            },
          }}
          leftSection={
            <Image
              alt="chevron"
              src={chevronLeft}
              width={20}
              height={20}
              className="tw-relative tw-right-[-5px]"
            />
          }
          justify="center"
          fullWidth
        >
          Back to Login
        </Button>
        <p
          className={`tw-py-[8px] tw-text-barqbooks-secondary-dark tw-text-[14px]`}
        >
          By selecting create my free account you confirm that you have read and
          agree to our{" "}
          <Link href="">
            <span className="tw-font-[600] tw-text-barqbooks-primary">
              Term of Use{" "}
            </span>
          </Link>
          &{" "}
          <Link href="">
            <span className="tw-font-[600] tw-text-barqbooks-primary">
              Privacy Policy.
            </span>
          </Link>
        </p>
      </form>
    </div>
  );
};

export default SignupForm;
