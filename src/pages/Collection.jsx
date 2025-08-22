import React from 'react'
// แก้ path จาก './CardList' เป็น '../components/CardList'
import CardList from '../components/CardList' 

const Collection = () => {
    return (
        <main className='flex-grow bg-gray-100 py-8'>
            <div className="container mx-auto px-4">
                <h1 className="text-3xl sm:text-4xl font-bold text-center text-orange-600 mb-6">
                    เมนูเด็ดจากข้างทาง
                </h1>
                <p className="text-center text-gray-600 mb-10">
                    รวมร้านอาหารและเมนูยอดนิยมที่เราคัดสรรมาให้คุณแล้ว
                </p>
                
                {/* แสดงรายการอาหารด้วย CardList */}
                <CardList />
            </div>
        </main>
    )
}

export default Collection