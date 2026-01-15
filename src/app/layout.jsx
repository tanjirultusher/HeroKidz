import { Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import localFont from 'next/font/local'
import NextAuthProvider from "@/provider/NextAuthProvider";
import { CartProvider } from "@/context/CartContext";

const poppins = Poppins({
  weight: ["100", "200", "400", "500", "600", "800"],
});

export const fontBangla = localFont({
  src: './../fonts/mayaboti-normal.ttf',
})

export const metadata = {
  metadataBase: new URL("https://hero-kidz-lovat.vercel.app/"),

  title: {
    default: "Hero Kidz | Smart Learning Through Play",
    template: "%s | Educational Toys",
  },

  description:
    "Safe and educational toys designed to improve children's math, logic and cognitive skills through fun and interactive play.",

  applicationName: "Hero Kidz",

  keywords: [
    "educational toys",
    "kids learning toys",
    "math learning board",
    "preschool toys",
    "kids education toys",
  ],

  authors: [{ name: "Your Brand Name" }],
  creator: "Your Brand Name",
  publisher: "Your Brand Name",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },

  icons: {
    icon: "https://i.ibb.co/MyL2f9hh",
    apple: "https://i.ibb.co/MyL2f9hh",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourdomain.com",
    siteName: "Educational Toys Store",
    title: "Educational Toys for Kids",
    description:
      "Buy smart, safe and fun educational toys for kids. Learning made enjoyable.",
    images: [
      {
        url: "https://i.ibb.co/39ksRJwt",
        width: 1200,
        height: 630,
        alt: "Educational Toys Home Page",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Educational Toys for Kids",
    description:
      "Interactive and safe learning toys to help kids grow smarter.",
    images: ["https://i.ibb.co/39ksRJwt"],
  },

  category: "education",
};


export default function RootLayout({ children }) {
  return (
    <NextAuthProvider>
      <CartProvider>
        <html lang="en">
          <body
            className={`${poppins.className} antialiased`}
          >
            <header className="py-2 md:w-11/12 mx-auto">
              <Navbar />
            </header>
            <main className="py-2 md:w-11/12 mx-auto min-h-[calc(100svh-500px)]">
              {children}
            </main>
            <footer>
              <Footer />
            </footer>
          </body>
        </html>
      </CartProvider>
    </NextAuthProvider>
  );
}
