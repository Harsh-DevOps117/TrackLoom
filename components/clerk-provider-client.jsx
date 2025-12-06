"use client";

import { ClerkProvider } from "@clerk/nextjs";

export default function ClerkClientProvider({ children, appearance }) {
  return <ClerkProvider appearance={appearance}>{children}</ClerkProvider>;
}
