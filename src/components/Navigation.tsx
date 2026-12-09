"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-4 font-bold">
      <Link
        href="/customers"
        className={
          pathname.startsWith("/customers")
            ? "underline"
            : ""
        }
      >
        Customers
      </Link>

      <Link
        href="/quotes"
        className={
          pathname.startsWith("/quotes")
            ? "underline"
            : ""
        }
      >
        Quotes
      </Link>

      <Link
        href="/invoices"
        className={
          pathname.startsWith("/invoices")
            ? "underline"
            : ""
        }
      >
        Invoices
      </Link>
    </nav>
  );
}