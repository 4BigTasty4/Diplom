import { Geist, Geist_Mono } from "next/font/google";
import GlobalStyles from "../components/GlobalStyles";
import { CartProvider } from "../components/CartContext";
import { AuthProvider } from "../components/AuthContext";
import SessionProviderWrapper from "../components/SessionProvider";
import ChatWidget from "../components/ChatWidget";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Store",
  description: "Modern ecommerce store with featured products and new arrivals",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <GlobalStyles />
        <SessionProviderWrapper>
          <AuthProvider>
            <CartProvider>
              {children}
              <ChatWidget />
            </CartProvider>
          </AuthProvider>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}