"use client";
import React from "react";
import UserMenu from "./components/user-menu/user-menu";
import dateTimeFormatter from "@/utils/dateTimeHelper";
import NotificationsModal from "./components/notifications-modal/notifications-modal";
import { IoIosMenu } from "react-icons/io";
import { useToggle } from "@/hooks/useToggle";

const Header = () => {
  const currentTime = dateTimeFormatter.getFormattedDateTime();
  const { openSidebar } = useToggle();

  return (
    <div className="tw-flex tw-justify-between tw-m-6">
      <div className="md:tw-block tw-flex tw-items-center">
        <IoIosMenu
          onClick={openSidebar}
          className="tw-block md:tw-hidden tw-text-[30px] tw-cursor-pointer"
        />

        <h1 className="tw-text-barqbooks-secondary-fullDark tw-text-[18px] tw-font-semibold tw-hidden md:tw-block">
          Hello Kruluz Utsman
        </h1>
        <p className="tw-text-barqbooks-secondary-color tw-font-medium tw-text-[14px] tw-hidden md:tw-block">
          {currentTime}
        </p>
      </div>
      <div className="tw-flex tw-items-center tw-gap-5">
        <NotificationsModal />

        <UserMenu />
      </div>
    </div>
  );
};

export default Header;
