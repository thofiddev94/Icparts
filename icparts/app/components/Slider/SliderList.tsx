"use client";

import React, { FC, useEffect, useRef, useState } from "react";
import Heading from "@/app/components/Heading/Heading";
import Glide, { GlideOptions } from "@glidejs/glide/dist/glide.esm";

import { ProductCategory, PRODUCTS_CATEGORY } from "@/app/data/data";
import CategoryCard from "../Card/CategoryCard";

export interface SliderListProps {
  className?: string;
  itemClassName?: string;
  heading?: string;
  headingFontClassName?: string;
  headingClassName?: string;
  subHeading?: string;
  data?: ProductCategory[];
}

const SliderList: FC<SliderListProps> = ({
  className = "",
  itemClassName = "",
  headingFontClassName,
  headingClassName,
  heading,
  subHeading = "REY backpacks & bags",
  data = PRODUCTS_CATEGORY,
}) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [isShow, setIsShow] = useState(false);

  useEffect(() => {
    const OPTIONS: Partial<GlideOptions> = {
      perView: 3,
      gap: 32,
      bound: true,
      breakpoints: {
        1280: { perView: 3 },
        1024: { perView: 3, gap: 20 },
        768: { perView: 2, gap: 20 },
        640: { perView: 1.5, gap: 20 },
        500: { perView: 1.3, gap: 20 },
      },
    };

    if (!sliderRef.current) return;

    const slider = new Glide(sliderRef.current, OPTIONS);
    slider.mount();
    setIsShow(true);

    return () => {
      slider.destroy();
    };
  }, []);

  return (
    <div className={`nc-SectionSliderProductCard ${className}`}>
      <div ref={sliderRef} className={`glide ${isShow ? "" : "invisible"}`}>
        <Heading
          className={headingClassName}
          fontClass={headingFontClassName}
          rightDescText={subHeading}
          hasNextPrev
        >
          {heading || "New Arrivals"}
        </Heading>

        <div
          className="glide__track overflow-hidden mt-8 lg:mt-10"
          data-glide-el="track"
        >
          <ul className="glide__slides grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-x-8 gap-y-10">
            {data.map((item, index) => (
              <li key={index} className={`glide__slide ${itemClassName}`}>
                <CategoryCard data={item} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SliderList;
