'use client'

import Link from "next/link"
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { ICar } from "@/proxy"
import { showToast } from "@/components/toast/toast"

export default function AdminCarPage() {

    const [cars, setCars] = useState<ICar[]>([])

    const getData = async () => {
        try {
            const res = await api.get('/car')
            setCars(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const deleteCar = async (id: number) => {
        const isAgree = confirm("Yakin ingin menghapus mobil ini?")

        if (!isAgree) return

        try {
            const res = await api.delete(`/car/${id}`)

            showToast(res.data.message, 'success')
            getData()

        } catch (error: any) {
            showToast(
                error.response?.data?.message || 'Gagal menghapus data',
                'danger'
            )
        }
    }

    return (
        <div>

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h3>Data Mobil</h3>

                <Link href="/admin/car/create">
                    <button className="btn btn-success">
                        Tambah Mobil
                    </button>
                </Link>
            </div>

            <table className="table table-bordered table-hover">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama Mobil</th>
                        <th>Brand</th>
                        <th>Harga</th>
                        <th>Tahun</th>
                        <th>Warna</th>
                        <th>Stock</th>
                        <th>Kategori</th>
                        <th>Supplier</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {cars.map((car, index) => (
                        <tr key={car.id}>
                            <td>{index + 1}</td>
                            <td>{car.name}</td>
                            <td>{car.brand}</td>
                            <td>
                                Rp {car.price.toLocaleString('id-ID')}
                            </td>
                            <td>{car.year}</td>
                            <td>{car.color}</td>
                            <td>{car.stock}</td>
                            <td>{car.category?.name}</td>
                            <td>{car.supplier?.name}</td>

                            <td>
                                <div className="d-flex gap-2">

                                    <button
                                        className="btn btn-warning btn-sm"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => deleteCar(car.id)}
                                    >
                                        Hapus
                                    </button>

                                </div>
                            </td>
                        </tr>
                    ))}

                    {cars.length === 0 && (
                        <tr>
                            <td colSpan={10} className="text-center">
                                Belum ada data mobil
                            </td>
                        </tr>
                    )}
                </tbody>

            </table>

        </div>
    )
}