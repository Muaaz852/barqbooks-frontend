"use client";
import { Menu } from "@mantine/core";
import { BsThreeDotsVertical } from "react-icons/bs";
import theme from "@/constants/theme";
import { DeleteModal } from "../../delete-modal/delete-modal";

type TableMenuProps = {
  deleteItem?: { show: boolean; handleDelete: () => void };
  edit?: { show: boolean; handleEdit: () => void };
  view?: { show: boolean; handleView: () => void };
};

export function TableMenu({
  deleteItem = { show: true, handleDelete: () => {} },
  edit = { show: false, handleEdit: () => {} },
  view = { show: false, handleView: () => {} },
}: TableMenuProps) {
  return (
    <Menu shadow="md" width={120} radius={12}>
      <Menu.Target>
        <BsThreeDotsVertical className="tw-text-2xl tw-text-barqbooks-secondary-lightDark tw-cursor-pointer" />
      </Menu.Target>

      <Menu.Dropdown className="tw-font-semibold tw-barqbooks-secondary-lightDark">
        {edit.show && (
          <Menu.Item
            onClick={edit.handleEdit}
            styles={{
              item: {
                fontSize: 14,
                fontWeight: 500,
                color: theme.secondary.color,
                paddingLeft: "15px",
              },
            }}
          >
            Edit
          </Menu.Item>
        )}

        {deleteItem.show && (
          <Menu.Item
            styles={{
              item: {
                fontSize: 14,
                fontWeight: 500,
                color: theme.danger.default,
                paddingLeft: "15px",
              },
            }}
          >
            <DeleteModal onConfirm={deleteItem.handleDelete} />
          </Menu.Item>
        )}

        {view.show && (
          <Menu.Item
            onClick={view.handleView}
            styles={{
              item: {
                fontSize: 14,
                fontWeight: 500,
                color: theme.secondary.color,
                paddingLeft: "15px",
              },
            }}
          >
            View
          </Menu.Item>
        )}
      </Menu.Dropdown>
    </Menu>
  );
}
