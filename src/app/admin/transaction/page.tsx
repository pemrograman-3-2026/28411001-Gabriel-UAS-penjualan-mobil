'use client'

import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { ITransaction } from "@/proxy"

export default function TransactionPage() {

    const [transactions, setTransactions] = useState<ITransaction[]>([])

    const getData = async () => {
        const res = await api.get('/transaction')
        setTransactions(res.data.data)
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>

            <h3>Data Transaksi</h3>

            <table className="table table-bordered">

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>User</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Jumlah Item</th>
                    </tr>
                </thead>

                <tbody>

                    {transactions.map(transaction => (
                        <tr key={transaction.id}>
                            <td>{transaction.id}</td>
                            <td>{transaction.user?.username}</td>
                            <td>
                                Rp {transaction.totalPrice.toLocaleString('id-ID')}
                            </td>
                            <td>{transaction.status}</td>
                            <td>{transaction.items.length}</td>
                        </tr>
                    ))}

                </tbody>

            </table>

        </div>
    )
}