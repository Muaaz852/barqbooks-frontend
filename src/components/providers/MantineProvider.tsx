"use client";

import "@mantine/core/styles.css";
import "mantine-react-table/styles.css";
import "@mantine/dates/styles.css";
import { MantineProvider as Provider, createTheme } from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";

interface Props {
  children: React.ReactNode;
}

const theme = createTheme({
  fontFamily: "var(--font-manrope), sans-serif",
});

function MantineProvider({ children }: Props) {
  return (
    <Provider
      theme={theme}
      withGlobalClasses={true}
      defaultColorScheme={"light"}
    >
      <Notifications />
      <ModalsProvider>{children}</ModalsProvider>
    </Provider>
  );
}

export default MantineProvider;
