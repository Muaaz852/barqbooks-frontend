import theme from "@/constants/theme";
import { Text } from "@mantine/core";
import { modals } from "@mantine/modals";

type DeleteModalProps = {
  title?: string;
  description?: string;
  labels?: {
    confirm: string;
    cancel: string;
  };
  onConfirm: () => void;
  onCancel?: () => void;
  buttonLabel?: string;
};

export function DeleteModal({
  title = "Are you sure?",
  description = "This action cannot be undo.",
  labels = { confirm: "Yes, delete", cancel: "Cancel" },
  onConfirm,
  onCancel = () => console.log("Cancelled"),
  buttonLabel = "Delete",
}: DeleteModalProps) {
  const openDeleteModal = () =>
    modals.openConfirmModal({
      radius: "md",
      title,
      centered: true,
      children: <Text size="sm">{description}</Text>,
      labels: { confirm: labels.confirm, cancel: labels.cancel },
      confirmProps: { color: theme.danger.default },
      onCancel,
      onConfirm,
    });

  return <span onClick={openDeleteModal}>{buttonLabel}</span>;
}
