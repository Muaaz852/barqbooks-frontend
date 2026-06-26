"use client";

import Image from "next/image";
import notFound from "../../../../public/images/not-found.svg";
import { FaArrowLeft } from "react-icons/fa";
import { Button } from "@mantine/core";
import theme from "@/constants/theme";
import Link from "next/link";

const NotFoundPage = () => {
  return (
    <div className="tw-flex tw-flex-col tw-justify-center tw-items-center tw-h-screen">
      <Image src={notFound} alt="image" />

      <Link
        href={"/dashboard"}
        className="tw-flex tw-items-center tw-cursor-pointer"
      >
        <div className="tw-bg-barqbooks-danger tw-p-2 tw-w-8 tw-h-8 tw-rounded-full tw-flex tw-justify-center tw-items-center">
          <FaArrowLeft className="tw-text-barqbooks-white" />
        </div>
        <Button
          styles={{
            root: {
              color: theme.primary.default,
              backgroundColor: "transparent",
              fontSize: "14px",
              fontWeight: 500,
              padding: "5px",
            },
          }}
          type="submit"
          size="md"
          fullWidth
        >
          Go Back Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
