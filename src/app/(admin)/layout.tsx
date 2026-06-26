import Header from "@/components/shared/site-header/site-header";
import classes from "./admin.module.scss";
import { Sidebar } from "@/components/shared/sidebar/Sidebar";

export const dynamic = "force-dynamic";

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className={`tw-w-[100%] tw-flex tw-h-screen tw-overflow-hidden`}>
      <Sidebar />

      <div
        className={`${classes.bgDashboard} tw-flex tw-flex-col tw-w-full tw-h-screen tw-overflow-auto md:tw-w-[calc(100%-300px)]`}
      >
        <Header />
        <div className={` tw-h-screen tw-w-full tw-overflow-auto md:tw-p-6`}>
          {children}
        </div>
      </div>
    </main>
  );
}
