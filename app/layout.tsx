import Link from "next/link";
import "./globals.css";
import localFont from 'next/font/local'
import Header from "@/components/header";

const andersonGrotesk = localFont({
  src: [
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskBold.otf', weight: '701', style: 'bold' },
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskBoldOblique.otf', weight: '700', style: 'bold-italic' },
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskLight.otf', weight: '200', style: 'light' },
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskLightOblique.otf', weight: '200', style: 'light-italic' },
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskRegular.otf', weight: '400', style: 'normal' },
    { path: '../public/fonts/anderson_grotesk/AndersonGroteskOblique.otf', weight: '400', style: 'italic' },

  ],
});

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {

  return (
    <html lang="en">
      <body className={andersonGrotesk.className}>
        <Header/>
        {children}
      </body>
    </html>
  );
}
