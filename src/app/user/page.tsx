'use client'

import { api } from "@/lib/axios"
import { IUser } from "@/proxy"
import { useEffect, useState } from "react"

export default function UserDashboard() {

    const [cars, setCars] = useState(0)
    const [transactions, setTransactions] = useState(0)

    const getData = async () => {
        try {
            const user = JSON.parse(
                localStorage.getItem("user") || "{}"
            ) as IUser

            const [carRes, transactionRes] = await Promise.all([
                api.get('/car'),
                api.get(`/transaction/user/${user.id_user}`)
            ])

            setCars(carRes.data.data.length)
            setTransactions(transactionRes.data.data.length)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className="container py-4">

            <h2>Selamat Datang 👋</h2>
            <p>Selamat datang di sistem showroom mobil.</p>

            <div className="row mt-4">

                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Mobil Tersedia</h5>
                            <h1>{cars}</h1>
                        </div>
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h5>Transaksi Saya</h5>
                            <h1>{transactions}</h1>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    )
}