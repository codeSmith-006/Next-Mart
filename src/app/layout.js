import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import { Providers } from "./provider/provider";
import ReactQueryProvider from "./components/ReactQueryProvider";
import { Toaster } from "react-hot-toast";
// import ReactQueryProvider from "./components/ReactQueryProvider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "NextMart",
  description: "The best place to buy and sell products online",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ReactQueryProvider>
          <Providers>
            <Navbar />

            {children}
            <Toaster
              position="top-right"
              reverseOrder={false}
              toastOptions={{
                duration: 3000,
                style: {
                  fontSize: "14px",
                },
              }}
            />
            <Footer />
          </Providers>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
