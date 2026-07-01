'use client'

import { api } from "@/lib/axios"
import { IUser } from "@/proxy"
import { useSearchParams, useRouter } from "next/navigation"

export default function CreateTransactionPage() {

    const params = useSearchParams()
    const router = useRouter()

    const id_car = Number(params.get("id"))

    const buyNow = async () => {
        const user = JSON.parse(
            localStorage.getItem("user") || "{}"
        ) as IUser

        await api.post('/transaction', {
            id_user: user.id_user,
            items: [
                {
                    id_car,
                    quantity: 1
                }
            ]
        })

        alert("Pembelian berhasil")
        router.push('/user/transaction')
    }

    return (
        <div className="container py-5">
            <h2>Konfirmasi Pembelian</h2>

            <button
                className="btn btn-success mt-3"
                onClick={buyNow}
            >
                Beli Sekarang
            </button>
        </div>
    )
}