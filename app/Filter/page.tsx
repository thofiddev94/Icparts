import Categories from "../components/categories";
import Navg from "../customer/Navg";

/*
  This example requires some changes to your config:
  
  ```
  // tailwind.config.js
  module.exports = {
    // ...
    plugins: [
      // ...
      require('@tailwindcss/forms'),
    ],
  }
  ```
*/
const page = () => {
  return (
    <div>
    <Navg />
    </div>
  );
}

export default page;

