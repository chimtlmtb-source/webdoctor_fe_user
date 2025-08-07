import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate, useParams } from 'react-router-dom'

const Doctors = () => {
    const { speciality } = useParams()
    const [filteredDoctors, setFilteredDoctors] = useState([])
    const navigate = useNavigate()
    const { doctors } = useContext(AppContext)

    // Lấy danh sách chuyên khoa duy nhất từ các bác sĩ
    const specialities = [...new Set(doctors.map(doc => doc.speciality))]

    useEffect(() => {
        if (speciality) {
            setFilteredDoctors(doctors.filter(doc => doc.speciality === speciality))
        } else {
            setFilteredDoctors(doctors)
        }
    }, [doctors, speciality])

    const handleFilterClick = (value) => {
        if (speciality === value) {
            navigate("/doctors")
        } else {
            navigate(`/doctors/${value}`)
        }
    }

    return (
        <div>
            <p className='text-gray-600'>Duyệt danh sách bác sĩ theo chuyên khoa.</p>

            {/* Hiển thị các chuyên khoa dưới dạng grid */}
            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 mt-6'>
                {specialities.map((item, index) => (
                    <button
                        key={index}
                        onClick={() => handleFilterClick(item)}
                        className={`border text-sm px-3 py-2 rounded-full transition-all 
                        ${speciality === item ? 'bg-blue-500 text-white' : 'text-gray-700 bg-white hover:bg-blue-100'}`}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {/* Danh sách bác sĩ */}
            <div className='w-full grid grid-cols-auto gap-4 gap-y-6 mt-8'>
                {filteredDoctors.map((item, index) => (
                    <div
                        onClick={() => {
                            navigate(`/appointment/${item._id}`)
                            scrollTo(0, 0)
                        }}
                        className='border border-[#C9D8FF] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'
                        key={index}
                    >
                        <img className='bg-[#EAEFFF]' src={item.image} alt="" />
                        <div className='p-4'>
                            <div className={`flex items-center gap-2 text-sm ${item.available ? 'text-green-500' : "text-gray-500"}`}>
                                <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : "bg-gray-500"}`}></p>
                                <p>{item.available ? 'Sẵn sàng' : "Không sẵn sàng"}</p>
                            </div>
                            <p className='text-[#262626] text-lg font-medium'>{item.name}</p>
                            <p className='text-[#5C5C5C] text-sm'>{item.speciality}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Doctors
