import React from 'react'
import { specialityData } from '../assets/assets'
import { Link } from 'react-router-dom'

const SpecialityMenu = () => {
    return (
        <div id='speciality' className='flex flex-col items-center gap-4 py-16 text-[#262626]'>
            <h1 className='text-3xl font-medium'>Tìm theo chuyên khoa</h1>
            <p className='sm:w-1/3 text-center text-sm'>
                Dễ dàng tìm kiếm trong danh sách bác sĩ uy tín theo từng chuyên khoa và đặt lịch hẹn nhanh chóng.
            </p>
            <div className='flex sm:justify-center gap-4 pt-5 w-full overflow-scroll '>
                {specialityData.map((item, index) => (
                    <Link
                        to={`/doctors/${item.speciality}`}
                        onClick={() => scrollTo(0, 0)}
                        className='flex flex-col items-center text-xs cursor-pointer flex-shrink-0 hover:translate-y-[-10px] transition-all duration-500'
                        key={index}
                    >
                        <img className='w-16 sm:w-24 mb-2 ' src={item.image} alt={item.speciality} />
                        <p>{item.speciality}</p> {/* Có thể dịch nếu cần */}
                    </Link>
                ))}
            </div>
        </div>
    )
}

export default SpecialityMenu
