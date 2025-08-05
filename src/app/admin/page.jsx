'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/context/AuthContext'
import { db, storage } from '@/lib/firebase'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import Navbar from '@/components/Navbar'

export default function AdminPage() {
    const { user } = useAuth()
    const router = useRouter()

    const [form, setForm] = useState({
        name: '',
        desc: '',
        price: '',
        image: null,
    })
    const [uploading, setUploading] = useState(false)
    const [progress, setProgress] = useState(0)

    const handleChange = (e) => {
        const { name, value, files } = e.target
        if (name === 'image') {
            setForm((prev) => ({ ...prev, image: files[0] }))
        } else {
            setForm((prev) => ({ ...prev, [name]: value }))
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        const { name, desc, price, image } = form

        if (!name || !desc || !price || !image) {
            toast.error('Please fill in all fields')
            return
        }

        setUploading(true)
        setProgress(0)

        const imageRef = ref(storage, `products/${Date.now()}-${image.name}`)
        const uploadTask = uploadBytesResumable(imageRef, image)

        uploadTask.on(
            'state_changed',
            (snapshot) => {
                const pct = (snapshot.bytesTransferred / snapshot.totalBytes) * 100
                setProgress(Math.floor(pct))
            },
            (error) => {
                console.error(error)
                toast.error('Image upload failed')
                setUploading(false)
            },
            async () => {
                try {
                    const downloadURL = await getDownloadURL(uploadTask.snapshot.ref)
                    await addDoc(collection(db, 'products'), {
                        name,
                        description: desc,
                        price: parseFloat(price),
                        imageUrl: downloadURL,
                        createdAt: serverTimestamp(),
                    })

                    toast.success('Product uploaded successfully!')
                    setForm({ name: '', desc: '', price: '', image: null })
                    setProgress(0)
                } catch (error) {
                    console.error(error)
                    toast.error('Failed to save product')
                } finally {
                    setUploading(false)
                }
            }
        )
    }

    if (!user) {
        router.push('/login')
        return <p className="text-center mt-20">Redirecting to login...</p>
    }

    return (
        <div>
            <Navbar />
            <div className="max-w-2xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
                <h1 className="text-2xl font-bold mb-4">Upload New Shoe</h1>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        name="name"
                        placeholder="Shoe Name"
                        value={form.name}
                        onChange={handleChange}
                        disabled={uploading}
                    />
                    <Textarea
                        name="desc"
                        placeholder="Description"
                        rows={4}
                        value={form.desc}
                        onChange={handleChange}
                        disabled={uploading}
                    />
                    <Input
                        name="price"
                        type="number"
                        placeholder="Price"
                        value={form.price}
                        onChange={handleChange}
                        disabled={uploading}
                    />
                    <Input
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleChange}
                        disabled={uploading}
                    />
                    {uploading && (
                        <p className="text-sm text-gray-600">
                            Uploading: {progress}%...
                        </p>
                    )}
                    <Button type="submit" disabled={uploading}>
                        {uploading ? 'Uploading...' : 'Upload Product'}
                    </Button>
                </form>
            </div>
        </div>
    )
}
