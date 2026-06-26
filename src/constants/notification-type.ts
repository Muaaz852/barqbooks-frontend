export const NotificationType = {
  SUCCESS: "success",
  FAILURE: "failure",
};

export type NotificationPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right"
  | "top-center"
  | "bottom-center";
export const NotificationPosition = {
  TOP_LEFT: "top-left" as NotificationPosition,
  TOP_RIGHT: "top-right" as NotificationPosition,
  BOTTOM_LEFT: "bottom-left" as NotificationPosition,
  BOTTOM_RIGHT: "bottom-right" as NotificationPosition,
  TOP_CENTER: "top-center" as NotificationPosition,
  BOTTOM_CENTER: "bottom-center" as NotificationPosition,
};
