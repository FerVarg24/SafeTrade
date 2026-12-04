import type { Metadata, Viewport } from "next";
import { Commissioner, DM_Mono } from "next/font/google";
import { AppShell } from "@/components/ui";
import "./globals.css";

const mono = DM_Mono({ variable: "--font-dm-mono", weight: "500", subsets: ["latin"] });
const sans = Commissioner({ variable: "--font-commissioner", weight: ["400", "600"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SafeTrade CDMX",
  description: "Tu transacción merece un trato seguro",
};

export const viewport: Viewport = {
  themeColor: "#0a111f", // design-lint: ok (meta theme-color no acepta var(); es --bg)
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${mono.variable} ${sans.variable}`}>
      <body>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
