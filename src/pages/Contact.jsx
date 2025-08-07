import React from 'react'
import { assets } from '../assets/assets'

const Contact = () => {
    return (
        <div>

            <div className='text-center text-2xl pt-10 text-[#707070]'>
                <p>LIÊN <span className='text-gray-700 font-semibold'>HỆ</span></p>
            </div>

            <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>
                <img className='w-full md:max-w-[360px]' src={assets.contact_image} alt="Liên hệ" />
                <div className='flex flex-col justify-center items-start gap-6'>
                    <p className='font-semibold text-lg text-gray-600'>VĂN PHÒNG CỦA CHÚNG TÔI</p>
                    <p className='text-gray-500'>
                        54709 Willms Station <br /> Tầng 350, Washington, Hoa Kỳ
                    </p>
                    <p className='text-gray-500'>
                        Điện thoại: (415) 555-0132 <br /> Email: greatstackdev@gmail.com
                    </p>

                    <p className='font-semibold text-lg text-gray-600'>CƠ HỘI NGHỀ NGHIỆP TẠI PRESCRIPTO</p>
                    <p className='text-gray-500'>Tìm hiểu thêm về đội ngũ và các vị trí đang tuyển dụng.</p>
                    <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>
                        Xem vị trí tuyển dụng
                    </button>
                </div>
            </div>

        </div>
    )
}

export default Contact
