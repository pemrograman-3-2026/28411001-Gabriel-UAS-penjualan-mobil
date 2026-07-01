'use client'

import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { ICategory } from "@/proxy"
import { showToast } from "@/components/toast/toast"

export default function KategoriPage() {

    const [categories, setCategories] = useState<ICategory[]>([])
    const [name, setName] = useState('')

    const getData = async () => {
        try {
            const res = await api.get('/kategori')
            setCategories(res.data.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const createKategori = async (e: React.FormEvent) => {
        e.preventDefault()

        try {
            const res = await api.post('/kategori', {
                name
            })

            showToast(res.data.message, 'success')
            setName('')
            getData()

        } catch (error: any) {
            showToast(
                error.response?.data?.message || 'Gagal menambah kategori',
                'danger'
            )
        }
    }

    const deleteKategori = async (id: number) => {
        if (!confirm("Hapus kategori ini?")) return

        try {
            const res = await api.delete(`/kategori/${id}`)

            showToast(res.data.message, 'success')
            getData()

        } catch (error: any) {
            showToast(
                error.response?.data?.message || 'Gagal menghapus kategori',
                'danger'
            )
        }
    }

    return (
        <div>

            <h3>Data Kategori</h3>

            <form onSubmit={createKategori} className="mb-4">
                <div className="row">
                    <div className="col-md-10">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Nama kategori"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="col-md-2">
                        <button className="btn btn-primary w-100">
                            Tambah
                        </button>
                    </div>
                </div>
            </form>

            <table className="table table-bordered">
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Nama</th>
                        <th>Aksi</th>
                    </tr>
                </thead>

                <tbody>
                    {categories.map((item, index) => (
                        <tr key={item.id}>
                            <td>{index + 1}</td>
                            <td>{item.name}</td>
                            <td>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => deleteKategori(item.id)}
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