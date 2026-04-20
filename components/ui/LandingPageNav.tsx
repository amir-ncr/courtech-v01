import Link from "next/link";
import Image from "next/image";
import React from "react";
import { Button } from "@components/ui/button";
const LandingPageNav = () => {
  const logoSrc = "/courtech-noBg.png";
  const navItems = [
    { name: "Home", href: "#" },
    { name: "Features", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Contact", href: "#" },
  ];
  return (
    <nav className="flex">
      <Link href="/">
        <Image src={logoSrc} alt="Courtech Logo" width={50} height={50} />
      </Link>
      <ul className="flex">
        {navItems.map((item) => (
          <li key={item.name}>
            <Link href={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
      <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded">
        <Button>Get Started</Button>
      </Link>
    </nav>
  );
};

export default LandingPageNav;
