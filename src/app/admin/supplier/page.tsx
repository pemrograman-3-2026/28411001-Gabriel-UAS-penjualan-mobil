'use client'

import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { ISupplier } from "@/proxy"
import { showToast } from "@/components/toast/toast"

export default function SupplierPage() {

    const [suppliers, setSuppliers] = useState<ISupplier[]>([])

    const [name, setName] = useState('')
    const [city, setCity] = useState('')
    const [phone, setPhone] = useState('')

    const getData = async () => {
        const res = await api.get('/supplier')
        setSuppliers(res.data.data)
    }

    useEffect(() => {
        getData()
    }, [])

    const createSupplier = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const res = await api.post('/supplier', {
                name,
                city,
                phone
            })

            showToast(res.data.message, 'success')

            setName('')
            setCity('')
            setPhone('')

            getData()

        } catch (error: any) {
            showToast(
                error.response?.data?.message,
                'danger'
            )
        }
    }

    const deleteSupplier = async (id: number) => {
        if (!confirm('Hapus supplier?')) return

        try {
            const res = await api.delete(`/supplier/${id}`)

            showToast(res.data.message, 'success')
            getData()

        } catch (error: any) {
            showToast(
                error.response?.data?.message,
                'danger'
            )
        }
    }

    return (
        <div>

            <h3>Supplier</h3>

            <form onSubmit={createSupplier}>

                <input
                    className="form-control mb-2"
                    placeholder="Nama supplier"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Kota"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                />

                <input
                    className="form-control mb-3"
                    placeholder="No Telepon"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />

                <button className="btn btn-primary">
                    Tambah Supplier
                </button>

            </form>

            <hr />

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>Nama</th>
                        <th>Kota</th>
                        <th>Telepon</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {suppliers.map(supplier => (
                        <tr key={supplier.id}>
                            <td>{supplier.name}</td>
                            <td>{supplier.city}</td>
                            <td>{supplier.phone}</td>

                            <td>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteSupplier(supplier.id)}
                                >
                                    Hapus
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>

            </table>

        </div>
    )
}