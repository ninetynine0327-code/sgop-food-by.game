import React from 'react';
import './App.css';
import foods from './data/food';
import FoodCard from './components/FoodCard';

function App() {
  return (
    <div className="container">
      <h1 className="title">เว็บแสดงรายการอาหารโปรด</h1>
      <p className="subtitle">Workshop ส่งงานรายวิชาการพัฒนาเว็บไซต์</p>
      
      <div className="food-list">
        {foods.map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </div>
  );
}

export default App;