'use client'

import { api } from "@/lib/axios"
import { ITransaction, IUser } from "@/proxy"
import { useEffect, useState } from "react"

export default function UserTransactionPage() {

    const [transactions, setTransactions] = useState<ITransaction[]>([])

    const getData = async () => {

        const user = JSON.parse(
            localStorage.getItem("user") || "{}"
        ) as IUser

        const res = await api.get(
            `/transaction/user/${user.id_user}`
        )

        setTransactions(res.data.data)
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div className="container py-4">

            <h2>Riwayat Transaksi</h2>

            <table className="table table-bordered mt-4">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Total Harga</th>
                        <th>Status</th>
                        <th>Jumlah Item</th>
                    </tr>
                </thead>

                <tbody>

                    {transactions.map(item => (
                        <tr key={item.id}>
                            <td>{item.id}</td>

                            <td>
                                Rp {item.totalPrice.toLocaleString('id-ID')}
                            </td>

                            <td>{item.status}</td>

                            <td>{item.items.length}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    )
}