'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const slug = pathname.split('/')[1] || '';

    const tabClass = (name: string) =>
        `tab circle-container ${slug === name ? 'selected' : ''}`;

    return (
        <nav className="header">
            <Link href="/about" className={`${tabClass('about')} logo-tab`} aria-label="About">
                <div className="logo-wrap">
                    <img src="/logo.svg" alt="" className="logo" />
                    <img src="/logo-question.svg" alt="" className="logo-q" />
                    <div className="circle" />
                </div>
            </Link>

            <Link href="/" className={`${tabClass('')} link`}>
                <span>Play</span>
                <div className="circle" />
            </Link>

            <Link href="/archive" className={`${tabClass('archive')} link`}>
                <span>Archive</span>
                <div className="circle" />
            </Link>
        </nav>
    );
}