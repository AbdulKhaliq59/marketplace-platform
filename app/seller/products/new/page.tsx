"use client"

import { ProductForm } from "@/components/seller/product-form"
import { useRouter } from "next/navigation"

export default function NewProductPage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push("/seller/products")
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Add New Product</h1>
        <p className="text-muted-foreground">Create a new product for your store</p>
      </div>

      <ProductForm onSuccess={handleSuccess} onCancel={handleCancel} />
    </div>
  )
}
