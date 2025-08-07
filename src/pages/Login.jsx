import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [state, setState] = useState('Đăng ký')

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const navigate = useNavigate()
    const { backendUrl, token, setToken } = useContext(AppContext)

    const onSubmitHandler = async (event) => {
        event.preventDefault()

        try {
            if (state === 'Đăng ký') {
                const { data } = await axios.post(backendUrl + '/api/user/register', {
                    name,
                    email,
                    password
                })

                if (data.success) {
                    localStorage.setItem('token', data.token)
                    setToken(data.token)
                } else {
                    toast.error(data.message)
                }

            } else {
                const { data } = await axios.post(backendUrl + '/api/user/login', {
                    email,
                    password
                })

                if (data.success) {
                    localStorage.setItem('token', data.token)
                    setToken(data.token)
                } else {
                    toast.error(data.message)
                }
            }
        } catch (err) {
            toast.error('Đã xảy ra lỗi. Vui lòng thử lại!')
        }
    }

    useEffect(() => {
        if (token) {
            navigate('/')
        }
    }, [token])

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg'>
                <p className='text-2xl font-semibold'>
                    {state === 'Đăng ký' ? 'Tạo tài khoản' : 'Đăng nhập'}
                </p>
                <p>Vui lòng {state === 'Đăng ký' ? 'đăng ký' : 'đăng nhập'} để đặt lịch hẹn</p>

                {state === 'Đăng ký' && (
                    <div className='w-full'>
                        <p>Họ và tên</p>
                        <input
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            className='border border-[#DADADA] rounded w-full p-2 mt-1'
                            type="text"
                            required
                        />
                    </div>
                )}

                <div className='w-full'>
                    <p>Email</p>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        className='border border-[#DADADA] rounded w-full p-2 mt-1'
                        type="email"
                        required
                    />
                </div>

                <div className='w-full'>
                    <p>Mật khẩu</p>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        className='border border-[#DADADA] rounded w-full p-2 mt-1'
                        type="password"
                        required
                    />
                </div>

                <button className='bg-primary text-white w-full py-2 my-2 rounded-md text-base'>
                    {state === 'Đăng ký' ? 'Tạo tài khoản' : 'Đăng nhập'}
                </button>

                {state === 'Đăng ký' ? (
                    <p>
                        Đã có tài khoản?{' '}
                        <span
                            onClick={() => setState('Đăng nhập')}
                            className='text-primary underline cursor-pointer'
                        >
              Đăng nhập tại đây
            </span>
                    </p>
                ) : (
                    <p>
                        Chưa có tài khoản?{' '}
                        <span
                            onClick={() => setState('Đăng ký')}
                            className='text-primary underline cursor-pointer'
                        >
              Tạo tài khoản
            </span>
                    </p>
                )}
            </div>
        </form>
    )
}

export default Login
