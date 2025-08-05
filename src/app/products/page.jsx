'use client'

import { useEffect, useState } from 'react'
import { db } from '@/lib/firebase'
import { collection, getDocs, query, orderBy } from 'firebase/firestore'
import Image from 'next/image'
import Link from 'next/link'

export default function HomePage() {
    const [products, setProducts] = useState([])

    useEffect(() => {
        const fetchProducts = async () => {
            const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'))
            const querySnapshot = await getDocs(q)

            const data = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }))

            setProducts(data)
        }

        fetchProducts()
    }, [])

    return (
        <div className="max-w-7xl mx-auto px-4 py-10">
            <h1 className="text-3xl font-bold mb-8">Our Latest Shoes</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map(product => (
                    <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        className="bg-white rounded-lg shadow hover:shadow-lg transition duration-300 p-4"
                    >
                        <Image
                            src={product.imageUrl}
                            alt={product.name}
                            width={400}
                            height={300}
                            className="w-full h-60 object-cover rounded-md"
                        />
                        <h2 className="text-lg font-semibold mt-3">{product.name}</h2>
                        <p className="text-gray-500 line-clamp-2 text-sm">{product.description}</p>
                        <p className="text-black font-bold mt-2">₦{product.price}</p>
                    </Link>
                ))}
            </div>
        </div>
    )
}
