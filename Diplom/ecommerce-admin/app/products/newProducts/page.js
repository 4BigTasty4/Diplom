'use client'

import Layout from "@/components/Layout"
import Breadcrumbs from "@/components/Breadcrumbs"
import ProductForm from "@/components/ProductForm"

export default function NewProducts() {
  return (
    <Layout>
      <Breadcrumbs />
      <h1>New Product</h1>
      <ProductForm />
    </Layout>
  )
}
