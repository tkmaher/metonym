import Link from "next/link";
import "./globals.css";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <div>
          <Link href="/">Play</Link>
          <Link href="/archive">Archive</Link>
          <Link href="/about">About</Link>
        </div>
        {children}
      </body>
    </html>
  );
}
