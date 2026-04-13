"use client";
import FoodCards from "@/components/FoodCards";

import { useEffect, useState } from "react";


const FoodsPage = () => {
  const [data, setData] = useState(null);

  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((allData) => {
        const filteredFoods =
        category === "All"
            ? allData
                  : allData.filter((food) => food.category === category);
          setData (filteredFoods)
      });
  }, [category]);
 



  return (
    <div className="p-10">
      <h2 className="text-center font-bold text-4xl text-green-500 mb-8 uppercase">
        {category} Menu
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {data ?.map((food) => (
          <FoodCards key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
};

export default FoodsPage;
