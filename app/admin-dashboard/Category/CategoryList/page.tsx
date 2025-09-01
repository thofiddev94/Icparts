import SectionSliderProductCard from "@/app/components/SectionSliderProductCard";
import Slider from "@/app/components/slider";
import SliderList from "@/app/components/Slider/SliderList";
import FilterTable from "@/app/components/Table/FilterTable";

const page = () => {
    return (
        <div className="h-24">
            <SliderList/>
            <FilterTable/>
        </div>
    );
}

export default page;