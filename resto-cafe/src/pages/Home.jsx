import React from 'react'
import Header from '../components/Header'
import { useEffect, useState } from "react";
import Card from "../components/Card";

function Home() {
    
   const [data, setData] = useState([]);
   const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    fetch("https://zartek-task.vercel.app/api/resto-cafe")
      .then(res => res.json())
      .then(result => setData(result.data));
  }, []);

  const categories = data[0]?.table_menu_list || [];
  return (
    <div>
      <Header />
      <div className="flex overflow-x-auto border-b">
        {categories.map((cat, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(index)}
            className={`px-14 py-3 whitespace-nowrap text-sm
              ${activeTab === index
                ? "text-red-500 border-b-2 border-red-500 font-semibold"
                : "text-gray-600"}
            `}
          >
            {cat.menu_category}
          </button>
        ))}
      </div>
      <div>
        {categories[activeTab]?.category_dishes.map(dish => (
          <Card key={dish.dish_id} dish={dish} />
        ))}
      </div>
    </div>
  )
}

export default Home
