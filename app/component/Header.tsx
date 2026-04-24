"use client"

import { signOut } from "next-auth/react"

export default function Header() {
  return (
    <header className="w-full border-b-3 border-black-200 px-6 py-3 flex items-center">
      <button
        onClick={() => signOut({ callbackUrl: "/" })}
        className="text-orange-500 font-semibold text-4xl"
      >
        OAuth App
      </button>
    </header>
  )
}