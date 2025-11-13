// FoodLoader.tsx
import React from "react";
import "../styles/loader.css";

type FoodLoaderProps = {
  loading: boolean;
  text?: string;
};

const foodItems = [
  "https://img.icons8.com/color/96/pizza.png",
  "https://img.icons8.com/color/96/hamburger.png",
  "https://img.icons8.com/color/96/sushi.png",
  "https://img.icons8.com/color/96/hot-dog.png",
  "https://img.icons8.com/color/96/french-fries.png",
  "https://img.icons8.com/color/96/taco.png",
  "https://img.icons8.com/color/96/noodles.png",
  "https://img.icons8.com/color/96/salad.png",
];

const FoodLoader: React.FC<FoodLoaderProps> = ({ loading, text = "Loading..." }) => {
  if (!loading) return null;

  return (
    <div className="food-loader-overlay">
      <div className="food-loader-ring">
        {foodItems.map((src, i) => (
          <div key={i} className="food-loader-item" style={{ "--i": i } as React.CSSProperties}>
            <img src={src} alt="food" />
          </div>
        ))}
      </div>
      <div className="food-loader-text">{text}</div>
    </div>
  );
};

export default FoodLoader;
