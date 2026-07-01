'use client'

import { api } from "@/lib/axios"
import { IUser } from "@/proxy"
import { showToast } from "@/components/toast/toast"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"

export default function CreateTransactionPage() {

    const searchParams = useSearchParams()
    const router = useRouter()

    const id_car = Number(
        searchParams.get("id")
    )

    const [quantity, setQuantity] = useState(1)

    const createTransaction = async (
        e: React.FormEvent
    ) => {

        e.preventDefault()

        try {

            const user = JSON.parse(
                localStorage.getItem("user") || "{}"
            ) as IUser

            const res = await api.post(
                '/transaction',
                {
                    id_user: user.id_user,
                    items: [
                        {
                            id_car,
                            quantity
                        }
                    ]
                }
            )

            showToast(
                res.data.message,
                'success'
            )

            router.push(
                '/user/transaction'
            )

        } catch (error: any) {

            showToast(
                error.response?.data?.message ||
                'Transaksi gagal',
                'danger'
            )
        }
    }

    return (
        <div className="container py-4">

            <h2>Beli Mobil</h2>

            <form onSubmit={createTransaction}>

                <div className="mb-3">
                    <label>Jumlah Pembelian</label>

                    <input
                        type="number"
                        min={1}
                        className="form-control"
                        value={quantity}
                        onChange={(e) =>
                            setQuantity(
                                Number(e.target.value)
                            )
                        }
                    />
                </div>

                <button className="btn btn-primary">
                    Beli Sekarang
                </button>

            </form>

        </div>
    )
}