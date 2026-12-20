import { ArrowRight, ShoppingBag } from 'lucide-react';
import { MENU_ITEMS, formatRs } from './data';

interface OrderTrayProps {
  cart: Record<string, number>;
  onOpenOrder: () => void;
}

export function OrderTray({ cart, onOpenOrder }: OrderTrayProps) {
  const lines = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      qty: cart[item.id],
      lineTotal: item.price * cart[item.id],
    })
  );

  const totalCount = lines.reduce((sum, l) => sum + l.qty, 0);
  const grandTotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);

  if (totalCount === 0) return null;

  return (
    <div className="fixed bottom-0 inset-x-0 z-40 px-3 pb-3 sm:px-6 sm:pb-5 pointer-events-none">
      <div className="mx-auto max-w-2xl pointer-events-auto rounded-2xl bg-[#1A1416]/98 border border-[rgba(212,175,55,0.4)] shadow-[0_12px_40px_rgba(0,0,0,0.65),0_0_24px_rgba(212,175,55,0.14)] px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-[#6B0F1A] border border-[rgba(212,175,55,0.4)] text-[#F2D06B] shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </span>
          <div className="min-w-0">
            <p className="text-xs text-[#B8A992] tabular-nums">
              {totalCount} {totalCount === 1 ? 'item' : 'items'} in order
            </p>
            <p className="text-base sm:text-lg font-bold text-[#F2D06B] tabular-nums leading-tight">
              {formatRs(grandTotal)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenOrder}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm sm:text-base font-bold text-[#0B1F12] bg-[#25D366] hover:bg-[#1EBE5A] transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
        >
          <span>Order Now</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
