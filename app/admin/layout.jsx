import { assets } from "@/Assets/assets";
import AdminSidebar from "@/Components/AdminComponents/AdminSidebar";
import Image from "next/image";
import { ToastContainer } from 'react-toastify';

export default function Layout({ children }) { 
    return (
        <div className="flex">
            <ToastContainer theme="dark"/>
            <AdminSidebar />

            <div className="flex flex-col w-full">
                <div className="flex items-center justify-between w-full py-3 max-h-[60px] px-12 border border-black">
                    <h3 className="font-medium">Admin Panel</h3>
                    <Image src={assets.profile_icon} width={40} alt="" />
                </div>

                {children}
            </div>
        </div>
    )
}
