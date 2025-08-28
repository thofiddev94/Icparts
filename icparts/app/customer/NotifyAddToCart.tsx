// app/components/NotifyAddToCart.tsx
"use client";

import React, { FC } from "react";
import Image from "next/image";

export interface Product {
  name: string;
  image?: string;
  price?: number;
  quantity?: number;
  size?: string;
  variant?: string;
}

interface NotifyAddToCartProps {
  show: boolean;
  product: Product;
}

const NotifyAddToCart: FC<NotifyAddToCartProps> = ({ show, product }) => {
  if (!show) return null;

  return (
    <div className="p-4 w-64 bg-white dark:bg-slate-900 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
      <div className="flex items-center space-x-3">
        {product.image && (
          <div className="w-12 h-12 relative flex-shrink-0">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover rounded"
            />
          </div>
        )}
        <div className="flex-1">
          <p className="font-medium text-sm">{product.name}</p>
          {product.size && <p className="text-xs text-slate-500">Size: {product.size}</p>}
          {product.variant && <p className="text-xs text-slate-500">Color: {product.variant}</p>}
          <p className="text-sm text-slate-700 dark:text-slate-300">
            Qty: {product.quantity || 1} • ${product.price || "0.00"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NotifyAddToCart;
