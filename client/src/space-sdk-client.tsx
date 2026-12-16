// Pengganti runtime Muse (@hatch/space-sdk/client) untuk website.
// Di Muse, OneScreen/SafeAreaTopScrim disediakan SDK; di website komponen
// yang sama dirender sebagai layout layar-penuh biasa. File UI Space tidak
// diubah: impornya diarahkan ke file ini lewat alias Vite/tsconfig.
import type { CSSProperties, ReactNode } from "react";

export function setFailureNoticeText(
  _fn: (error: unknown, message: string) => string,
): void {
  // Di website tidak ada banner kegagalan bawaan Muse; error ditangani UI.
}

export function SafeAreaTopScrim({
  backgroundColor,
}: {
  backgroundColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      style={{
        height: "env(safe-area-inset-top, 0px)",
        backgroundColor,
      }}
    />
  );
}

function Fill({
  children,
  scroll = true,
  id,
  className,
}: {
  children: ReactNode;
  scroll?: boolean;
  id?: string;
  className?: string;
}) {
  const style: CSSProperties = scroll
    ? { flex: "1 1 auto", minHeight: 0, overflowY: "auto", WebkitOverflowScrolling: "touch" }
    : { flex: "1 1 auto", minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column" };
  return (
    <div id={id} className={className} style={style}>
      {children}
    </div>
  );
}

export function OneScreen({
  children,
  className,
}: {
  children: ReactNode;
  maxWidth?: string;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100dvh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}
OneScreen.Fill = Fill;
