import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import foodData from '../services/foodData';

const CardDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    // ค้นหาข้อมูลอาหารจาก ID ที่ได้รับ
    const foodDetail = foodData.find(item => item.id === parseInt(id));

    // หากไม่พบข้อมูล ให้แสดงข้อความแจ้งเตือน
    if (!foodDetail) {
        return (
            <main className='flex-grow flex items-center justify-center h-screen'>
                <div className='text-center p-8 bg-white rounded-lg shadow-lg'>
                    <h1 className='text-3xl font-bold text-gray-800 mb-4'>ไม่พบเมนูนี้</h1>
                    <button
                        onClick={() => navigate('/')}
                        className='bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition cursor-pointer px-4 py-2 mt-4'
                    >
                        กลับสู่หน้าหลัก
                    </button>
                </div>
            </main>
        );
    }

    return (
        <main className='flex-grow bg-gray-100 py-10 px-4'>
            <div className='container mx-auto max-w-5xl'>
                <button
                    onClick={() => navigate(-1)}
                    className='bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition cursor-pointer px-4 py-2'
                >
                    ย้อนกลับ
                </button>
                
                <div className='mt-8 bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row'>
                    <div className='md:w-1/2 w-full'>
                        <img
                            src={foodDetail.imageUrl}
                            alt={foodDetail.name}
                            className='w-full h-full object-cover md:h-96'
                        />
                    </div>

                    <div className='md:w-1/2 w-full p-8 flex flex-col justify-center'>
                        <h1 className='text-4xl font-bold mb-4 text-orange-600'>
                            {foodDetail.name}
                        </h1>
                        <p className='text-xl font-semibold text-green-600 mb-4'>
                            ราคา: {foodDetail.price} บาท
                        </p>
                        <p className='text-gray-700 text-lg leading-relaxed mb-6'>
                            {foodDetail.description}
                        </p>
                        <div className='flex flex-wrap gap-2 mt-auto'>
                            {foodDetail.tags.map((tag, index) => (
                                <span key={index} className='bg-gray-200 text-gray-700 text-sm font-semibold px-3 py-1 rounded-full'>
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CardDetail;