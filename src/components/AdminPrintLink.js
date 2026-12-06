"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { ADMIN_STORAGE_KEY } from "@/lib/adminAccess";

/**
 * Линк „Разпечатай / PDF“ — видим само след админска парола (sessionStorage).
 */
export default function AdminPrintLink({ href }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && sessionStorage.getItem(ADMIN_STORAGE_KEY) === "1") {
        setVisible(true);
      }
    } catch {
      // ignore
    }
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        maxWidth: 920,
        width: "100%",
        margin: "12px auto 0",
        padding: "0 16px",
        display: "flex",
        justifyContent: "flex-end",
      }}
    >
      <Link
        href={href}
        style={{
          display: "inline-block",
          textDecoration: "none",
          background: "#0ea5c6",
          color: "white",
          padding: "10px 14px",
          borderRadius: 12,
          fontWeight: 800,
          fontSize: 14,
        }}
      >
        Разпечатай / PDF
      </Link>
    </div>
  );
}
