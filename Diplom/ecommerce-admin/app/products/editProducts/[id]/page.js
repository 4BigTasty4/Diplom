'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import LoadingSpinner from "@/components/LoadingSpinner"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"
import axios from "axios"
import ProductForm from "@/components/ProductForm"

export default function EditProductPage() {
  const[productInfo, setProductInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const params = useParams()
  const { id } = params

  useEffect(() => {
    if (!id) {
      return
    }
    setLoading(true)
    axios.get('/api/products?id=' + id).then(response => {
      setProductInfo(response.data)
    }).catch(error => {
      console.error('Error fetching product:', error)
    }).finally(() => {
      setLoading(false)
    })
  }, [id])

  return (
    <Layout>
      <Breadcrumbs />
      <h1>Edit Product</h1>
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <LoadingSpinner text="Loading product..." />
        </div>
      ) : productInfo ? (
        <ProductForm {...productInfo} />
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-600">Product not found</p>
        </div>
      )}
    </Layout>
  )
}