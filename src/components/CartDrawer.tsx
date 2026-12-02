import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatFCFA,
  type CartItem,
} from '../data/products';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryArea, setDeliveryArea] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  if (!open) return null;

  const totalCount = items.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const orderMessage = buildWhatsAppOrderMessage(items, deliveryArea);
  const whatsappUrl = buildWhatsAppUrl(orderMessage);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        copyTimerRef.current = null;
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="drawer-header">
          <h2 id="cart-drawer-title" className="drawer-title">
            Panier <span className="tabular">({totalCount})</span>
          </h2>
          <button
            type="button"
            className="icon-close-btn"
            aria-label="Fermer le panier"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="drawer-empty">
              <ShoppingBag size={28} aria-hidden="true" />
              <p>Votre panier est vide pour le moment.</p>
              <a
                href="#catalogue"
                className="btn btn-primary"
                onClick={onClose}
              >
                Parcourir les pantalons
              </a>
            </div>
          ) : (
            <div className="cart-item-list">
              {items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="cart-item"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-thumb"
                    referrerPolicy="no-referrer"
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <h3 className="cart-item-name">{item.name}</h3>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        aria-label={`Retirer ${item.name} taille ${item.size}`}
                        onClick={() => onRemoveItem(item.productId, item.size)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    </div>
                    <p className="cart-item-meta">
                      {item.badge} · Taille {item.size}
                    </p>
                    <div className="cart-item-bottom">
                      <div className="qty-stepper">
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Diminuer la quantité de ${item.name}`}
                          onClick={() =>
                            onUpdateQty(item.productId, item.size, -1)
                          }
                        >
                          <Minus size={14} aria-hidden="true" />
                        </button>
                        <span className="qty-value tabular">{item.qty}</span>
                        <button
                          type="button"
                          className="qty-btn"
                          aria-label={`Augmenter la quantité de ${item.name}`}
                          onClick={() =>
                            onUpdateQty(item.productId, item.size, 1)
                          }
                        >
                          <Plus size={14} aria-hidden="true" />
                        </button>
                      </div>
                      <span className="cart-item-subtotal">
                        {formatFCFA(item.price * item.qty)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <div className="delivery-input-group">
              <label htmlFor="delivery-area" className="delivery-label">
                Commune / quartier de livraison (optionnel)
              </label>
              <input
                id="delivery-area"
                type="text"
                className="delivery-input"
                placeholder="Ex : Cocody Angré, Marcory, Plateau…"
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
              />
            </div>

            <div className="drawer-total-row">
              <span className="drawer-total-label">Total à régler</span>
              <span className="drawer-total-value">
                {formatFCFA(totalAmount)}
              </span>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-full"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Commander sur WhatsApp
            </a>

            <div className="drawer-secondary-actions">
              <button
                type="button"
                className="text-action-btn"
                onClick={handleCopySummary}
              >
                {copied ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Récapitulatif copié
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copier le récapitulatif
                  </>
                )}
              </button>
              <button
                type="button"
                className="text-action-btn"
                onClick={onClearCart}
              >
                Vider le panier
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
