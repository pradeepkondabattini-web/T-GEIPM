import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "T-GEIP | Telangana Graduate Employability & Income Protection Platform",
  description:
    "Government of Telangana's official platform for graduate registration, employability assessment, job matching, income support, and workforce intelligence.",
  keywords: ["Telangana", "graduate employment", "T-GEIP", "income protection", "skill development", "job matching"],
  authors: [{ name: "Government of Telangana" }],
  openGraph: {
    title: "T-GEIP — Telangana Graduate Employability Platform",
    description: "Register, get assessed, find jobs, and receive income support.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Telangana Government fonts: Noto Sans + Noto Sans Telugu + Teko */}
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Noto+Sans+Telugu:wght@400;500;600;700&family=Teko:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body style={{ fontFamily: "'Noto Sans', 'Segoe UI', Arial, sans-serif", background: "#f8f9fa" }}>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#ffffff",
              border: "1px solid #dee2e6",
              color: "#1a1a2e",
              fontFamily: "'Noto Sans', sans-serif",
              boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
            },
          }}
        />
      </body>
    </html>
  );
}
