import React from 'react';
import CardList from '../components/CardList';
import { Link } from 'react-router-dom'; // เพิ่ม import Link ที่นี่

const Home = () => {
    return (
        <>
            {/* Hero Section */}
            <section
                className='h-[60vh] md:h-[80vh] bg-cover bg-center flex items-center text-white'
                style={{
                    backgroundImage: 'url(https://d3h1lg3ksw6i6b.cloudfront.net/media/image/2019/07/11/b2695103ae1f430e99d387d7bb89b247_Hero.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className='container mx-auto p-6 md:p-10'>
                    <h2 className='text-3xl sm:text-5xl font-bold mb-4 text-white drop-shadow-lg'>
                        ข้างทางอร่อย: ค้นพบความสุขจากจานโปรด
                    </h2>
                    <p className='mb-6 text-base sm:text-lg font-semibold text-white drop-shadow-lg'>
                        รวมร้านอาหารและเมนูเด็ดจากตลาดนัดและข้างทางที่คัดสรรมาเพื่อคุณ
                    </p>
                    {/* เปลี่ยน Button เป็น Link ที่นำไปหน้า Collection */}
                    <Link
                        to="/collection"
                        className='inline-block bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition-colors duration-300 font-semibold shadow-lg'
                    >
                        สำรวจเมนูทั้งหมด
                    </Link>
                </div>
            </section>

            {/* Featured Section */}
            <section className='bg-white py-12'>
                <div className='container mx-auto px-4 text-center'>
                    <h1 className='text-3xl sm:text-4xl font-bold text-orange-600 text-center mb-4'>
                        เมนูแนะนำยอดนิยม
                    </h1>
                    <p className='text-gray-700 text-center mb-8'>
                        เริ่มต้นการเดินทางแห่งความอร่อยด้วยเมนูที่ห้ามพลาด
                    </p>
                    {/* เปลี่ยน Button เป็น Link ที่นำไปหน้า Collection */}
                    <Link
                        to="/collection"
                        className='inline-block bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition-colors duration-300 font-semibold shadow-lg'
                    >
                        ดูร้านค้าทั้งหมด
                    </Link>
                </div>
            </section>

            {/* Food Gallery Section */}
            <main className='container mx-auto my-8 p-4'>
                <h2 className='text-2xl font-semibold mb-4 text-gray-800'>
                    ร้านเด็ดที่คุณต้องลอง
                </h2>
                <p className='text-gray-700 mb-4'>
                    สำรวจร้านอาหารข้างทางและเมนูที่เราคัดสรรมาให้คุณแล้ว
                </p>
                <hr className='border-gray-300 mb-6' />
                <CardList />
                <div className='flex justify-center mt-8'>
                    {/* เพิ่มปุ่มสำหรับโหลดเพิ่มเติม */}
                    <button className='bg-orange-600 text-white px-6 py-3 rounded-full hover:bg-orange-700 transition-colors duration-300 font-semibold shadow-lg'>
                        โหลดเพิ่มเติม
                    </button>
                </div>
            </main>

            {/* About Us Section */}
            <section className='bg-gradient-to-r from-orange-500 to-orange-800 text-white text-center my-8 p-10 sm:p-20'>
                <div className='container mx-auto'>
                    <h2 className='text-white mb-4 text-3xl sm:text-4xl font-bold'>
                        เรื่องราวของเรา
                    </h2>
                    <p className='text-white text-lg max-w-2xl mx-auto'>
                        เราคือทีมที่หลงใหลในเสน่ห์ของอาหารข้างทาง และอยากให้ทุกคนได้สัมผัสกับความอร่อยที่มาพร้อมกับราคาที่เป็นมิตร
                    </p>
                    <p className='text-white text-lg max-w-2xl mx-auto mt-2'>
                        มาร่วมกันค้นหาและแบ่งปันความอร่อยจากทั่วทุกมุมเมืองไปกับเรา
                    </p>
                    <br />
                    {/* เปลี่ยน Button เป็น Link ที่นำไปหน้า About */}
                    <Link
                        to="/about"
                        className='inline-block bg-white text-orange-600 px-6 py-3 rounded-full hover:bg-gray-200 transition-colors duration-300 font-semibold shadow-lg'
                    >
                        อ่านเพิ่มเติม
                    </Link>
                </div>
            </section>
        </>
    );
};

export default Home;