import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  BUSINESS,
  MENU_ITEMS,
  MenuItem,
  buildWhatsAppUrl,
  formatRs,
} from './data';
import { OrnamentDivider } from './OrnamentDivider';

type OrderType = 'Delivery' | 'Takeaway' | 'Dine-in';

interface OrderPageProps {
  cart: Record<string, number>;
  onAdd: (item: MenuItem) => void;
  onRemove: (item: MenuItem) => void;
  onDeleteItem: (item: MenuItem) => void;
  onClear: () => void;
  onBackToMenu: () => void;
}

export function OrderPage({
  cart,
  onAdd,
  onRemove,
  onDeleteItem,
  onClear,
  onBackToMenu,
}: OrderPageProps) {
  const [orderType, setOrderType] = useState<OrderType>('Delivery');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const lines = useMemo(
    () =>
      MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map((item) => ({
        item,
        qty: cart[item.id],
        lineTotal: item.price * cart[item.id],
      })),
    [cart]
  );

  const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);

  const extraItems = useMemo(
    () => MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) === 0),
    [cart]
  );

  const buildOrderMessage = () => {
    const itemLines = lines.map(
      (l) => `• ${l.qty}x ${l.item.name} — ${formatRs(l.lineTotal)}`
    );
    const messageParts = [
      `Assalam-o-Alaikum ${BUSINESS.name}!`,
      `I would like to place a *${orderType}* order:`,
      '',
      ...itemLines,
      '',
      `Subtotal: ${formatRs(subtotal)}`,
      `Name: ${customerName.trim()}`,
      `Phone: ${phone.trim()}`,
    ];

    if (orderType === 'Delivery' && address.trim()) {
      messageParts.push(`Delivery Address: ${address.trim()}`);
    }
    if (notes.trim()) {
      messageParts.push(`Notes: ${notes.trim()}`);
    }
    if (orderType === 'Delivery') {
      messageParts.push('', 'Please confirm total with delivery charges.');
    }

    return messageParts.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (lines.length === 0) {
      setError('Please add at least one item from the menu first.');
      return;
    }
    if (!customerName.trim()) {
      setError('Please enter your name so we can prepare your order.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a valid phone number (e.g., 0320 1201111).');
      return;
    }
    if (orderType === 'Delivery' && address.trim().length < 5) {
      setError('Please enter your delivery address in Hasilpur.');
      return;
    }

    const message = buildOrderMessage();
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(buildOrderMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked in restricted context; WhatsApp link remains active
    }
  };

  return (
    <section
      id="order"
      aria-label="Order checkout"
      className="min-h-screen bg-[#0F0D0E] velvet-texture pt-24 sm:pt-28 pb-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Back Link */}
        <div className="mb-8 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToMenu}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm sm:text-base font-medium text-[#E8DCC8] bg-[#1A1416] border border-[rgba(212,175,55,0.22)] hover:border-[#D4AF37] hover:text-[#FFF4E0] transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4 text-[#D4AF37]" />
            <span>Back to Menu</span>
          </button>

          {lines.length > 0 && (
            <button
              type="button"
              onClick={() => {
                onClear();
                setSubmittedUrl(null);
                setError(null);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium text-[#B8A992] hover:text-[#FFF4E0] hover:bg-[#221A1D] border border-transparent hover:border-[rgba(212,175,55,0.2)] transition-colors cursor-pointer min-h-[40px]"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear Order</span>
            </button>
          )}
        </div>

        {/* Page Title */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-medium tracking-[0.06em] text-[#D4AF37] mb-3">
            {BUSINESS.name} &middot; {BUSINESS.hoursShort}
          </p>
          <h1
            className="font-display font-bold leading-tight gold-cream-text"
            style={{
              fontSize: 'clamp(2.5rem, 5.5vw, 4rem)',
              textWrap: 'balance',
            }}
          >
            Order Now
          </h1>
          <div className="my-5">
            <OrnamentDivider />
          </div>
          <p className="text-base sm:text-lg text-[#B8A992] leading-relaxed">
            Review your items, choose delivery, takeaway, or dine-in, and send
            your order directly to us on WhatsApp ({BUSINESS.phoneDisplay}).
          </p>
        </div>

        {/* Empty State */}
        {lines.length === 0 ? (
          <div className="mt-12 mx-auto max-w-2xl velvet-card rounded-2xl p-8 sm:p-12 text-center">
            <span className="mx-auto inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#6B0F1A]/40 border border-[rgba(212,175,55,0.3)] text-[#F2D06B] mb-6">
              <ShoppingBag className="w-7 h-7" />
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF4E0]">
              Your order bag is empty
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#B8A992] max-w-md mx-auto leading-relaxed">
              Choose from our signature shakes and freshly coated donuts to
              start your order.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <button
                type="button"
                onClick={onBackToMenu}
                className="burgundy-btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base sm:text-lg font-semibold text-[#FFF4E0] border border-[rgba(212,175,55,0.42)] min-h-[52px] cursor-pointer"
              >
                <span>Browse Menu</span>
              </button>
            </div>

            {/* Quick-Add Suggestions */}
            <div className="mt-10 pt-8 border-t border-[rgba(212,175,55,0.14)] text-left">
              <p className="text-sm font-medium text-[#D4AF37] mb-4 text-center">
                Popular Favorites — Tap to Add
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {MENU_ITEMS.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onAdd(item)}
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#1A1416] border border-[rgba(212,175,55,0.16)] hover:border-[rgba(212,175,55,0.5)] transition-colors text-left cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.imageAlt}
                      referrerPolicy="no-referrer"
                      className={`w-12 h-12 rounded-lg object-cover shrink-0 ${
                        item.imageClassName ?? 'object-center'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#FFF4E0] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-semibold text-[#F2D06B] tabular-nums">
                        {formatRs(item.price)}
                      </p>
                    </div>
                    <Plus className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Selected Items + Quick Add More */}
            <div className="lg:col-span-7 space-y-6">
              <div className="velvet-card rounded-2xl p-5 sm:p-7">
                <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-[rgba(212,175,55,0.16)]">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF4E0]">
                    Your Items
                  </h2>
                  <span className="text-sm font-medium text-[#B8A992] tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'}
                  </span>
                </div>

                <ul className="divide-y divide-[rgba(212,175,55,0.14)]">
                  {lines.map(({ item, qty, lineTotal }) => (
                    <li
                      key={item.id}
                      className="py-5 flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#1A1416] border border-[rgba(212,175,55,0.18)] shrink-0">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${
                              item.imageClassName ?? 'object-center'
                            }`}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#B8A992]">
                            {item.category}
                          </p>
                          <h3 className="font-display text-xl font-bold text-[#FFF4E0] leading-snug">
                            {item.name}
                          </h3>
                          <p className="text-sm text-[#D4AF37] tabular-nums mt-0.5">
                            {formatRs(item.price)} each
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                        <div className="inline-flex items-center rounded-xl border border-[rgba(212,175,55,0.3)] bg-[#1A1416]">
                          <button
                            type="button"
                            onClick={() => {
                              onRemove(item);
                              setSubmittedUrl(null);
                            }}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center text-[#FFF4E0] hover:bg-[#6B0F1A]/60 rounded-l-xl transition-colors cursor-pointer"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-10 text-center text-base font-bold text-[#F2D06B] tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              onAdd(item);
                              setSubmittedUrl(null);
                            }}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-10 h-10 inline-flex items-center justify-center text-[#FFF4E0] hover:bg-[#6B0F1A]/60 rounded-r-xl transition-colors cursor-pointer"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="text-right min-w-[82px]">
                          <p className="font-display text-lg font-bold gold-text tabular-nums">
                            {formatRs(lineTotal)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onDeleteItem(item);
                            setSubmittedUrl(null);
                          }}
                          aria-label={`Remove ${item.name} from order`}
                          className="w-10 h-10 inline-flex items-center justify-center rounded-xl text-[#B8A992] hover:text-[#FFF4E0] hover:bg-[#6B0F1A]/45 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Add More Items Section */}
              {extraItems.length > 0 && (
                <div className="rounded-2xl bg-[#1A1416] border border-[rgba(212,175,55,0.15)] p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h2 className="font-display text-xl font-bold text-[#FFF4E0]">
                      Add More Items
                    </h2>
                    <button
                      type="button"
                      onClick={onBackToMenu}
                      className="text-sm font-medium text-[#F2D06B] hover:text-[#FFF4E0] underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      View full menu
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {extraItems.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          onAdd(item);
                          setSubmittedUrl(null);
                        }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-[#221A1D] border border-[rgba(212,175,55,0.14)] hover:border-[rgba(212,175,55,0.45)] transition-colors text-left cursor-pointer"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#0F0D0E] shrink-0">
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`w-full h-full object-cover ${
                              item.imageClassName ?? 'object-center'
                            }`}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#FFF4E0] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs font-semibold text-[#D4AF37] tabular-nums">
                            {formatRs(item.price)}
                          </p>
                        </div>
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#6B0F1A]/60 text-[#F2D06B] shrink-0">
                          <Plus className="w-4 h-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Checkout Details & Summary */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-5 velvet-card rounded-2xl p-5 sm:p-7 space-y-6 lg:sticky lg:top-24"
            >
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#FFF4E0] pb-4 border-b border-[rgba(212,175,55,0.16)]">
                Order Details
              </h2>

              {/* Order Type Toggle */}
              <div>
                <p className="text-sm font-medium text-[#E8DCC8] mb-2.5">
                  How would you like to receive it?
                </p>
                <div
                  role="group"
                  aria-label="Order type"
                  className="grid grid-cols-3 gap-2"
                >
                  {(['Delivery', 'Takeaway', 'Dine-in'] as OrderType[]).map(
                    (type) => {
                      const active = orderType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setOrderType(type);
                            setError(null);
                            setSubmittedUrl(null);
                          }}
                          className={`px-3 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer min-h-[46px] whitespace-nowrap ${
                            active
                              ? 'burgundy-btn text-[#FFF4E0] border border-[#D4AF37]/60'
                              : 'bg-[#1A1416] text-[#B8A992] border border-[rgba(212,175,55,0.18)] hover:border-[rgba(212,175,55,0.45)] hover:text-[#FFF4E0]'
                          }`}
                        >
                          {type}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Inputs */}
              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="order-name"
                    className="block text-sm font-medium text-[#E8DCC8] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g. Ali Hassan"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0F0D0E] border border-[rgba(212,175,55,0.22)] text-[#FFF4E0] placeholder:text-[#B8A992]/60 focus:border-[#D4AF37] focus:outline-none text-base min-h-[48px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-phone"
                    className="block text-sm font-medium text-[#E8DCC8] mb-1.5"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="e.g. 0300 1234567"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#0F0D0E] border border-[rgba(212,175,55,0.22)] text-[#FFF4E0] placeholder:text-[#B8A992]/60 focus:border-[#D4AF37] focus:outline-none text-base tabular-nums min-h-[48px]"
                  />
                </div>

                {orderType === 'Delivery' && (
                  <div>
                    <label
                      htmlFor="order-address"
                      className="block text-sm font-medium text-[#E8DCC8] mb-1.5"
                    >
                      Delivery Address *
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="Street, colony, or landmark in Hasilpur"
                      className="w-full px-4 py-3.5 rounded-xl bg-[#0F0D0E] border border-[rgba(212,175,55,0.22)] text-[#FFF4E0] placeholder:text-[#B8A992]/60 focus:border-[#D4AF37] focus:outline-none text-base min-h-[48px]"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="order-notes"
                    className="block text-sm font-medium text-[#E8DCC8] mb-1.5"
                  >
                    Notes (Optional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      orderType === 'Dine-in'
                        ? 'Arrival time, seating preference, or special request...'
                        : 'Less sugar, extra chocolate drizzle, pickup time...'
                    }
                    className="w-full px-4 py-3 rounded-xl bg-[#0F0D0E] border border-[rgba(212,175,55,0.22)] text-[#FFF4E0] placeholder:text-[#B8A992]/60 focus:border-[#D4AF37] focus:outline-none text-base resize-none"
                  />
                </div>
              </div>

              {/* Price Summary */}
              <div className="pt-4 border-t border-[rgba(212,175,55,0.16)] space-y-2.5 text-base">
                <div className="flex items-center justify-between text-[#B8A992]">
                  <span>Order type</span>
                  <span className="text-[#E8DCC8] font-medium">{orderType}</span>
                </div>
                <div className="flex items-center justify-between text-[#B8A992]">
                  <span>Items subtotal</span>
                  <span className="text-[#E8DCC8] font-semibold tabular-nums">
                    {formatRs(subtotal)}
                  </span>
                </div>
                {orderType === 'Delivery' && (
                  <p className="text-xs text-[#B8A992]">
                    Delivery fee (if applicable) will be confirmed on WhatsApp.
                  </p>
                )}
                <div className="pt-3 border-t border-[rgba(212,175,55,0.18)] flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl font-bold text-[#FFF4E0]">
                    Total
                  </span>
                  <span className="font-display text-3xl font-bold gold-text tabular-nums">
                    {formatRs(subtotal)}
                  </span>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl bg-[#6B0F1A]/45 border border-[#8E1B2B] px-4 py-3 text-sm font-medium text-[#FFF4E0]"
                >
                  {error}
                </p>
              )}

              {(() => {
                const isValid =
                  lines.length > 0 &&
                  customerName.trim().length > 0 &&
                  phone.trim().length >= 7 &&
                  (orderType !== 'Delivery' || address.trim().length >= 5);
                const liveUrl = isValid ? buildWhatsAppUrl(buildOrderMessage()) : '';

                return isValid ? (
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSubmittedUrl(liveUrl)}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base sm:text-lg font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-all gold-glow-hover min-h-[54px] cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Confirm &amp; Order on WhatsApp</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl text-base sm:text-lg font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-all gold-glow-hover min-h-[54px] cursor-pointer"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>Confirm &amp; Order on WhatsApp</span>
                  </button>
                );
              })()}

              {submittedUrl && (
                <div className="rounded-xl bg-[#1A1416] border border-[rgba(37,211,102,0.45)] p-4 space-y-3 text-sm text-[#E8DCC8]">
                  <p className="font-semibold text-[#FFF4E0] flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#25D366] shrink-0" />
                    <span>Your order message is ready for WhatsApp.</span>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Open WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-[#FFF4E0] bg-[#221A1D] border border-[rgba(212,175,55,0.28)] hover:border-[#D4AF37] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#F2D06B]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>Copy Order Text</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        )}
      </div>
    </section>
  );
}
