// app/components/CartPopover.tsx
"use client";

import { Popover } from "@headlessui/react";
import { ShoppingCart } from "lucide-react";

export default function CartPopover({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Popover className="relative">
      <Popover.Button as="div">{children}</Popover.Button>

      <Popover.Panel className="absolute right-0 mt-2 w-64 p-4 bg-white dark:bg-slate-800 rounded-lg shadow-lg z-10">
        <p className="text-sm text-slate-700 dark:text-slate-200">
          Your cart is empty.
        </p>
      </Popover.Panel>
    </Popover>
  );
}
