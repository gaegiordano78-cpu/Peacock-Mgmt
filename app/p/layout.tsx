import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Selection — Peacock Models",
  description: "Talent selection — Peacock Models MGMT",
  robots: { index: false, follow: false },
};

export default function PackLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
