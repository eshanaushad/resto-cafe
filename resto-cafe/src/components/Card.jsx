import React from 'react'
import { useCart } from '../contextShareAPI/ContextShare'

function Card({ dish }) {
    const { cart, addItem, removeItem } = useCart();
    const count = cart[dish.dish_id] || 0;

    return (
        <div>
            <div className="flex justify-between p-2 border-b">
                <div className="flex gap-3">
                    <span
                        className={`w-4 h-4 border-2 flex items-center justify-center mt-1
                              ${dish.dish_Type === 2 ? "border-green-600" : "border-red-600"}`}>
                        <span
                            className={`w-2 h-2 rounded-full
                              ${dish.dish_Type === 2 ? "bg-green-600" : "bg-red-600"}`}>
                        </span>
                    </span>
                    <div>
                        <h3 className="font-semibold">{dish.dish_name}</h3>
                        <p className="font-semibold">
                            {dish.dish_currency} {dish.dish_price}
                        </p>
                        <p>{dish.dish_description}</p>
                        {dish.dish_Availability ? (
                            <div className="flex items-center mt-2 bg-green-600 rounded-full overflow-hidden w-fit">

                                <button
                                    onClick={() => removeItem(dish.dish_id)}
                                    className="px-4 text-white">
                                    −
                                </button>
                                <span className="px-4 text-white font-semibold">
                                    {count}
                                </span>
                                <button onClick={() => addItem(dish.dish_id)}
                                    className="px-4 text-white">
                                    +
                                </button>
                            </div>
                        ) : (
                            <p className="text-red-500 font-semibold">
                                Not Available
                            </p>
                        )}
                        {dish.addonCat?.length > 0 && (
                            <p className="text-red-500 font-semibold">
                                Customization Available
                            </p>
                        )}
                    </div>
                </div>

                <div className='flex justify-center items-center gap-8'>
                    <h1 className='font-semibold'>{dish.dish_calories} calories</h1>
                    <img
                        src={dish.dish_image}
                        alt={dish.dish_name}
                        className="w-20 h-20 object-cover"
                    />
                </div>
            </div>

        </div>
    )
}

export default Card
