import { Menu } from "@mantine/core";
import { TbFileExport } from "react-icons/tb";
import { BsThreeDotsVertical } from "react-icons/bs";

export function ChartMenu() {
  return (
    <Menu shadow="md" width={150}>
      <Menu.Target>
        <BsThreeDotsVertical className="tw-text-2xl tw-text-barqbooks-secondary-lightDark tw-cursor-pointer" />
      </Menu.Target>

      <Menu.Dropdown className="tw-font-semibold tw-barqbooks-secondary-lightDark">
        <Menu.Item
          leftSection={
            <TbFileExport className="tw-text-xl tw-barqbooks-secondary-lightDark" />
          }
        >
          Export
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
