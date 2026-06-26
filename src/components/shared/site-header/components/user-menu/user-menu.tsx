"use client";
import React from "react";
import profile from "../../../../../../public/images/profileImg.svg";
import { CiSettings } from "react-icons/ci";
import { IoIosLogOut } from "react-icons/io";
import { Avatar, Menu } from "@mantine/core";

const menuItems = [
  {
    label: "Account Settings",
    icon: <CiSettings size={14} />,
  },
  {
    label: "Logout",
    icon: <IoIosLogOut size={14} />,
  },
];

const UserMenu = () => {
  return (
    <div className="tw-flex tw-items-center tw-gap-2">
      <Menu shadow="md" width={200} position="bottom-end">
        <Menu.Target>
          <div className="tw-flex tw-items-center tw-gap-2 tw-cursor-pointer">
            <p className="tw-text-barqbooks-secondary-fullDark tw-font-medium">
              Kruluz Utsman
            </p>
            <Avatar src={profile.src} alt="Profile" radius="sm" size="md" />
          </div>
        </Menu.Target>

        <Menu.Dropdown>
          <Menu.Label>Settings</Menu.Label>
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="tw-flex tw-justify-center tw-items-center"
            >
              <Menu.Item leftSection={item.icon}>{item.label}</Menu.Item>
            </div>
          ))}
        </Menu.Dropdown>
      </Menu>
    </div>
  );
};

export default UserMenu;
