import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { CosmicAnalyticsProvider } from "cosmic-analytics";

const primaryFont = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"]
});

// Change the title and description to your own.
export const metadata: Metadata = {
  title: "LearnSphere - AI-Powered CS Learning",
  description: "Gamified Computer Science learning platform powered by AI"
};

import { ThemeProvider } from "@/app/components/ThemeProvider";

export default function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html data-editor-id="app/layout.tsx:27:5" lang="en" className={primaryFont.className}>
      <body data-editor-id="app/layout.tsx:31:7" className="antialiased">
        <ThemeProvider>
          <main data-editor-id="app/layout.tsx:32:9" className="h-screen">
            <CosmicAnalyticsProvider>
              {children}
            </CosmicAnalyticsProvider>
          </main>
        </ThemeProvider>
        {process.env.VISUAL_EDITOR_ACTIVE === 'true' &&
        <script data-editor-id="app/layout.tsx:50:9" src="/editor.js" async />
        }
      </body>
    </html>);

}