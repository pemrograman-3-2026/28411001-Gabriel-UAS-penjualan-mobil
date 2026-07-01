'use client'
import { userMenu } from "@/components/layouts/menu/user.menu"
import Navbar from "@/components/layouts/Navbar"
import Sidebar from "@/components/layouts/Sidebar"
import React, { useState } from "react"

export default function UserLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="d-flex">
      <Sidebar isOpen={sidebarOpen} listMenu={userMenu} collapsed={collapsed} onClose={() => setSidebarOpen(false)} />
      <div className="flex-grow-1 d-flex flex-column">
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} onToggleCollapse={() => setCollapsed(!collapsed)} />
        <main className="p-4 bg-light min-vh-100">{children}</main>
      </div>
    </div>
  )
}