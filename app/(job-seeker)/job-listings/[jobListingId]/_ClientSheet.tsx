"use client";

import { Sheet } from "@/components/ui/sheet";
import { useRouter, useSearchParams } from "next/navigation";
import { ReactNode, useState } from "react";

export function ClientSheet({ children }: { children: ReactNode }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <Sheet
      open={true}
      // onOpenChange={(open) => {
      //   if (open) return;

      //   setIsOpen(false);
      //   router.push(`/?${searchParams.toString()}`);
      // }}
      onOpenChange={(open) => {
        if (!open) {
          router.push(`/?${searchParams.toString()}`);
        }
      }}
      modal
    >
      {children}
    </Sheet>
  );
}
