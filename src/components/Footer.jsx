import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>

                <div>
                    <img className='mb-5 w-40' src={assets.logo} alt="" />
                    <p className='w-full md:w-2/3 text-gray-600 leading-6'>
                        Prescripto là nền tảng giúp bạn dễ dàng đặt lịch hẹn với bác sĩ, quản lý hồ sơ y tế và chăm sóc sức khỏe một cách thuận tiện và hiệu quả.
                    </p>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>CÔNG TY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Trang chủ</li>
                        <li>Giới thiệu</li>
                        <li>Giao nhận</li>
                        <li>Chính sách bảo mật</li>
                    </ul>
                </div>

                <div>
                    <p className='text-xl font-medium mb-5'>LIÊN HỆ</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+84-123-456-789</li>
                        <li>lienhe@prescripto.com</li>
                    </ul>
                </div>

            </div>

            <div>
                <hr />
                <p className='py-5 text-sm text-center'>
                    Bản quyền 2024 © Prescripto.com - Đã đăng ký bản quyền.
                </p>
            </div>

        </div>
    )
}

export default Footer
