import styles from "./auth.module.scss";

export default function layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main
      className={`${styles.bgImage} tw-flex tw-justify-center tw-items-center tw-w-full tw-h-screen`}
    >
      {children}
    </main>
  );
}
