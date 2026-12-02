import { useEffect, useState } from 'react';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatFCFA,
  type Product,
} from '../data/products';

interface ProductModalProps {
  product: Product | null;
  initialSize: string;
  onClose: () => void;
  onAddToCart: (product: Product, size: string) => void;
}

export function ProductModal({
  product,
  initialSize,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>(initialSize);

  useEffect(() => {
    if (product) {
      setSelectedSize(
        product.sizes.includes(initialSize) ? initialSize : product.sizes[0]
      );
    }
  }, [product, initialSize]);

  if (!product) return null;

  const directOrderUrl = buildWhatsAppUrl(
    buildWhatsAppOrderMessage(
      [
        {
          productId: product.id,
          name: product.name,
          badge: product.badge,
          image: product.image,
          size: selectedSize,
          price: product.price,
          qty: 1,
        },
      ],
      ''
    )
  );

  return (
    <>
      <div className="overlay-backdrop" onClick={onClose} aria-hidden="true" />
      <div
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
      >
        <div className="modal-grid">
          <div className="modal-media">
            <img
              src={product.image}
              alt={product.imageAlt}
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="modal-content">
            <div className="modal-top-bar">
              <span className={`product-badge product-badge--${product.badgeTone}`}>
                {product.badge}
              </span>
              <button
                type="button"
                className="icon-close-btn"
                aria-label="Fermer la fiche produit"
                onClick={onClose}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <h2 id="product-modal-title" className="modal-title">
              {product.name}
            </h2>
            <p className="modal-price">{formatFCFA(product.price)}</p>
            <p className="modal-desc">{product.description}</p>

            <div className="modal-specs">
              <div className="modal-spec-row">
                <span className="modal-spec-key">Matière</span>
                <span className="modal-spec-val">{product.fabric}</span>
              </div>
              <div className="modal-spec-row">
                <span className="modal-spec-key">Coupe</span>
                <span className="modal-spec-val">{product.cut}</span>
              </div>
              <div className="modal-spec-row">
                <span className="modal-spec-key">Provenance</span>
                <span className="modal-spec-val">{product.origin}</span>
              </div>
            </div>

            <div className="product-sizes">
              <div className="product-sizes-header">
                <span>Choisir votre taille</span>
                <span className="tabular">{selectedSize}</span>
              </div>
              <div
                className="size-btn-row"
                role="radiogroup"
                aria-label={`Tailles disponibles pour ${product.name}`}
              >
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`size-chip${active ? ' is-selected' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => {
                  onAddToCart(product, selectedSize);
                  onClose();
                }}
              >
                <ShoppingBag size={16} aria-hidden="true" />
                Ajouter au panier — {formatFCFA(product.price)}
              </button>
              <a
                href={directOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-full"
              >
                <MessageCircle size={16} aria-hidden="true" />
                Commander cette pièce sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
