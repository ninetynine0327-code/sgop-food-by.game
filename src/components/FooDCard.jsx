import React from 'react';

function FoodCard(props) {
  const { food } = props;

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />
      <div className="food-content">
        <h2>{food.name}</h2>
        <p>ประเภท: {food.type}</p>
        <p>ราคา: {food.price} บาท</p>
       
        
      </div>
    </div>
  );
}

export default FoodCard;