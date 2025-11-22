import React, { useContext, useEffect, useState } from 'react';
import './FoodDisplay.css';
import { StoreContext } from '../../context/StoreContext';
import FoodItem from '../FoodItem/FoodItem';

const FoodDisplay = ({ category }) => {
  const { food_list } = useContext(StoreContext);
  const [loading, setLoading] = useState(false);
  const [filteredList, setFilteredList] = useState([]);

  useEffect(() => {
    // show loader for 2 seconds when category changes
    setLoading(true);

    const timer = setTimeout(() => {
      const list = food_list.filter(
        item =>
          category === 'All' ||
          item.category.toLowerCase() === category.toLowerCase()
      );
      setFilteredList(list);
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [category, food_list]);

  return (
    <div className="food-display" id="food-display">
      <h1>Top Dishes For You</h1>

      {loading && <div className="loader"></div>}

      {!loading && (
        <div className="food-display-list">
          {filteredList.length > 0 ? (
            filteredList.map((item) => (
              <FoodItem
                key={item._id}
                id={item._id}
                name={item.name}
                description={item.description}
                price={item.price}
                image={item.image}
              />
            ))
          ) : (
            <p className='no-dishes'>No dishes found for this category.</p>
          )}
        </div>
      )}
    </div>
  );
};

export default FoodDisplay;
