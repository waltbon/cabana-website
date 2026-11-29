import "./globals.css";

import { ConsentScripts } from "@/components/consent/consent-scripts";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* GA4 and Apollo load only after the visitor accepts cookies */}
      <ConsentScripts gaId={process.env.NEXT_PUBLIC_GA_ID} />
      {children}
    </>
  );
}
