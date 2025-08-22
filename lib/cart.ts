"use client"

import { useState, useEffect } from "react"

export interface CartItem {
  productId: string
  productName: string
  price: number
  quantity: number
  image: string
  sellerId: string
  sellerName: string
  maxStock: number
}

export interface Cart {
  items: CartItem[]
  total: number
  itemCount: number
}

// Simple cart management
let cart: Cart = {
  items: [],
  total: 0,
  itemCount: 0,
}

const updateCartTotals = () => {
  cart.total = cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  cart.itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0)
}

export const cartService = {
  getCart: (): Cart => {
    // Try to restore from localStorage
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("cart")
      if (stored) {
        cart = JSON.parse(stored)
      }
    }
    return cart
  },

  addItem: (
    productId: string,
    productName: string,
    price: number,
    image: string,
    sellerId: string,
    sellerName: string,
    maxStock: number,
  ): void => {
    const existingItem = cart.items.find((item) => item.productId === productId)

    if (existingItem) {
      if (existingItem.quantity < maxStock) {
        existingItem.quantity += 1
      }
    } else {
      cart.items.push({
        productId,
        productName,
        price,
        quantity: 1,
        image,
        sellerId,
        sellerName,
        maxStock,
      })
    }

    updateCartTotals()
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  },

  updateQuantity: (productId: string, quantity: number): void => {
    const item = cart.items.find((item) => item.productId === productId)
    if (item) {
      if (quantity <= 0) {
        cart.items = cart.items.filter((item) => item.productId !== productId)
      } else if (quantity <= item.maxStock) {
        item.quantity = quantity
      }
    }

    updateCartTotals()
    if (typeof window !== "undefined") {
      localStorage.setItem("cart", JSON.stringify(cart))
    }
  },

  removeItem: (productId: string): void => {
    cart.items = cart.items.filter((item) => item.productId !== productId)
    updateCartTotals()
    if (typeof window !== "undefined") {
      localStorage.removeItem("cart")
    }
  },

  clearCart: (): void => {
    cart = { items: [], total: 0, itemCount: 0 }
    if (typeof window !== "undefined") {
      localStorage.removeItem("cart")
    }
  },
}

export function useCart() {
  const [cartState, setCartState] = useState<Cart>({ items: [], total: 0, itemCount: 0 })

  useEffect(() => {
    // Initialize cart from localStorage on mount
    const currentCart = cartService.getCart()
    setCartState(currentCart)
  }, [])

  const addItem = (item: {
    id: string
    name: string
    price: number
    image: string
    sellerId: string
    sellerName: string
    maxStock?: number
  }) => {
    cartService.addItem(
      item.id,
      item.name,
      item.price,
      item.image,
      item.sellerId,
      item.sellerName,
      item.maxStock || 100,
    )
    const updatedCart = cartService.getCart()
    setCartState(updatedCart)
  }

  const updateQuantity = (productId: string, quantity: number) => {
    cartService.updateQuantity(productId, quantity)
    const updatedCart = cartService.getCart()
    setCartState(updatedCart)
  }

  const removeItem = (productId: string) => {
    cartService.removeItem(productId)
    const updatedCart = cartService.getCart()
    setCartState(updatedCart)
  }

  const clearCart = () => {
    cartService.clearCart()
    setCartState({ items: [], total: 0, itemCount: 0 })
  }

  return {
    cart: cartState,
    items: cartState.items,
    total: cartState.total,
    itemCount: cartState.itemCount,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }
}
