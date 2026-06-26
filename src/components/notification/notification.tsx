import { notifications } from "@mantine/notifications";
import classes from "./notification.module.scss";
import success from "../../../public/images/success.svg";
import failed from "../../../public/images/failed.svg";
import Image from "next/image";
import {
  NotificationPosition,
  NotificationType,
} from "@/constants/notification-type";

type NotificationType = {
  message?: string;
  icon?: string;
  position?: NotificationPosition;
};

export const notification = ({
  message,
  icon,
  position = NotificationPosition.TOP_CENTER,
}: NotificationType) => {
  return notifications.show({
    message: message,
    classNames: classes,
    position: position,
    icon: (
      <Image
        src={icon === NotificationType.SUCCESS ? success : failed}
        alt={"icon"}
        width={24}
        height={24}
      />
    ),
  });
};
