import { Inter, Unbounded } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";

const display = Unbounded({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display", display: "swap" });
const text = Inter({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export const metadata = {
  title: "Pavan Seshu Kumar · Full-stack & AI web developer",
  description:
    "Pavan Seshu Kumar builds AI-powered web platforms, chatbot interfaces and React Native apps with React, Next.js, Node.js and FastAPI. Seven years, six shipped products.",
  openGraph: {
    title: "Pavan Seshu Kumar · Full-stack & AI web developer",
    description: "Seven years of React, Next.js and Node.js. Six shipped products, with the numbers.",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#0a1220",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <head>
        <noscript>
          <style>{`[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        <Cursor />
        {children}
      </body>
    </html>
  );
}
