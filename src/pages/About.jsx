import React from 'react';

const About = () => {
    return (
        <main className='flex-grow bg-gray-100 py-16 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-4xl mx-auto text-center'>
                <h1 className='text-4xl sm:text-5xl font-extrabold text-orange-600 mb-6'>
                    เกี่ยวกับ "ข้างทางอร่อย"
                </h1>
                <p className='text-lg text-gray-700 mb-8 leading-relaxed'>
                    "ข้างทางอร่อย" เกิดขึ้นจากความตั้งใจที่จะรวบรวมและแบ่งปันความอร่อยที่ซ่อนอยู่ตามตลาดนัดและร้านข้างทางทั่วประเทศ
                    เราเชื่อว่าอาหารอร่อยไม่จำเป็นต้องแพงเสมอไป และอยากให้ทุกคนได้ค้นพบเมนูเด็ดที่ทั้งหลากหลายและมีราคาที่เข้าถึงได้ง่าย
                </p>
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
                    <div className='p-6 bg-white rounded-lg shadow-md'>
                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>ความหลากหลายของเมนู</h3>
                        <p className='text-gray-600'>เรานำเสนอเมนูอาหารคาว หวาน และเครื่องดื่มมากมาย เพื่อให้คุณเลือกสรรได้อย่างไม่รู้เบื่อ</p>
                    </div>
                    <div className='p-6 bg-white rounded-lg shadow-md'>
                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>ราคาที่เข้าถึงได้</h3>
                        <p className='text-gray-600'>เน้นรีวิวร้านค้าที่คุ้มค่า คุ้มราคา ตอบโจทย์คนรักการกินในงบประมาณสบายกระเป๋า</p>
                    </div>
                    <div className='p-6 bg-white rounded-lg shadow-md'>
                        <h3 className='text-2xl font-bold text-gray-800 mb-2'>เรื่องราวของคนขาย</h3>
                        <p className='text-gray-600'>นอกจากอาหารแล้ว เรายังอยากแบ่งปันเรื่องราวของพ่อค้าแม่ค้าที่ทุ่มเททำอาหารอร่อยๆ ให้กับทุกคน</p>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default About;