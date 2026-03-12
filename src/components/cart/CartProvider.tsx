'use client'

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from 'react'
import * as medusa from '@/lib/medusa'

interface CartCtx {
  cart: any | null
  cartId: string | null
  itemCount: number
  isOpen: boolean
  loading: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (variantId: string, qty?: number) => Promise<void>
  updateItem: (itemId: string, qty: number) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
}

const CartContext = createContext<CartCtx>({} as CartCtx)

function getStoredCartId(): string | null {
  try {
    return localStorage.getItem('cah_cart_id')
  } catch {
    return null
  }
}
function storeCartId(id: string) {
  try {
    localStorage.setItem('cah_cart_id', id)
  } catch {}
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<any | null>(null)
  const [cartId, setCartId] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const itemCount: number =
    cart?.items?.reduce((acc: number, i: any) => acc + i.quantity, 0) ?? 0

  useEffect(() => {
    const init = async () => {
      const stored = getStoredCartId()
      if (stored) {
        try {
          const { cart: c } = await medusa.getCart(stored)
          setCart(c)
          setCartId(stored)
          return
        } catch {
          // cart expired, create new
        }
      }
      try {
        const { cart: c } = await medusa.createCart()
        storeCartId(c.id)
        setCart(c)
        setCartId(c.id)
      } catch (e) {
        console.error('Cart init failed', e)
      }
    }
    init()
  }, [])

  const addItem = useCallback(
    async (variantId: string, qty = 1) => {
      if (!cartId) return
      setLoading(true)
      try {
        const { cart: c } = await medusa.addToCart(cartId, variantId, qty)
        setCart(c)
        setIsOpen(true)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    },
    [cartId]
  )

  const updateItem = useCallback(
    async (itemId: string, qty: number) => {
      if (!cartId) return
      setLoading(true)
      try {
        const { cart: c } = await medusa.updateCartItem(cartId, itemId, qty)
        setCart(c)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    },
    [cartId]
  )

  const removeItem = useCallback(
    async (itemId: string) => {
      if (!cartId) return
      setLoading(true)
      try {
        const { cart: c } = await medusa.deleteCartItem(cartId, itemId)
        setCart(c)
      } catch (e) {
        console.error(e)
      } finally {
        setLoading(false)
      }
    },
    [cartId]
  )

  return (
    <CartContext.Provider
      value={{
        cart,
        cartId,
        itemCount,
        isOpen,
        loading,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        updateItem,
        removeItem,
      }}
    >
      {children}
      {isOpen && <CartDrawer />}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)

/* ─── Cart Drawer ─────────────────────────────────────── */
function CartDrawer() {
  const { cart, closeCart, updateItem, removeItem, loading } = useCart()
  const total = cart?.total ? (cart.total / 100).toFixed(2) : '0.00'

  return (
    <>
      {/* Overlay */}
      <div
        className="cart-overlay fixed inset-0 z-40 bg-black/60"
        onClick={closeCart}
      />

      {/* Drawer */}
      <div className="cart-drawer fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-gray-800 bg-black">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-800 px-6 py-5">
          <h2 className="text-sm font-bold uppercase tracking-widest">
            Your Cart
          </h2>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="text-2xl leading-none text-white hover:opacity-60"
          >
            &times;
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {!cart?.items?.length ? (
            <p className="text-sm text-gray-500">Your cart is empty.</p>
          ) : (
            <ul className="space-y-6">
              {cart.items.map((item: any) => (
                <li key={item.id} className="flex gap-4">
                  {item.thumbnail && (
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-16 w-16 object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-bold">{item.title}</p>
                    <p className="mt-1 text-xs text-gray-400">
                      ${(item.unit_price / 100).toFixed(2)}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <button
                        disabled={loading}
                        onClick={() =>
                          item.quantity > 1
                            ? updateItem(item.id, item.quantity - 1)
                            : removeItem(item.id)
                        }
                        className="flex h-6 w-6 items-center justify-center border border-gray-600 text-sm hover:bg-gray-800 disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="text-sm">{item.quantity}</span>
                      <button
                        disabled={loading}
                        onClick={() => updateItem(item.id, item.quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center border border-gray-600 text-sm hover:bg-gray-800 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    disabled={loading}
                    className="mt-1 text-xs text-gray-500 hover:text-white"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart?.items?.length > 0 && (
          <div className="border-t border-gray-800 px-6 py-6">
            <div className="mb-5 flex justify-between text-sm">
              <span className="uppercase tracking-widest">Total</span>
              <span className="font-bold">${total}</span>
            </div>
            <a
              href="/checkout"
              className="block w-full bg-white py-3 text-center text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200"
            >
              Checkout
            </a>
          </div>
        )}
      </div>
    </>
  )
}
