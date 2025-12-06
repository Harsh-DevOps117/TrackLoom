import ClerkClientProvider from "@/components/clerk-provider-client";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { shadesOfPurple } from "@clerk/themes";
import { Inter } from "next/font/google";
import "react-day-picker/dist/style.css";
import { Toaster } from "sonner";
import "./globals.css";

import AuthLayout from "./(auth)/layout";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Jira Clone",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} animated-dotted-background`}>
        <ClerkClientProvider
          appearance={{
            baseTheme: shadesOfPurple,
            variables: {
              colorPrimary: "#3b82f6",
              colorBackground: "#1a202c",
              colorInputBackground: "#2D3748",
              colorInputText: "#F3F4F6",
            },
            elements: {
              formButtonPrimary: "bg-purple-600 hover:bg-purple-700 text-white",
              card: "bg-gray-800",
              headerTitle: "text-blue-400",
              headerSubtitle: "text-gray-400",
            },
          }}
        >
          <AuthLayout></AuthLayout>
          <ThemeProvider attribute="class" defaultTheme="dark">
            <Header />
            <main className="min-h-screen">{children}</main>
            <Toaster richColors />

            <footer className="bg-gray-900 py-12">
              <div className="container mx-auto px-4 text-center text-gray-200">
                <p>Made with 💗 by RoadsideCoder</p>
              </div>
            </footer>
          </ThemeProvider>
        </ClerkClientProvider>
      </body>
    </html>
  );
}
