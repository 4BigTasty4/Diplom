'use client'

import { useSession } from "next-auth/react"
import Image from "next/image"
import Layout from "@/components/Layout"

export default function Home() {
  const { data: session } = useSession()
  return (
    <Layout>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="mb-2">Welcome back</h1>
          <p className="text-gray-600 text-sm">
            Hello, <span className="font-semibold text-gray-800">{session?.user?.name}</span>
          </p>
        </div>
        {session?.user?.image && (
          <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-200">
            <Image 
              src={session?.user?.image} 
              alt="" 
              width={32} 
              height={32} 
              className="w-8 h-8 rounded-full"
              unoptimized
            />
            <span className="text-sm font-medium text-gray-700">
              {session?.user?.name}
            </span>
          </div>
        )}
      </div>
    </Layout>
  )
} 
