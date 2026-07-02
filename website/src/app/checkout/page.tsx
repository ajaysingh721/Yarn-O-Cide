'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { CheckCircle2, ChevronRight, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import Navbar from '@/components/ui/Navbar';
import CartDrawer from '@/components/ui/CartDrawer';
import { useCartStore } from '@/stores/cart-store';
import { formatPrice } from '@/lib/utils';
import type { PaymentMethod } from '@/types';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, shipping, total, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');

  const [orderError, setOrderError] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
  });
  
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [deliveryEstimate, setDeliveryEstimate] = useState<string>('');

  if (!mounted) return null;
  
  
  // If cart is empty and we're on step 1 or 2, redirect or show message
  if (items.length === 0 && step !== 3) {
    return (
      <div className="min-h-screen flex flex-col bg-obsidian">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
          <div className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">🧶</span>
          </div>
          <h1 className="text-2xl font-heading font-bold text-white mb-4">Your Cart is Empty</h1>
          <p className="text-text-secondary mb-8 max-w-md">
            Looks like you haven't added any killer threads to your cart yet.
          </p>
          <Link href="/shop" className="btn-primary">
            Explore the Collection
          </Link>
        </div>
      </div>
    );
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'pincode' && value.length === 6) {
      fetch(`/api/delivery?pincode=${value}`)
        .then(r => r.json())
        .then(data => {
          if (data.estimatedDeliveryDate) {
            const date = new Date(data.estimatedDeliveryDate);
            setDeliveryEstimate(date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }));
          }
        })
        .catch(() => {
          // If delivery API fails, silently skip the estimate
          setDeliveryEstimate('');
        });
    }
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items,
          shippingAddress: {
            fullName: formData.fullName,
            line1: formData.line1,
            line2: formData.line2,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            phone: formData.phone,
          },
          paymentMethod,
          customerEmail: formData.email,
          customerPhone: formData.phone,
        }),
      });
      
      const data = await response.json();

      if (!response.ok) {
        setOrderError(data.error || 'Order placement failed. Please try again.');
        return;
      }

      if (data.success) {
        setOrderId(data.order.id);
        clearCart();
        setStep(3);
      }
    } catch (error) {
      console.error('Checkout failed', error);
      setOrderError('Something went wrong. Please check your connection and try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-obsidian text-white flex flex-col">
      <Navbar />
      <CartDrawer />
      
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Progress Bar */}
        <div className="mb-8 md:mb-12">
          <div className="flex items-center justify-center max-w-2xl mx-auto">
            <div className={`flex flex-col items-center ${step >= 1 ? 'text-neon-pink' : 'text-text-muted'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${step >= 1 ? 'bg-neon-pink text-white' : 'bg-surface text-text-muted'}`}>
                {step > 1 ? <CheckCircle2 size={16} /> : '1'}
              </div>
              <span className="text-xs uppercase tracking-wider font-bold">Shipping</span>
            </div>
            
            <div className={`flex-1 h-1 mx-4 rounded-full ${step >= 2 ? 'bg-neon-pink' : 'bg-surface'}`} />
            
            <div className={`flex flex-col items-center ${step >= 2 ? 'text-neon-pink' : 'text-text-muted'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${step >= 2 ? 'bg-neon-pink text-white' : 'bg-surface text-text-muted'}`}>
                {step > 2 ? <CheckCircle2 size={16} /> : '2'}
              </div>
              <span className="text-xs uppercase tracking-wider font-bold">Payment</span>
            </div>
            
            <div className={`flex-1 h-1 mx-4 rounded-full ${step >= 3 ? 'bg-neon-pink' : 'bg-surface'}`} />
            
            <div className={`flex flex-col items-center ${step >= 3 ? 'text-neon-pink' : 'text-text-muted'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mb-2 ${step >= 3 ? 'bg-neon-pink text-white' : 'bg-surface text-text-muted'}`}>
                3
              </div>
              <span className="text-xs uppercase tracking-wider font-bold">Done</span>
            </div>
          </div>
        </div>

        {step === 3 ? (
          /* Step 3: Success */
          <div className="max-w-2xl mx-auto text-center py-12">
            <div className="w-24 h-24 bg-success/20 text-success rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h1 className="text-3xl font-heading font-bold mb-4">Order Confirmed!</h1>
            <p className="text-text-secondary mb-2">
              Hell yeah! Your order <span className="text-white font-bold">{orderId}</span> has been placed.
            </p>
            <p className="text-text-secondary mb-8">
              We've sent a confirmation email to {formData.email}.
            </p>
            
            <div className="card p-6 mb-8 text-left max-w-md mx-auto">
              <h3 className="font-heading font-bold mb-4 border-b border-border pb-2">What's Next?</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm">
                  <div className="text-neon-pink shrink-0">🧶</div>
                  <p><span className="text-white font-semibold">Artisan Assignment:</span> We're assigning your piece to one of our master crocheters.</p>
                </li>
                <li className="flex gap-3 text-sm">
                  <div className="text-neon-pink shrink-0">🚚</div>
                  <p><span className="text-white font-semibold">Shipping:</span> We'll email you a tracking link as soon as it ships.</p>
                </li>
              </ul>
            </div>
            
            <Link href="/shop" className="btn-primary inline-flex items-center gap-2">
              Continue Shopping <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          /* Steps 1 & 2: Grid Layout */
          <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
            {/* Left Column: Form */}
            <div className="flex-1 order-2 lg:order-1">
              {step === 1 && (
                <div className="card p-6 md:p-8">
                  <h2 className="text-2xl font-heading font-bold mb-6">Shipping Details</h2>
                  <form onSubmit={handleContinueToPayment} className="space-y-6">
                    <div className="space-y-4">
                      <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Contact Info</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm mb-1">Full Name</label>
                          <input required type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} className="input-field" placeholder="Priya Sharma" />
                        </div>
                        <div>
                          <label className="block text-sm mb-1">Phone Number</label>
                          <input required type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="input-field" placeholder="98765 43210" />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm mb-1">Email Address</label>
                          <input required type="email" name="email" value={formData.email} onChange={handleInputChange} className="input-field" placeholder="priya@example.com" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4 pt-4 border-t border-border">
                      <h3 className="text-sm font-bold text-text-secondary uppercase tracking-wider">Delivery Address</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="sm:col-span-2">
                          <label className="block text-sm mb-1">Address Line 1</label>
                          <input required type="text" name="line1" value={formData.line1} onChange={handleInputChange} className="input-field" placeholder="House/Flat No., Building Name" />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm mb-1">Address Line 2 (Optional)</label>
                          <input type="text" name="line2" value={formData.line2} onChange={handleInputChange} className="input-field" placeholder="Street, Area, Landmark" />
                        </div>
                        <div>
                          <label className="block text-sm mb-1">PIN Code</label>
                          <input required type="text" name="pincode" maxLength={6} value={formData.pincode} onChange={handleInputChange} className="input-field" placeholder="400001" />
                        </div>
                        <div>
                          <label className="block text-sm mb-1">City</label>
                          <input required type="text" name="city" value={formData.city} onChange={handleInputChange} className="input-field" placeholder="Mumbai" />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="block text-sm mb-1">State</label>
                          <input required type="text" name="state" value={formData.state} onChange={handleInputChange} className="input-field" placeholder="Maharashtra" />
                        </div>
                      </div>
                    </div>
                    
                    {deliveryEstimate && (
                      <div className="bg-surface-hover p-4 rounded-lg flex items-start gap-3">
                        <span className="text-neon-pink">🚚</span>
                        <div>
                          <p className="text-sm text-white font-medium">Estimated Delivery</p>
                          <p className="text-xs text-text-secondary">{deliveryEstimate}</p>
                        </div>
                      </div>
                    )}
                    
                    <button type="submit" className="btn-primary w-full flex justify-center items-center gap-2">
                      Continue to Payment <ChevronRight size={18} />
                    </button>
                  </form>
                </div>
              )}
              
              {step === 2 && (
                <div className="space-y-6">
                  {/* Summary of Shipping */}
                  <div className="card p-4 flex justify-between items-center">
                    <div>
                      <p className="text-sm text-text-secondary mb-1">Shipping to:</p>
                      <p className="text-sm text-white">{formData.fullName}, {formData.line1}, {formData.city} - {formData.pincode}</p>
                    </div>
                    <button onClick={() => setStep(1)} className="text-neon-pink text-sm font-semibold hover:underline">
                      Edit
                    </button>
                  </div>
                  
                  {/* Payment Methods */}
                  <div className="card p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-6">
                      <Lock size={20} className="text-gold" />
                      <h2 className="text-2xl font-heading font-bold">Secure Payment</h2>
                    </div>
                    
                    <div className="space-y-4">
                      {/* UPI */}
                      <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'upi' ? 'border-neon-pink bg-neon-pink/5' : 'border-border bg-obsidian-light hover:border-border-light'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-neon-pink w-4 h-4" />
                            <span className="font-semibold">UPI (GPay, PhonePe, Paytm)</span>
                          </div>
                          <div className="text-xs bg-surface px-2 py-1 rounded text-text-secondary">Instant</div>
                        </div>
                        {paymentMethod === 'upi' && (
                          <div className="mt-4 pl-7 text-sm text-text-secondary">
                            You will be redirected to your UPI app to complete the payment securely.
                          </div>
                        )}
                      </label>
                      
                      {/* Card */}
                      <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'credit-card' ? 'border-neon-pink bg-neon-pink/5' : 'border-border bg-obsidian-light hover:border-border-light'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <input type="radio" name="payment" checked={paymentMethod === 'credit-card'} onChange={() => setPaymentMethod('credit-card')} className="accent-neon-pink w-4 h-4" />
                            <span className="font-semibold">Credit / Debit Card</span>
                          </div>
                        </div>
                        {paymentMethod === 'credit-card' && (
                          <div className="mt-4 space-y-4 pl-7">
                            <input type="text" placeholder="Card Number" className="input-field" />
                            <div className="grid grid-cols-2 gap-4">
                              <input type="text" placeholder="MM/YY" className="input-field" />
                              <input type="text" placeholder="CVV" className="input-field" />
                            </div>
                            <input type="text" placeholder="Name on Card" className="input-field" />
                          </div>
                        )}
                      </label>
                      
                      {/* COD */}
                      <label className={`block border rounded-lg p-4 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-neon-pink bg-neon-pink/5' : 'border-border bg-obsidian-light hover:border-border-light'}`}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-neon-pink w-4 h-4" />
                            <span className="font-semibold">Cash on Delivery</span>
                          </div>
                        </div>
                      </label>
                    </div>
                    
                    <div className="mt-8">
                      {orderError && (
                        <p className="text-red-400 text-sm mb-4 p-3 bg-red-900/20 rounded-lg border border-red-500/30">
                          {orderError}
                        </p>
                      )}
                      <button 
                        onClick={() => { setOrderError(''); handlePlaceOrder(); }} 
                        disabled={isProcessing}
                        className="btn-primary w-full flex justify-center items-center gap-2 py-4 text-lg shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                      >
                        {isProcessing ? (
                          <span className="animate-pulse">Processing...</span>
                        ) : (
                          <>Pay {formatPrice(total())} & Place Order <ShieldCheck size={20} /></>
                        )}
                      </button>
                      <p className="text-center text-xs text-text-muted mt-4">
                        Guaranteed safe & secure checkout powered by Stripe / Razorpay
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Right Column: Order Summary */}
            <div className="w-full lg:w-[400px] order-1 lg:order-2">
              <div className="card p-6 sticky top-24">
                <h3 className="font-heading font-bold text-xl mb-6">Order Summary</h3>
                
                <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                  {items.map((item, i) => (
                    <div key={`${item.product.id}-${i}`} className="flex gap-4">
                      <div className="w-16 h-16 bg-obsidian-light rounded-md overflow-hidden shrink-0 relative border border-border">
                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-white truncate">{item.product.name}</h4>
                        <p className="text-xs text-text-secondary mt-1">
                          {item.selectedSize && `Size: ${item.selectedSize} `}
                          {item.selectedColor && `| Color: ${item.selectedColor}`}
                        </p>
                        <div className="flex justify-between items-center mt-2">
                          <p className="text-xs text-text-secondary">Qty: {item.quantity}</p>
                          <p className="text-sm font-semibold">{formatPrice(item.product.price * item.quantity)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="space-y-3 pt-6 border-t border-border text-sm">
                  <div className="flex justify-between text-text-secondary">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal())}</span>
                  </div>
                  <div className="flex justify-between text-text-secondary">
                    <span>Shipping</span>
                    <span>{shipping() === 0 ? <span className="text-success font-bold">FREE</span> : formatPrice(shipping())}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg text-white pt-3 border-t border-border">
                    <span>Total</span>
                    <span className="text-neon-pink">{formatPrice(total())}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
