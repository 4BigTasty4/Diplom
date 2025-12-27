'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import ConfirmModal from "@/components/ConfirmModal"
import LoadingSpinner from "@/components/LoadingSpinner"
import EmptyState from "@/components/EmptyState"
import Link from "next/link"
import { useState, useEffect } from "react"
import axios from "axios"

export default function Products() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [deletingId, setDeletingId] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [productToDelete, setProductToDelete] = useState(null)

  useEffect(() => {
    loadProducts()
  }, [])

  function loadProducts() {
    setLoading(true)
    axios.get('/api/products').then(response => {
      setProducts(response.data || [])
    }).catch(error => {
      console.error('Error fetching products:', error)
    }).finally(() => {
      setLoading(false)
    })
  }

  function handleDeleteClick(id, title) {
    setProductToDelete({ id, title })
    setModalOpen(true)
  }

  async function handleDeleteConfirm() {
    if (!productToDelete) return
    
    setDeletingId(productToDelete.id)
    try {
      await axios.delete('/api/products?id=' + productToDelete.id)
      loadProducts()
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Error deleting product')
    } finally {
      setDeletingId(null)
      setProductToDelete(null)
    }
  }

  return (
    <Layout>
      <Breadcrumbs />
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <h1>Products</h1>
        <Link 
          className="btn-primary inline-flex items-center gap-2 w-full sm:w-auto justify-center" 
          href="/products/newProducts"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add New Product
        </Link>
      </div>
      
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner text="Loading products..." />
        </div>
      ) : products.length === 0 ? (
        <EmptyState
          title="No products"
          description="Create your first product to start managing your product catalog."
          action={() => window.location.href = '/products/newProducts'}
          actionLabel="Create product"
          icon={
            <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
            </svg>
          }
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="basic">
            <thead>
              <tr>
                <td>Product Name</td>
                <td className="w-32 sm:w-auto">Actions</td>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product._id}>
                  <td className="font-medium">{product.title}</td>
                  <td>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <Link 
                        href={"/products/editProducts/" + product._id} 
                        className="bg-gray-600 text-white text-sm py-2 px-3 sm:px-4 rounded-lg inline-flex gap-1.5 items-center justify-center hover:bg-gray-700 transition-all duration-200 shadow-sm hover:shadow"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
                        </svg>
                        <span className="hidden sm:inline">Edit</span>
                      </Link>
                      <button 
                        onClick={() => handleDeleteClick(product._id, product.title)}
                        disabled={deletingId === product._id}
                        className="bg-gray-500 text-white text-sm py-2 px-3 sm:px-4 rounded-lg inline-flex gap-1.5 items-center justify-center hover:bg-gray-600 transition-all duration-200 shadow-sm hover:shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {deletingId === product._id ? (
                          <>
                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span className="hidden sm:inline">Deleting...</span>
                          </>
                        ) : (
                          <>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                              <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                            </svg>
                            <span className="hidden sm:inline">Delete</span>
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setProductToDelete(null)
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete product?"
        message={`Are you sure you want to delete the product "${productToDelete?.title}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </Layout>
  )
}

