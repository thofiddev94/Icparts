"use client";
import { useEffect, useRef } from "react";
import Glide, { GlideOptions } from "@glidejs/glide/dist/glide.esm";
import "@glidejs/glide/dist/css/glide.core.min.css";
import "@glidejs/glide/dist/css/glide.theme.min.css";

const categories = [
  {
    name: "New Arrivals",
    href: "#",
    imageSrc: "https://tailwindui.com/img/ecommerce-images/home-page-01-category-01.jpg",
  },
  {
    name: "Productivity",
    href: "#",
    imageSrc: "https://tailwindui.com/img/ecommerce-images/home-page-01-category-02.jpg",
  },
  {
    name: "Workspace",
    href: "#",
    imageSrc: "https://tailwindui.com/img/ecommerce-images/home-page-01-category-04.jpg",
  },
  {
    name: "Accessories",
    href: "#",
    imageSrc: "https://tailwindui.com/img/ecommerce-images/home-page-01-category-05.jpg",
  },
  {
    name: "Sale",
    href: "#",
    imageSrc: "https://tailwindui.com/img/ecommerce-images/home-page-01-category-03.jpg",
  },
];

export default function CategoriedByShop() {
  const glideRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!glideRef.current) return;

    const glide = new Glide(glideRef.current, {
      type: "carousel",
      perView: 4,
      gap: 24,
      autoplay: 2500,
      hoverpause: true,
      dragThreshold: { touch: 80, mouse: 140 } as any,
      breakpoints: {
        1024: { perView: 3 },
        768: { perView: 2 },
        480: { perView: 1 },
      },
    });

    glide.mount();
    return () => glide.destroy();
  }, []);

  return (
    <div className="bg-white">
      <div className="py-16 sm:py-24 xl:mx-auto xl:max-w-7xl xl:px-8">
        <div className="px-4 sm:flex sm:items-center sm:justify-between sm:px-6 lg:px-8 xl:px-0">
          <h2 className="text-2xl font-bold tracking-tight text-gray-900">Shop by Category</h2>
          <a href="#" className="hidden text-sm font-semibold text-indigo-600 hover:text-indigo-500 sm:block">
            Browse all categories
            <span aria-hidden="true"> &rarr;</span>
          </a>
        </div>

        {/* Glide Slider */}
        <div className="mt-8 glide" ref={glideRef}>
          <div className="glide__track" data-glide-el="track">
            <ul className="glide__slides">
              {categories.map((category) => (
                <li
                  key={category.name}
                  className="glide__slide w-56 h-80 flex-shrink-0"
                >
                  <a
                    href={category.href}
                    className="relative flex h-80 w-56 flex-col overflow-hidden rounded-lg hover:opacity-75"
                  >
                    <img
                      src={category.imageSrc}
                      alt={category.name}
                      className="h-full w-full object-cover object-center"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-gray-800 opacity-50"
                    />
                    <span className="absolute inset-x-0 bottom-4 text-center text-xl font-bold text-white">
                      {category.name}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Arrows */}
          <div className="glide__arrows" data-glide-el="controls">
            <button className="glide__arrow glide__arrow--left" data-glide-dir="<">
              Prev
            </button>
            <button className="glide__arrow glide__arrow--right" data-glide-dir=">">
              Next
            </button>
          </div>
        </div>

        <div className="mt-6 px-4 sm:hidden">
          <a href="#" className="block text-sm font-semibold text-indigo-600 hover:text-indigo-500">
            Browse all categories
            <span aria-hidden="true"> &rarr;</span>
          </a>
        </div>
      </div>
    </div>
  );
}
