import { LayoutDashboard, Car, Tag, Truck, ShoppingCart } from "lucide-react";

export const adminMenu = [
    { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/admin/car", icon: Car, label: "Mobil" },
    { to: "/admin/kategori", icon: Tag, label: "Kategori" },
    { to: "/admin/supplier", icon: Truck, label: "Supplier" },
    { to: "/admin/transaction", icon: ShoppingCart, label: "Transaksi" },
];

export type IMenu = typeof adminMenu