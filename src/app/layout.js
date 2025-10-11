"use client"
import { Geist, Geist_Mono, Funnel_Display } from "next/font/google";
import "./globals.css";
import "./responsive.css";
import store from "./redux/store";
import { Provider } from "react-redux";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const funnel = Funnel_Display({
  variable: "--font-funnel",
  subsets: ["latin"],
});

// export const metadata = {
//   title: "Shopping Spree",
//   description: "Compare Prices from leading stores",
// };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
			<head>

				<title>Shopping Spree</title>
			</head>

      <body
        className={`${geistSans.variable} ${geistMono.variable} ${funnel.variable} antialiased`}
        >
          <Provider store={store}>
            {children}
          </Provider>
      </body>
    </html>
  );
}
