import { NextRequest, NextResponse } from "next/server";

export type IRole = 'admin' | 'user'

export interface IUser {
    id_user: number
    username: string
    no_telp?: string
    role: IRole
}

export default function middleware(request: NextRequest) {

    const userCookie = request.cookies.get("user")?.value
    const { pathname } = request.nextUrl

    const toUserPage = pathname.startsWith("/user")
    const toAdminPage = pathname.startsWith("/admin")

    const needSession = toUserPage || toAdminPage

    if (needSession) {

        if (!userCookie) {
            return NextResponse.redirect(
                new URL("/", request.url)
            )
        }

        const user = JSON.parse(userCookie) as IUser

        if (toAdminPage && user.role !== "admin") {
            return NextResponse.redirect(
                new URL("/", request.url)
            )
        }

        if (toUserPage && user.role !== "user") {
            return NextResponse.redirect(
                new URL("/", request.url)
            )
        }
    }

    return NextResponse.next()
}

export interface ICategory {
    id: number
    name: string
}

export interface ISupplier {
    id: number
    name: string
    city: string
    phone: string
}

export interface ICar {
    id: number
    name: string
    brand: string
    price: number
    year: number
    color: string
    stock: number

    id_kategori: number
    id_supplier: number

    category: ICategory
    supplier: ISupplier
}

export interface ITransactionItem {
    id: number
    id_car: number
    quantity: number
    price: number
    subtotal: number

    car: ICar
}

export interface ITransaction {
    id: number
    id_user: number
    totalPrice: number
    status: string

    user?: IUser

    items: ITransactionItem[]
}