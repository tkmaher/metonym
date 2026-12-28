'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const slug = pathname.split('/')[1] || '';
    return (
        <div className="header">
          <div 
            className={`circle-container ${slug == 'about' && 'selected'}`}
          >
            <Link href="/about" className="logo">
              <img src ="/logo.svg"/>
            </Link>
            <Link href="/about" className="logo-q">
              <img src ="/logo-question.svg"/>
            </Link>
            <div className="circle"/>
          </div>
          <div className={`circle-container ${slug == '' && 'selected'}`}>
            <Link href="/">Play</Link>
            <div className="circle"/>
          </div>
          
          <div className={`circle-container ${slug == 'archive' && 'selected'}`}>
            <Link href="/archive">Archive</Link>
            <div className="circle"/>
          </div>
        </div>
    )
}