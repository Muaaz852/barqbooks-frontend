"use client";
import { Box, Button, Input, Select } from "@mantine/core";
import chevronLeft from "../../../../public/images/chevron-left.svg";
import phoneIcon from "../../../../public/images/phone.svg";
import locationIcon from "../../../../public/images/location.svg";
import dropdownIcon from "../../../../public/images/dropdown.svg";
import Image from "next/image";
import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import { redirect, useRouter } from "next/navigation";
import { schema } from "../schemas/userInfo-schema";
import FormField from "../schemas/userInfo-schema";
import { useUserInfoQuery } from "@/hooks/queries/auth-queries";
import { notification } from "@/components/notification/notification";
import { NotificationType } from "@/constants/notification-type";
import theme from "@/constants/theme";

const UserInfoForm = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormField>({
    resolver: zodResolver(schema),
  });

  const signupQuery = useUserInfoQuery();

  const onSubmit: SubmitHandler<FormField> = async (data: FormField) => {
    try {
      const response = await signupQuery.mutateAsync(data);
      if (response.success) {
        notification({
          message: response.message,
          icon: NotificationType.SUCCESS,
        });
        router.push("/");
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
    <div className="tw-border tw-mx-3 tw-my-3 tw-w-full tw-max-w-[420px] tw-p-[30px] tw-rounded-[8px] tw-bg-barqbooks-white">
      <div className="tw-pb-8">
        <h1 className="tw-font-[600] tw-text-xl">
          Let’s get down to business.
        </h1>
        <span className="tw-text-[16px] tw-text-barqbooks-secondary-dark">
          You are almost there! just few more questions
        </span>
      </div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="tw-flex tw-flex-col  tw-gap-[12px]"
      >
        <Box>
          <Input
            size="md"
            styles={{
              input: {
                border: `solid ${theme.secondary.border} 1px`,
              },
            }}
            {...register("phone", { valueAsNumber: true })}
            radius="md"
            className="tw-w-full"
            placeholder="05311234567"
            leftSection={
              <Image alt="phone-icon" src={phoneIcon} width={20} height={20} />
            }
          />
          {errors.phone && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.phone.message}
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
            {...register("location")}
            radius="md"
            placeholder="Location"
            leftSection={
              <Image
                alt="location-icon"
                src={locationIcon}
                width={20}
                height={20}
              />
            }
          />
          {errors.location && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.location.message}
            </p>
          )}
        </Box>
        <Box>
          <Select
            size="md"
            onChange={(e: string | null) => setValue("business_type", e!)}
            radius="md"
            placeholder="Business Type"
            data={["Flavor Haven", "Gourmet Bites", "The Fresh Spoon"]}
            styles={{
              input: {
                border: `1px ${theme.secondary.border} solid`,
                backgroundColor: theme.white.default,
                fontSize: 14,
              },
            }}
            rightSection={
              <Image
                src={dropdownIcon}
                alt="dropdown-icon"
                height={27}
                width={27}
              />
            }
          />
          {errors.business_type && (
            <p className="tw-text-barqbooks-danger tw-text-sm">
              {errors.business_type.message}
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
          Start Using BarqBooks
        </Button>

        <Button
          size="md"
          onClick={() => redirect("/signup")}
          radius="md"
          variant="default"
          styles={{
            root: {
              backgroundColor: theme.secondary.extraLight,
              color: theme.secondary.color,
              fontSize: 14,
              marginTop: 6,
            },
          }}
          leftSection={
            <Image alt="chevron" src={chevronLeft} width={20} height={20} />
          }
          justify="center"
          fullWidth
        >
          Previous
        </Button>
      </form>
    </div>
  );
};

export default UserInfoForm;
