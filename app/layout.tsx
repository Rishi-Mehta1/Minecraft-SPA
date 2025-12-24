import type { Metadata } from "next";
import { VT323 } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";

const vt323 = VT323({
  weight: "400",
  variable: "--font-vt323",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deep Dark | Minecraft RPG Event",
  description: "Descend into the Deep Dark. A high-end Minecraft RPG experience.",
};

import { QuestProvider } from "@/context/QuestContext";
import AdvancementToast from "@/components/ui/AdvancementToast";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${vt323.variable} antialiased font-vt323 bg-[#050505] text-[#ededed] overflow-x-hidden`}
      >
        <ThemeProvider>
          <QuestProvider>
            <AdvancementToast />
            {children}
          </QuestProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
