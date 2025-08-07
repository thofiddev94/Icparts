import { FC } from "react";
import Image from "next/image";
import { ProductCategory, PRODUCTS_CATEGORY } from "@/app/data/data";

export interface CategoryCardProps {
  className?: string;
  data?: ProductCategory;
}

const CategoryCard: FC<CategoryCardProps> = ({
  className = "",
  data = PRODUCTS_CATEGORY[0],
}) => {
  const { categoryname, image, link } = data;

  return (
    <div className={`relative flex flex-col bg-transparent ${className}`}>
      <div className="bg-indigo-50 h-[200px] w-[220px] justify-center items-center rounded-3xl shadow">
        <div className="flex flex-col h-full justify-center items-center gap-2 rounded-xl">
          <div className="h-20 w-40 bg-amber-300 rounded-2xl overflow-hidden relative">
            <Image
              src={image}
              alt={categoryname}
              fill
              className="object-cover"
            />
          </div>
          <div className="text-sm font-medium">{categoryname}</div>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
