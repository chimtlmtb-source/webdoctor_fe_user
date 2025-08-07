import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
    return (
        <div>

            <div className='text-center text-2xl pt-10 text-[#707070]'>
                <p>VỀ <span className='text-gray-700 font-semibold'>CHÚNG TÔI</span></p>
            </div>

            <div className='my-10 flex flex-col md:flex-row gap-12'>
                <img className='w-full md:max-w-[360px]' src={assets.about_image} alt="" />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
                    <p>Chào mừng bạn đến với Prescripto, đối tác đáng tin cậy trong việc quản lý nhu cầu chăm sóc sức khỏe của bạn một cách tiện lợi và hiệu quả. Tại Prescripto, chúng tôi thấu hiểu những khó khăn mà mọi người gặp phải khi đặt lịch hẹn với bác sĩ và quản lý hồ sơ sức khỏe.</p>
                    <p>Prescripto cam kết mang lại sự xuất sắc trong công nghệ y tế. Chúng tôi không ngừng cải tiến nền tảng của mình, tích hợp các tiến bộ mới nhất để nâng cao trải nghiệm người dùng và cung cấp dịch vụ tốt hơn. Dù bạn đang đặt lịch hẹn đầu tiên hay đang quản lý việc chăm sóc sức khỏe liên tục, Prescripto luôn đồng hành cùng bạn.</p>
                    <b className='text-gray-800'>Tầm nhìn của chúng tôi</b>
                    <p>Tầm nhìn của Prescripto là tạo ra một trải nghiệm chăm sóc sức khỏe liền mạch cho mọi người dùng. Chúng tôi mong muốn thu hẹp khoảng cách giữa bệnh nhân và nhà cung cấp dịch vụ y tế, giúp bạn dễ dàng tiếp cận sự chăm sóc cần thiết, bất cứ khi nào bạn cần.</p>
                </div>
            </div>

            <div className='text-xl my-4'>
                <p>TẠI SAO  <span className='text-gray-700 font-semibold'>CHỌN CHÚNG TÔI</span></p>
            </div>

            <div className='flex flex-col md:flex-row mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>HIỆU QUẢ:</b>
                    <p>Đặt lịch hẹn một cách nhanh chóng, phù hợp với cuộc sống bận rộn của bạn.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>TIỆN LỢI:</b>
                    <p>Truy cập vào mạng lưới các chuyên gia y tế đáng tin cậy gần bạn.</p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>
                    <b>CÁ NHÂN HÓA:</b>
                    <p>Đề xuất và nhắc nhở phù hợp với bạn, giúp bạn theo dõi và chăm sóc sức khỏe tốt hơn.</p>
                </div>
            </div>

        </div>
    )
}

export default About
