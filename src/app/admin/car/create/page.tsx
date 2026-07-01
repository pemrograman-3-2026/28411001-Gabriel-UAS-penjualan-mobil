'use client'

import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { useRouter } from "next/navigation"
import { showToast } from "@/components/toast/toast"
import { ICategory, ISupplier } from "@/proxy"

export default function CreateCarPage() {

    const router = useRouter()

    const [categories, setCategories] = useState<ICategory[]>([])
    const [suppliers, setSuppliers] = useState<ISupplier[]>([])

    const [name, setName] = useState('')
    const [brand, setBrand] = useState('')
    const [price, setPrice] = useState(0)
    const [year, setYear] = useState(2025)
    const [color, setColor] = useState('')
    const [stock, setStock] = useState(0)

    const [id_kategori, setKategori] = useState('')
    const [id_supplier, setSupplier] = useState('')

    const getCategory = async () => {
        const res = await api.get('/kategori')
        setCategories(res.data.data)
    }

    const getSupplier = async () => {
        const res = await api.get('/supplier')
        setSuppliers(res.data.data)
    }

    useEffect(() => {
        getCategory()
        getSupplier()
    }, [])

    const onSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault()

        try {

            const res = await api.post('/car/create', {
                name,
                brand,
                price,
                year,
                color,
                stock,
                id_kategori,
                id_supplier
            })

            showToast(res.data.message, 'success')

            router.push('/admin/car')

        } catch (error: any) {

            showToast(
                error.response?.data?.message ||
                'Gagal menambah mobil',
                'danger'
            )
        }
    }

    return (
        <div>

            <h3>Tambah Mobil</h3>

            <form onSubmit={onSubmit}>

                <div className="mb-3">
                    <label>Nama Mobil</label>
                    <input
                        className="form-control"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Brand</label>
                    <input
                        className="form-control"
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Harga</label>
                    <input
                        type="number"
                        className="form-control"
                        onChange={(e) => setPrice(Number(e.target.value))}
                    />
                </div>

                <div className="mb-3">
                    <label>Tahun</label>
                    <input
                        type="number"
                        className="form-control"
                        onChange={(e) => setYear(Number(e.target.value))}
                    />
                </div>

                <div className="mb-3">
                    <label>Warna</label>
                    <input
                        className="form-control"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                    />
                </div>

                <div className="mb-3">
                    <label>Stock</label>
                    <input
                        type="number"
                        className="form-control"
                        onChange={(e) => setStock(Number(e.target.value))}
                    />
                </div>

                <div className="mb-3">
                    <label>Kategori</label>

                    <select
                        className="form-control"
                        onChange={(e) => setKategori(e.target.value)}
                    >
                        <option>Pilih Kategori</option>

                        {categories.map(category => (
                            <option
                                key={category.id}
                                value={category.id}
                            >
                                {category.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="mb-3">
                    <label>Supplier</label>

                    <select
                        className="form-control"
                        onChange={(e) => setSupplier(e.target.value)}
                    >
                        <option>Pilih Supplier</option>

                        {suppliers.map(supplier => (
                            <option
                                key={supplier.id}
                                value={supplier.id}
                            >
                                {supplier.name}
                            </option>
                        ))}
                    </select>
                </div>

                <button className="btn btn-primary">
                    Simpan
                </button>

            </form>

        </div>
    )
}