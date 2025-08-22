import React from 'react';
import { Link } from 'react-router-dom';

const Card = ({ id, name, description, price, imageUrl, tags }) => {
    return (
        <Link to={`/food/${id}`}>
            <div className='rounded-xl overflow-hidden shadow-lg bg-white transform transition-transform duration-300 hover:scale-105'>
                <img className='w-full h-48 object-cover' src={imageUrl} alt={name} />
                <div className='p-4'>
                    <h2 className='font-bold text-xl mb-1 text-orange-600'>{name}</h2>
                    <p className='text-gray-700 text-sm mb-2'>
                        {description}
                    </p>
                    <div className='flex items-center justify-between mt-4'>
                        <span className='font-bold text-lg text-green-600'>{price} บาท</span>
                        <div className='flex flex-wrap gap-1'>
                            {tags.map((tag, index) => (
                                <span key={index} className='bg-gray-200 text-gray-700 text-xs font-semibold px-2 py-1 rounded-full'>
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Card;