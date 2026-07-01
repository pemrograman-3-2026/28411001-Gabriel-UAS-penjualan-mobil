'use client'

import { api } from "@/lib/axios"
import { ICar } from "@/proxy"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function UserCarPage() {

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

    return (
        <div className="container py-4">

            <div className="text-center mb-5">
                <h2 className="fw-bold">🚗 Daftar Mobil Tersedia</h2>
                <p className="text-muted">
                    Pilih mobil impian Anda dan lakukan pembelian dengan mudah.
                </p>
            </div>

            <div className="row">

                {cars.map((car) => (
                    <div className="col-lg-4 col-md-6 mb-4" key={car.id}>

                        <div className="card shadow border-0 rounded-4 h-100">

                            <div className="card-body d-flex flex-column">

                                <h4 className="fw-bold mb-1">
                                    {car.name}
                                </h4>

                                <p className="text-muted mb-3">
                                    {car.brand} • {car.category?.name}
                                </p>

                                <div className="mb-2">
                                    <strong>Tahun :</strong> {car.year}
                                </div>

                                <div className="mb-2">
                                    <strong>Warna :</strong> {car.color || '-'}
                                </div>

                                <div className="mb-2">
                                    <strong>Supplier :</strong> {car.supplier?.name}
                                </div>

                                <div className="mb-3">
                                    <strong>Stok :</strong>

                                    <span
                                        className={`ms-2 badge ${
                                            car.stock > 3
                                                ? 'bg-success'
                                                : car.stock > 0
                                                    ? 'bg-warning text-dark'
                                                    : 'bg-danger'
                                        }`}
                                    >
                                        {car.stock}
                                    </span>
                                </div>

                                <div className="mt-auto">

                                    <h4 className="text-success fw-bold mb-3">
                                        Rp {car.price.toLocaleString('id-ID')}
                                    </h4>

                                    <Link
                                        href={
                                            car.stock > 0
                                                ? `/user/transaction/create?id=${car.id}`
                                                : '#'
                                        }
                                        className={`btn w-100 ${
                                            car.stock > 0
                                                ? 'btn-primary'
                                                : 'btn-secondary disabled'
                                        }`}
                                    >
                                        {
                                            car.stock > 0
                                                ? 'Beli Mobil'
                                                : 'Stok Habis'
                                        }
                                    </Link>

                                </div>

                            </div>

                        </div>

                    </div>
                ))}

                {cars.length === 0 && (
                    <div className="col-12 text-center">
                        <div className="alert alert-warning">
                            Belum ada mobil tersedia.
                        </div>
                    </div>
                )}

            </div>

        </div>
    )
}