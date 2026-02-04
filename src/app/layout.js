import "./globals.css";
import Header from "@/components/layout/Header";
import { Manrope } from "next/font/google";
import { AdminProvider } from "./Providers/AdminContext";
import Footer from "@/components/layout/Footer";
import LenisProvider from "./Providers/LenisProvider";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata = {
  title: "Landing Page",
  description: "Next Level Landing Page",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={manrope.variable}>
        <AdminProvider>
          <LenisProvider>
            <Header />
            {children}
            <Footer />
          </LenisProvider>
        </AdminProvider>
      </body>
    </html>
  );
}
