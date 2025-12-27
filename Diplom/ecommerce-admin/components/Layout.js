'use client'

import { useState } from "react"
import { useSession, signIn } from "next-auth/react"
import Nav from "@/components/Nav"

export default function Layout({ children }) {
  const { data: session, status } = useSession()
  const [showNav, setShowNav] = useState(false)

  if (status === "loading") {
    return (
      <div className="bg-gray-600 w-screen h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-gray-400 border-t-white rounded-full animate-spin"></div>
          <div className="text-white text-sm font-medium">Loading...</div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="bg-bgGray w-screen h-screen flex items-center justify-center">
        <div className="text-center w-full max-w-sm px-4">
          <div className="bg-white rounded-2xl shadow-medium p-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome</h1>
            <p className="text-gray-600 mb-6 text-sm">Sign in to access the admin panel</p>
            <button 
              onClick={() => signIn('google')} 
              className="w-full bg-gray-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Sign in with Google
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-bgGray min-h-screen">
      <button 
        onClick={() => setShowNav(!showNav)}
        className={`md:hidden fixed top-4 left-4 z-50 p-2.5 bg-white rounded-lg shadow-medium hover:shadow-lg transition-all ${showNav ? 'hidden' : 'block'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-700">
          <path fillRule="evenodd" d="M3 6.75A.75.75 0 0 1 3.75 6h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 6.75ZM3 12a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75A.75.75 0 0 1 3 12Zm0 5.25a.75.75 0 0 1 .75-.75h16.5a.75.75 0 0 1 0 1.5H3.75a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
        </svg>
      </button>
      <div className="flex">
        <Nav showNav={showNav} setShowNav={setShowNav} />
        <main className="bg-white flex-grow mt-4 md:mt-6 mb-4 md:mb-6 mr-2 md:mr-4 lg:mr-6 rounded-xl shadow-soft p-4 sm:p-6 md:p-8 w-full md:w-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
