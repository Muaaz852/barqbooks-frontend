"use client";

import theme from "@/constants/theme";
import { Button, Menu, Divider, Text } from "@mantine/core";
import { CiBellOn } from "react-icons/ci";
import notificationProfile from "../../../../../../public/images/notificationProfile.svg";
import Image from "next/image";

const notificationsItems = [
  {
    id: 1,
    name: "Stewie Griffin",
    message: "paid invoice #001",
    time: "3 minutes ago",
    avatar: notificationProfile,
    unread: true,
  },
  {
    id: 2,
    name: "Stewie Griffin",
    message: "paid invoice #002",
    time: "1 minutes ago",
    avatar: notificationProfile,
    unread: true,
  },
  {
    id: 3,
    name: "Stewie Griffin",
    message: "paid invoice #002",
    time: "Jan 13, 2025",
    avatar: notificationProfile,
    unread: false,
  },
  {
    id: 3,
    name: "Stewie Griffin",
    message: "paid invoice #002",
    time: "Jan 13, 2025",
    avatar: notificationProfile,
    unread: false,
  },
];

const NotificationsModal = () => {
  return (
    <Menu shadow="md" width={330} position="bottom-end">
      <Menu.Target>
        <div className="tw-bg-barqbooks-white tw-rounded-[8px] tw-p-3 tw-shadow-sm tw-relative tw-cursor-pointer">
          <CiBellOn className="tw-text-barqbooks-secondary-fullDark tw-text-[26px]" />
          <div className="tw-w-2 tw-h-2  tw-bg-barqbooks-primary-extraLight tw-rounded-full tw-absolute tw-top-4 tw-right-4"></div>
        </div>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label
          styles={{
            label: {
              color: theme.secondary.mateDark,
              fontSize: "16px",
            },
          }}
        >
          Notifications
        </Menu.Label>
        <Divider my="xs" />
        <div className="tw-flex tw-justify-end tw-text-[12px] tw-mt-4">
          <Button
            styles={{
              root: {
                backgroundColor: theme.success.extraLight,
                color: theme.secondary.mateDark,
              },
            }}
            variant="light"
            size="xs"
          >
            Mark all as read
          </Button>
        </div>

        <Text
          styles={{
            root: {
              color: theme.secondary.mateDark,
              margin: "0px 0px 8px 10px",
              fontWeight: 500,
            },
          }}
        >
          Unread
        </Text>

        {notificationsItems
          .filter((n) => n.unread)
          .map((notification) => (
            <Menu.Item
              key={notification.id}
              styles={{
                item: {
                  backgroundColor: theme.primary.alphaLight,
                  borderRadius: "0px",
                  borderBottom: `1px ${theme.secondary.border} solid`,
                },
              }}
            >
              <div className="tw-flex tw-items-center tw-gap-3">
                <span className="tw-w-2 tw-h-2 tw-bg-barqbooks-danger-dark tw-rounded-full" />
                <Image
                  src={notification.avatar}
                  width={40}
                  height={40}
                  alt="imge"
                />
                <div>
                  <p className="tw-font-medium tw-text-barqbooks-secondary-charcoalDark">
                    {notification.name} <span>{notification.message}</span>
                  </p>
                  <p className="tw-text-sm tw-text-barqbooks-secondary-fullLight">
                    {notification.time}
                  </p>
                </div>
              </div>
            </Menu.Item>
          ))}
        <Text
          styles={{
            root: {
              color: theme.secondary.mateDark,
              margin: "25px 0px 15px 10px",
              fontWeight: 500,
            },
          }}
        >
          Recent
        </Text>
        {notificationsItems
          .filter((n) => n.unread)
          .map((notification) => (
            <Menu.Item
              key={notification.id}
              styles={{
                item: {
                  borderRadius: "0px",
                  borderBottom: `1px ${theme.secondary.border} solid`,
                },
              }}
            >
              <div className="tw-flex tw-items-center tw-gap-3">
                <Image
                  src={notification.avatar}
                  width={40}
                  height={40}
                  alt="imge"
                />
                <div>
                  <p className="tw-font-medium tw-text-barqbooks-secondary-charcoalDark">
                    {notification.name} <span>{notification.message}</span>
                  </p>
                  <p className="tw-text-sm tw-text-barqbooks-secondary-fullLight">
                    {notification.time}
                  </p>
                </div>
              </div>
            </Menu.Item>
          ))}
      </Menu.Dropdown>
    </Menu>
  );
};

export default NotificationsModal;
