export const metadata = {
  title: "AIP Studios DFW — Portfolio",
  description: "DFW’s Creative Engine for Audio • Video • Podcast • Photo. Always In Profit®",
};

import "./../styles/globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
