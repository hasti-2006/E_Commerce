import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '@/hooks/useCart'
import { Button } from '@/components/ui/Button'
import { formatPrice } from '@/utils/formatPrice'
import { cn } from '@/utils/cn'

type Step = 1 | 2 | 3

interface ShippingForm {
  name: string
  email: string
  address: string
  city: string
  pincode: string
}

const STEPS = ['Bag', 'Shipping', 'Payment'] as const

const InputField: React.FC<{
  label: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}> = ({ label, value, onChange, placeholder, type = 'text' }) => (
  <div>
    <label className="block text-[10px] tracking-[0.15em] uppercase text-muted mb-2">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full px-4 py-3 border border-border bg-transparent text-[14px] text-ink focus:border-ink transition-colors outline-none"
    />
  </div>
)

export const CheckoutPage: React.FC = () => {
  const { cartItems, cartTotal, clearCart } = useCart()
  const navigate = useNavigate()

  const [step, setStep] = useState<Step>(1)
  const [shipping, setShipping] = useState<ShippingForm>({
    name: '', email: '', address: '', city: '', pincode: '',
  })
  const [confirmed, setConfirmed] = useState(false)
  const [orderId] = useState(
    `MSN-${Math.random().toString(36).slice(2, 10).toUpperCase()}`
  )

  const shippingCost = cartTotal >= 10000 ? 0 : 299
  const orderTotal = cartTotal + shippingCost
  const shippingFilled = Object.values(shipping).every((v) => v.trim() !== '')

  const updateShipping = (key: keyof ShippingForm) => (v: string) =>
    setShipping((p) => ({ ...p, [key]: v }))

  /* ── Empty cart guard ── */
  if (cartItems.length === 0 && !confirmed) {
    return (
      <div className="pt-16 text-center py-32 px-8">
        <p className="text-[48px] text-border mb-4">∅</p>
        <h2 className="font-serif font-light text-[28px] mb-2">Your bag is empty</h2>
        <p className="text-[14px] text-muted mb-8">Add some pieces before checking out.</p>
        <Button variant="outline" onClick={() => navigate('/shop')}>
          Continue Shopping
        </Button>
      </div>
    )
  }

  /* ── Order confirmed ── */
  if (confirmed) {
    return (
      <div className="pt-16">
        <div className="animate-fade-up max-w-[560px] mx-auto py-20 px-8 text-center">
          <p className="text-[40px] mb-6">✓</p>
          <h2 className="font-serif font-light text-[42px] mb-3">Order Confirmed</h2>
          <p className="text-[14px] text-muted mb-2">Thank you for your order</p>
          <p className="text-[12px] tracking-[0.1em] uppercase text-muted mb-8">
            Order ID: {orderId}
          </p>

          {/* Shipping summary */}
          <div className="border border-border px-8 py-7 mb-8 text-left">
            <p className="text-[10px] tracking-[0.15em] uppercase text-muted mb-4">
              Shipping to
            </p>
            <p className="text-[14px] mb-1">{shipping.name}</p>
            <p className="text-[14px] text-muted mb-1">{shipping.address}</p>
            <p className="text-[14px] text-muted">
              {shipping.city} — {shipping.pincode}
            </p>
          </div>

          <p className="text-[13px] text-muted leading-[1.8] mb-8">
            A confirmation will be sent to{' '}
            <span className="text-ink">{shipping.email}</span>. Your order will
            be dispatched within 2–3 business days.
          </p>

          <Button onClick={() => navigate('/shop')}>Continue Shopping</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-16">
      <div className="max-w-[1100px] mx-auto px-4 md:px-8 py-8 md:py-12 pb-12 md:pb-20">

        <h1 className="animate-fade-up font-serif font-light text-[32px] md:text-[42px] mb-8 md:mb-12">
          Checkout
        </h1>

        {/* Step indicator */}
        <div className="flex items-center mb-10 md:mb-14 gap-0">
          {STEPS.map((label, i) => {
            const stepNum = (i + 1) as Step
            const isPast    = step > stepNum
            const isCurrent = step === stepNum
            return (
              <div key={label} className="flex items-center">
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full border flex items-center justify-center text-[11px] transition-all duration-300',
                      isPast    ? 'border-ink bg-ink text-white' : '',
                      isCurrent ? 'border-ink bg-transparent text-ink' : '',
                      !isPast && !isCurrent ? 'border-border text-muted' : ''
                    )}
                  >
                    {isPast ? '✓' : stepNum}
                  </div>
                  <span
                    className={cn(
                      'text-[11px] tracking-[0.12em] uppercase',
                      isCurrent ? 'text-ink' : 'text-muted'
                    )}
                  >
                    {label}
                  </span>
                </div>
                {i < 2 && (
                  <div
                    className={cn(
                      'w-14 h-px mx-4 transition-colors duration-300',
                      isPast ? 'bg-ink' : 'bg-border'
                    )}
                  />
                )}
              </div>
            )
          })}
        </div>

        {/* Main layout */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_380px] gap-8 md:gap-16">

          {/* Left panel */}
          <div>

            {/* Step 1 — Bag review */}
            {step === 1 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-[26px] mb-7">Your Bag</h3>
                {cartItems.map((item, i) => (
                  <div
                    key={`${item._id}-${item.size}`}
                    className="animate-fade-up flex gap-5 pb-6 mb-6 border-b border-border"
                    style={{ animationDelay: `${i * 0.05}s` }}
                  >
                    <div className="img-hover w-20 md:w-24 h-[100px] md:h-[120px] flex-shrink-0 overflow-hidden">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-[15px] mb-1">{item.name}</p>
                      <p className="text-[12px] text-muted mb-1">
                        {item.color} · Size {item.size}
                      </p>
                      <p className="text-[12px] text-muted mb-2">Qty: {item.qty}</p>
                      <p className="price text-[17px]">
                        {formatPrice(item.price * item.qty)}
                      </p>
                    </div>
                  </div>
                ))}
                <Button onClick={() => setStep(2)} className="mt-4">
                  Continue to Shipping
                </Button>
              </div>
            )}

            {/* Step 2 — Shipping */}
            {step === 2 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-[26px] mb-7">Shipping Address</h3>
                <div className="flex flex-col gap-4 mb-8">
                  <InputField
                    label="Full Name"
                    value={shipping.name}
                    onChange={updateShipping('name')}
                    placeholder="Your full name"
                  />
                  <InputField
                    label="Email Address"
                    type="email"
                    value={shipping.email}
                    onChange={updateShipping('email')}
                    placeholder="you@example.com"
                  />
                  <InputField
                    label="Street Address"
                    value={shipping.address}
                    onChange={updateShipping('address')}
                    placeholder="123 Main Street, Apt 4B"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <InputField
                      label="City"
                      value={shipping.city}
                      onChange={updateShipping('city')}
                      placeholder="Mumbai"
                    />
                    <InputField
                      label="PIN Code"
                      value={shipping.pincode}
                      onChange={updateShipping('pincode')}
                      placeholder="400001"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                  <Button
                    onClick={() => setStep(3)}
                    disabled={!shippingFilled}
                  >
                    Continue to Payment
                  </Button>
                </div>
              </div>
            )}

            {/* Step 3 — Payment */}
            {step === 3 && (
              <div className="animate-fade-in">
                <h3 className="font-serif text-[26px] mb-7">Payment</h3>

                {/* Demo notice */}
                <div className="border border-border bg-[#f5f4f1] px-6 py-5 mb-6">
                  <p className="text-[10px] tracking-[0.15em] uppercase text-muted mb-2">
                    Demo Mode
                  </p>
                  <p className="text-[13px] text-muted leading-[1.8]">
                    This is a demonstration. In production, integrate with
                    Razorpay, Stripe, or your preferred payment gateway.
                  </p>
                </div>

                <div className="flex flex-col gap-4 mb-8">
                  <InputField
                    label="Card Number"
                    value=""
                    onChange={() => {}}
                    placeholder="4242 4242 4242 4242"
                  />
                  <InputField
                    label="Name on Card"
                    value=""
                    onChange={() => {}}
                    placeholder="Your Name"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <InputField
                      label="Expiry"
                      value=""
                      onChange={() => {}}
                      placeholder="MM / YY"
                    />
                    <InputField
                      label="CVV"
                      value=""
                      onChange={() => {}}
                      placeholder="•••"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                  <Button
                    onClick={() => {
                      clearCart()
                      setConfirmed(true)
                    }}
                  >
                    Place Order · {formatPrice(orderTotal)}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right — Order summary */}
          <div>
            <div className="border border-border px-4 md:px-6 py-5 md:py-7 sticky top-[88px]">
              <h3 className="font-serif text-[22px] mb-6">Order Summary</h3>

              {cartItems.map((item) => (
                <div
                  key={`${item._id}-${item.size}`}
                  className="flex justify-between mb-3"
                >
                  <div>
                    <p className="text-[13px]">{item.name}</p>
                    <p className="text-[11px] text-muted">
                      Size {item.size} · Qty {item.qty}
                    </p>
                  </div>
                  <p className="price text-[14px]">
                    {formatPrice(item.price * item.qty)}
                  </p>
                </div>
              ))}

              <div className="border-t border-border mt-4 pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-[13px] text-muted">Subtotal</span>
                  <span className="price text-[15px]">{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between pb-4 border-b border-border">
                  <span className="text-[13px] text-muted">Shipping</span>
                  <span
                    className={cn(
                      'text-[13px]',
                      shippingCost === 0 ? 'text-green-600' : 'text-ink'
                    )}
                  >
                    {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-[11px] tracking-[0.12em] uppercase">Total</span>
                  <span className="price text-[20px]">{formatPrice(orderTotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
