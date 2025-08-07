import axios from 'axios';
import React, { useContext, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const Verify = () => {
    const [searchParams] = useSearchParams();

    const success = searchParams.get("success");
    const appointmentId = searchParams.get("appointmentId");

    const { backendUrl, token } = useContext(AppContext);

    const navigate = useNavigate();

    // Hàm xác minh thanh toán Stripe
    const verifyStripe = async () => {
        try {
            const { data } = await axios.post(
                backendUrl + "/api/user/verifyStripe",
                { success, appointmentId },
                { headers: { token } }
            );

            if (data.success) {
                toast.success("Thanh toán thành công!"); // hoặc dùng: data.message nếu bạn muốn giữ nguyên nội dung từ server
            } else {
                toast.error("Thanh toán thất bại!");
            }

            navigate("/my-appointments");
        } catch (error) {
            toast.error("Đã xảy ra lỗi khi xác minh thanh toán.");
            console.log(error);
        }
    };

    useEffect(() => {
        if (token && appointmentId && success) {
            verifyStripe();
        }
    }, [token]);

    return (
        <div className='min-h-[60vh] flex items-center justify-center'>
            <div className="w-20 h-20 border-4 border-gray-300 border-t-4 border-t-primary rounded-full animate-spin"></div>
        </div>
    );
};

export default Verify;
