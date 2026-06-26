"use client";
import classes from "./Sidebar.module.scss";
import barqbookLogo from "../../../../public/images/barqbook-logo.svg";
import logout from "../../../../public/images/logout.svg";
import crossIcon from "../../../../public/images/Cross.svg";
import { Button, ScrollArea } from "@mantine/core";
import { LinksGroup } from "../sidebar/components/SidebarLinksGroup/SidebarLinksGroup";
import Image from "next/image";
import theme from "@/constants/theme";
import { linkdata } from "@/constants/sidebar-link";
import { useToggle } from "@/hooks/useToggle";

export function Sidebar() {
  const links = linkdata.map((item) => (
    <LinksGroup {...item} key={item.label} />
  ));

  const { toggle, closeSidebar } = useToggle();

  return (
    <>
      {toggle && (
        <div
          onClick={closeSidebar}
          className="tw-fixed tw-inset-0 tw-bg-black/50 tw-backdrop-blur-sm tw-z-40 md:tw-hidden"
        ></div>
      )}
      <nav
        className={`${
          classes.navbar
        } tw-bg-barqbooks-white tw-inset-0 tw-z-50 tw-h-screen ${
          toggle ? "tw-flex" : "tw-hidden"
        } md:tw-flex`}
      >
        <div
          className={`${classes.header} tw-flex tw-justify-between md:tw-justify-center`}
        >
          <Image src={barqbookLogo} alt="logo" />
          <Image
            onClick={closeSidebar}
            src={crossIcon}
            alt="logo"
            className={`tw-cursor-pointer md:tw-invisible tw-ml-3`}
            width={24}
            height={24}
          />
        </div>

        <span className="tw-text-barqbooks-primary-color text-[16px] tw-font-semibold">
          Menu
        </span>

        <ScrollArea className={classes.links}>
          <div className={classes.linksInner}>{links}</div>
        </ScrollArea>

        <div>
          <Button
            radius={"md"}
            fullWidth
            className={classes.logout}
            variant="filled"
            leftSection={
              <Image
                src={logout}
                alt="logout"
                width={20}
                height={20}
                className="tw-relative tw-left-1"
              />
            }
            styles={{
              root: {
                color: theme.secondary.extraDark,
                fontSize: "16px",
                fontWeight: 600,
              },
            }}
          >
            Log out
          </Button>
        </div>
      </nav>
    </>
  );
}
