"use-client";
import { Button } from "@mantine/core";
import { IconUpload, IconX } from "@tabler/icons-react";
import { Dropzone, DropzoneProps, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import { useFormContext } from "react-hook-form";
import imageIcon from "../../../../../public/images/imageIcon.svg";
import "@mantine/dropzone/styles.css";
import theme from "@/constants/theme";
import Image from "next/image";

export function ImageUploader(props: Partial<DropzoneProps>) {
  const { setValue } = useFormContext();
  return (
    <div className="lg:tw-w-[25%] tw-bg-barqbooks-white tw-p-[24px] tw-rounded-[12px] tw-h-[315px]">
      <h2 className="tw-text-[18px] tw-font-[600] tw-mb-4">Image</h2>
      <span className="tw-text-barqbooks-secondary-dark tw-text-sm tw-font-medium tw-block tw-mb-2">
        Photo
      </span>
      <Dropzone
        styles={{
          root: {
            border: `1px solid ${theme.secondary.border}`,
            backgroundColor: "#F0F1F3",
            borderRadius: 12,
          },
        }}
        onDrop={(files) => {
          setValue("image", files[0]);

          console.log("accepted files", files);
        }}
        onReject={(files) => console.log("rejected files", files)}
        maxSize={5 * 1024 ** 2}
        accept={IMAGE_MIME_TYPE}
        {...props}
      >
        <div className="tw-flex tw-flex-col tw-items-center tw-gap-[16px]">
          <Dropzone.Accept>
            <IconUpload
              size={52}
              color="var(--mantine-color-blue-6)"
              stroke={1.5}
            />
          </Dropzone.Accept>
          <Dropzone.Reject>
            <IconX size={52} color="var(--mantine-color-red-6)" stroke={1.5} />
          </Dropzone.Reject>
          <Dropzone.Idle>
            <Image src={imageIcon} alt="image-icon" />
          </Dropzone.Idle>

          <div className="tw-flex tw-flex-col tw-items-center tw-gap-[16px]">
            <p className="tw-text-barqbooks-secondary-dark tw-text-center tw-text-sm tw-font-normal">
              Drag and drop image here, or click add image
            </p>
            <Button
              styles={{
                root: {
                  color: theme.secondary.dark,
                  backgroundColor: theme.secondary.extraLight,
                  borderRadius: 8,
                  fontSize: 14,
                  fontWeight: 500,
                },
              }}
              size="md"
              className="tw-text-barqbooks-primary"
            >
              Add Image
            </Button>
          </div>
        </div>
      </Dropzone>
    </div>
  );
}
