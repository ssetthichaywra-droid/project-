import React from 'react';
import foodData from '../services/foodData';
import Card from './Card'; // ใช้ Card ตามที่คุณต้องการ

const CardList = () => {
    return (
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-4'>
            {foodData.map(food => (
                <Card
                    key={food.id}
                    id={food.id}
                    name={food.name}
                    description={food.description}
                    price={food.price}
                    imageUrl={food.imageUrl}
                    tags={food.tags}
                />
            ))}
        </div>
    );
};

export default CardList;