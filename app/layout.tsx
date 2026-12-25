import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohak Bhattacharya — Portfolio",
  description: "Computer Science student, builder and web developer."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
