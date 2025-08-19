'use client';

import { useContext, useEffect, useState } from 'react';
import { CartContext } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';


export default function CartPage() {

    const { cartItems, addToCart, removeFromCart, clearCart, decreaseQuantity } = useContext(CartContext)

    if (cartItems.length === 0) {
        return (
            <div className="p-10 text-center">
                <h1 className="text-3xl font-bold">Your Cart is Empty 🛒</h1>
                <Link href="/" className="mt-5 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    const getCartTotal = () => {
        const total = cartItems.reduce((sum, item) => {
            return sum + (item.price * item.quantity);
        }, 0);
        return total;
    }

    return (
        <>
            <div className="max-w-5xl mx-auto p-6">
                <h1 className="text-4xl font-bold mb-6">Your Cart</h1>

                <div className="space-y-6">
                    {cartItems.map((item) => (
                        <div
                            key={item.id}
                            className="flex items-center justify-between border p-4 rounded-lg shadow-sm">
                            {/* Product Image */}
                            <div className="flex items-center gap-4">
                                <Image
                                    src={item.imageUrl}
                                    alt={item.name}
                                    width={80}
                                    height={80}
                                    className="rounded-md"
                                    unoptimized
                                />
                                <div>
                                    <h2 className="text-xl font-semibold">{item.name}</h2>
                                    <p className="text-gray-500">
                                        {item.color} | {item.size}
                                    </p>
                                    <p className="text-blue-600 font-bold">${item.price.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button
                                    onClick={() => decreaseQuantity(item.id)}
                                    className="px-3 py-1 bg-gray-200 rounded-lg"
                                >
                                    -
                                </button>
                                <span className="font-bold">{item.quantity}</span>
                                <button
                                    onClick={() => addToCart({ id: item.productId, name: item.name, price: item.price, imageUrl: item.imageUrl }, item.color, item.size)}
                                    className="px-3 py-1 bg-gray-200 rounded-lg"
                                >
                                    +
                                </button>
                            </div>

                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="px-4 py-2 bg-red-500 text-white rounded-lg"
                            >
                                Remove
                            </button>
                        </div>
                    ))}
                </div>

                {/* Cart Summary */}
                <div className="mt-10 p-6 border rounded-lg shadow-md bg-gray-50">
                    <p className="text-lg">
                        Total Items: <span className="font-bold">{cartItems.length}</span>
                    </p>
                    <p className="text-2xl font-bold mt-2">
                        Total: ${getCartTotal().toFixed(2)}
                    </p>
                    <div className="flex gap-4 mt-6">
                        <button
                            onClick={clearCart}
                            className="flex-1 py-3 bg-red-500 text-white rounded-lg"
                        >
                            Clear Cart
                        </button>
                        <button className="flex-1 py-3 bg-blue-600 text-white rounded-lg">
                            Checkout
                        </button>
                    </div>
                </div>
            </div>
        </>
    )

}