import React from 'react'
import { FaCartShopping } from "react-icons/fa6";
import { useCart } from '../contextShareAPI/ContextShare';


function Header() {
    const { totalCount } = useCart();
    return (
        <div className="flex justify-between p-4 shadow">
            <h2 className="text-xl">UNI Resto Cafe</h2>

            <div className="relative flex items-center gap-2">
                <h2 className="text-xl">My Orders</h2>

                <FaCartShopping className="text-2xl" />

                {totalCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-sm">
                        {totalCount}
                    </span>
                )}
            </div>
        </div>


    )
}

export default Header
