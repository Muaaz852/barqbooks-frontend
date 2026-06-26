"use client";
import { useState } from "react";
import { IconChevronRight } from "@tabler/icons-react";
import { Badge, Box, Collapse, Group, UnstyledButton } from "@mantine/core";
import classes from "./SidebarLinksGroup.module.scss";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import theme from "@/constants/theme";
import { usePathname } from "next/navigation";

interface LinksType {
  label: string;
  link: string;
}

interface LinksGroupProps {
  icon: StaticImageData | string;
  label: string;
  initiallyOpened?: boolean;
  links?: LinksType[];
  link?: string;
}
export function LinksGroup({
  icon,
  label,
  initiallyOpened,
  links,
  link = "",
}: LinksGroupProps) {
  const hasLinks = Array.isArray(links);
  const [opened, setOpened] = useState(initiallyOpened || false);
  const pathname = usePathname();

  const items = (hasLinks ? links : []).map((link: LinksType) => {
    return (
      <Box
        style={{
          padding: 0,
        }}
        className={`${classes.link} ${
          pathname === link.link
            ? "tw-bg-barqbooks-primary-light tw-rounded-[4px] "
            : ""
        } `}
        key={link.label}
      >
        <Link
          href={link.link}
          className={` hover:tw-bg-barqbooks-primary-light tw-rounded-[4px] tw-block tw-h-full tw-w-full tw-py-[8px] tw-pl-[10px]${
            pathname === link.link
              ? "tw-bg-barqbooks-primary-light tw-rounded-[4px] tw-mx-4 "
              : ""
          }`}
        >
          {link.label}
        </Link>
      </Box>
    );
  });

  return (
    <>
      <UnstyledButton
        styles={{
          root: {
            padding: 0,
          },
        }}
        onClick={() => setOpened((open) => !open)}
        className={`${classes.control}`}
      >
        <Link href={link}>
          <Group
            justify="space-between"
            gap={0}
            className={` hover:tw-bg-barqbooks-primary-light tw-rounded-[4px] tw-p-2 tw-m-1 ${
              pathname === link
                ? "tw-bg-barqbooks-primary-light tw-rounded-[4px] tw-p-2  "
                : ""
            }`}
          >
            <Box style={{ display: "flex", alignItems: "center" }}>
              <Box>
                <Image src={icon} alt={label} width={20} height={20} />
              </Box>
              <Box
                ml="md"
                className="tw-text-[16px] tw-font-semibold tw-text-barqbooks-secondary-extraDark"
              >
                {label}
              </Box>
            </Box>
            {hasLinks && (
              <IconChevronRight
                className={classes.chevron}
                stroke={1.5}
                size={16}
                style={{ transform: opened ? "rotate(-90deg)" : "none" }}
              />
            )}
            {label === "Reports" && (
              <Badge
                styles={{
                  root: {
                    backgroundColor: theme.primary.default,
                  },
                }}
                size="md"
                radius="sm"
              >
                32
              </Badge>
            )}
          </Group>
        </Link>
      </UnstyledButton>
      {hasLinks ? <Collapse in={opened}>{items}</Collapse> : null}
    </>
  );
}
