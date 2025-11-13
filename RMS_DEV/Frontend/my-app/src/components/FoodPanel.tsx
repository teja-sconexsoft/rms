import React, { useEffect, useState } from "react";
import "../styles/foodPanel.css";

const foodItems = [
  "https://img.icons8.com/color/96/pizza.png",
  "https://img.icons8.com/color/96/hamburger.png",
  "https://img.icons8.com/color/96/sushi.png",
  "https://img.icons8.com/color/96/hot-dog.png",
  "https://img.icons8.com/color/96/french-fries.png",
  "https://img.icons8.com/color/96/taco.png",
  "https://img.icons8.com/color/96/noodles.png",
  "https://img.icons8.com/color/96/salad.png",
  "https://img.icons8.com/color/96/steak.png",
  "https://img.icons8.com/color/96/popcorn.png",
  "https://img.icons8.com/color/96/sandwich.png",
  "https://img.icons8.com/color/96/cupcake.png",
  "https://img.icons8.com/color/96/coffee.png",
  "https://img.icons8.com/color/96/tea.png"
];

const types: Array<"flow"  | "wheel" | "rain"> = [
  "flow",
  "wheel",
  "rain"
];

const FoodPanel: React.FC = () => {
  const [type, setType] = useState<"flow" | "wheel" | "rain">("flow");

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      index = (index + 1) % types.length; // cycle through types
      setType(types[index]);
    }, 10000); // every 10 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`food-panel ${type}`}>
      {foodItems.map((src, i) => (
        <img
          key={i}
          src={src}
          alt="food"
          className={`food-item item-${i}`}
          style={{
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
};

export default FoodPanel;
