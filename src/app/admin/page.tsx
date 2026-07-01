'use client'

import { api } from "@/lib/axios"
import { useEffect, useState } from "react"

export default function AdminDashboard() {

    const [carCount, setCarCount] = useState(0)
    const [categoryCount, setCategoryCount] = useState(0)
    const [supplierCount, setSupplierCount] = useState(0)
    const [transactionCount, setTransactionCount] = useState(0)
    const [stokMenipis, setStokMenipis] = useState(0)
    const [stokHabis, setStokHabis] = useState(0)

    const getData = async () => {
        try {
            const [
                cars,
                categories,
                suppliers,
                transactions,
                menipis,
                habis
            ] = await Promise.all([
                api.get('/car'),
                api.get('/kategori'),
                api.get('/supplier'),
                api.get('/transaction'),
                api.get('/car/stok-menipis'),
                api.get('/car/stok-habis')
            ])

            setCarCount(cars.data.data.length)
            setCategoryCount(categories.data.data.length)
            setSupplierCount(suppliers.data.data.length)
            setTransactionCount(transactions.data.data.length)
            setStokMenipis(menipis.data.data.length)
            setStokHabis(habis.data.data.length)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className="container py-4">

            <h2 className="mb-4">Dashboard Admin</h2>

            <div className="row">

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Total Mobil</h5>
                            <h2>{carCount}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Total Kategori</h5>
                            <h2>{categoryCount}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Total Supplier</h5>
                            <h2>{supplierCount}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Total Transaksi</h5>
                            <h2>{transactionCount}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-warning">
                        <div className="card-body">
                            <h5>Stok Menipis</h5>
                            <h2>{stokMenipis}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-3">
                    <div className="card shadow-sm border-danger">
                        <div className="card-body">
                            <h5>Stok Habis</h5>
                            <h2>{stokHabis}</h2>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}