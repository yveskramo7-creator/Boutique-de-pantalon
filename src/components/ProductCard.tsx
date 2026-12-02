import { useEffect, useRef, useState } from 'react';
import { Check, Eye, ShoppingBag } from 'lucide-react';
import { formatFCFA, type Product } from '../data/products';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, size: string) => void;
  onOpenDetail: (product: Product, selectedSize: string) => void;
}

export function ProductCard({
  product,
  onAddToCart,
  onOpenDetail,
}: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [justAdded, setJustAdded] = useState<boolean>(false);
  const [imgError, setImgError] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleAdd = () => {
    onAddToCart(product, selectedSize);
    setJustAdded(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setJustAdded(false);
    }, 1100);
  };

  return (
    <article className="product-card">
      <button
        type="button"
        className="product-media-btn"
        aria-label={`Voir les détails de ${product.name}`}
        onClick={() => onOpenDetail(product, selectedSize)}
      >
        {imgError ? (
          <div className="product-img-fallback">
            <ShoppingBag size={24} aria-hidden="true" />
            <span>{product.name}</span>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.imageAlt}
            className="product-img"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        )}
        <span className="product-quick-hint" aria-hidden="true">
          <Eye size={16} />
        </span>
      </button>

      <div className="product-body">
        <div className="product-badge-row">
          <span className={`product-badge product-badge--${product.badgeTone}`}>
            {product.badge}
          </span>
        </div>

        <button
          type="button"
          className="product-title-btn"
          onClick={() => onOpenDetail(product, selectedSize)}
        >
          {product.name}
        </button>

        <p className="product-meta">
          {product.fabric} · {product.cut}
        </p>

        <p className="product-price">{formatFCFA(product.price)}</p>

        <div className="product-sizes">
          <div className="product-sizes-header">
            <span>Taille</span>
            <span className="tabular">
              {product.isUnique ? `Sélection : ${selectedSize}` : selectedSize}
            </span>
          </div>
          <div
            className="size-btn-row"
            role="radiogroup"
            aria-label={`Choisir la taille pour ${product.name}`}
          >
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  className={`size-chip${isSelected ? ' is-selected' : ''}`}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        <div className="product-card-footer">
          <button
            type="button"
            className={`add-btn${justAdded ? ' is-added' : ''}`}
            onClick={handleAdd}
          >
            {justAdded ? (
              <>
                <Check size={16} aria-hidden="true" />
                Ajouté au panier
              </>
            ) : (
              <>
                <ShoppingBag size={16} aria-hidden="true" />
                Ajouter au panier
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
