"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  { href: "/platform", label: "Platform" },
  { href: "/features", label: "Features" },
  { href: "/solutions", label: "Solutions" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-hive-100">
      <div className="container-x flex h-20 md:h-24 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-hive-900">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-hive-600">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/contact" className="btn-ghost text-sm">
            Contact
          </Link>
          <Link href="/contact?assessment=1" className="btn-primary text-sm">
            Get a marketing assessment
          </Link>
        </div>
        <button
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-md hover:bg-hive-50"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-hive-100 bg-white">
          <div className="container-x py-4 flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 text-hive-900"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-primary mt-2 w-full">
              Get a marketing assessment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
