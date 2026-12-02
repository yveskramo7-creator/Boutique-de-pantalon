import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, ShoppingBag } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CATEGORY_FILTERS,
  HERO_IMAGE,
  PILLARS,
  PRODUCTS,
  SIZE_FILTERS,
  SIZE_GUIDE_ROWS,
  type CartItem,
  type CategoryId,
  type Product,
  type SizeFilterId,
} from './data/products';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [activeSizeFilter, setActiveSizeFilter] = useState<SizeFilterId>('all');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [detailState, setDetailState] = useState<{
    product: Product;
    size: string;
  } | null>(null);
  const [heroImgError, setHeroImgError] = useState<boolean>(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (detailState) {
          setDetailState(null);
        } else if (cartOpen) {
          setCartOpen(false);
        }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [cartOpen, detailState]);

  const categoryCounts = useMemo(() => {
    const counts: Record<CategoryId, number> = {
      all: PRODUCTS.length,
      neufs: 0,
      tissus: 0,
      'seconde-main': 0,
      custom: 0,
    };
    for (const p of PRODUCTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'all' || product.category === activeCategory;
      const matchesSize =
        activeSizeFilter === 'all' ||
        product.sizeGroups.includes(activeSizeFilter);
      return matchesCategory && matchesSize;
    });
  }, [activeCategory, activeSizeFilter]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const handleAddToCart = (product: Product, size: string) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.size === size
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          name: product.name,
          badge: product.badge,
          image: product.image,
          size,
          price: product.price,
          qty: 1,
        },
      ];
    });
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === productId && item.size === size
      );
      if (idx < 0) return prev;
      const next = [...prev];
      const updated = next[idx].qty + delta;
      if (updated <= 0) {
        next.splice(idx, 1);
      } else {
        next[idx] = { ...next[idx], qty: updated };
      }
      return next;
    });
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  };

  const handleExploreCategory = (category: Exclude<CategoryId, 'all'>) => {
    setActiveCategory(category);
    setActiveSizeFilter('all');
    const catalogEl = document.getElementById('catalogue');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  const directContactUrl = buildWhatsAppUrl(
    'Bonjour MR CHIC PANTALON, j’aimerais un conseil sur une taille ou une pièce disponible.'
  );

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#accueil" className="brand-wordmark">
            MR CHIC PANTALON
          </a>

          <nav className="header-nav" aria-label="Navigation principale">
            <a href="#catalogue" className="nav-link">
              Catalogue
            </a>
            <a href="#collections" className="nav-link">
              Collections
            </a>
            <a href="#tailles" className="nav-link">
              Guide tailles
            </a>
            <a href="#contact" className="nav-link">
              WhatsApp
            </a>
          </nav>

          <button
            type="button"
            className="header-cta"
            aria-label={`Ouvrir le panier (${totalCartItems} article${totalCartItems > 1 ? 's' : ''})`}
            onClick={() => setCartOpen(true)}
          >
            <ShoppingBag size={16} aria-hidden="true" />
            <span>Panier</span>
            <span className="header-cta-count">({totalCartItems})</span>
          </button>
        </div>
      </header>

      <main>
        {/* SECTION 1: Hero Editorial Streetwear */}
        <section id="accueil" className="hero-section">
          <div className="container hero-grid">
            <div className="hero-content">
              <div className="hero-top-block">
                <div className="hero-kicker">
                  <span>Abidjan</span>
                  <span aria-hidden="true">·</span>
                  <span>Import Turquie &amp; Chine</span>
                  <span aria-hidden="true">·</span>
                  <span>Atelier Custom</span>
                </div>

                <h1 className="hero-title">
                  Des pantalons coupés pour durer.
                </h1>

                <p className="hero-lead">
                  Sélection streetwear et tailleur chez MR CHIC PANTALON : pièces
                  neuves importées de Turquie et de Chine, pantalons tissus
                  légers, seconde main triée Grade A et créations custom
                  uniques.
                </p>

                <div className="hero-actions">
                  <a href="#catalogue" className="btn btn-primary">
                    Voir le catalogue
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                  <a href="#tailles" className="btn btn-secondary">
                    Guide des tailles
                  </a>
                </div>
              </div>

              <div className="hero-proof-strip">
                <div className="proof-item">
                  <span className="proof-value">8 pièces</span>
                  <span className="proof-label">Collection en stock</span>
                </div>
                <div className="proof-item">
                  <span className="proof-value">38–46 / S–XL</span>
                  <span className="proof-label">Tailles disponibles</span>
                </div>
                <div className="proof-item">
                  <span className="proof-value">24 h</span>
                  <span className="proof-label">Commande via WhatsApp</span>
                </div>
              </div>
            </div>

            <div className="hero-media-frame">
              {heroImgError ? (
                <div className="product-img-fallback">
                  <ShoppingBag size={28} aria-hidden="true" />
                  <span>MR CHIC PANTALON — Collection 2026</span>
                </div>
              ) : (
                <img
                  src={HERO_IMAGE}
                  alt="Silhouette streetwear portant un pantalon large plissé gris anthracite MR CHIC PANTALON"
                  className="hero-media-img"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                />
              )}
              <div className="hero-media-scrim">
                <div>
                  <p className="hero-media-caption-title">
                    Allure urbaine, coupes nettes.
                  </p>
                  <p className="hero-media-caption-sub">
                    Neufs importés · Tissus · Seconde Main · Pièces Custom
                  </p>
                </div>
                <span className="hero-media-price tabular">
                  Dès 5 000 FCFA
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Catalogue 8 Pantalons + Filtres + Tailles */}
        <section id="catalogue" className="catalog-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-heading">Le Catalogue</h2>
                <p className="section-subtitle">
                  Choisissez votre catégorie et votre taille (38 à 46 / S à XL),
                  puis validez votre panier en un clic sur WhatsApp.
                </p>
              </div>
              <span className="catalog-count">
                {filteredProducts.length} / {PRODUCTS.length} modèles affichés
              </span>
            </div>

            <div className="filter-toolbar">
              <div
                className="category-tabs"
                role="tablist"
                aria-label="Filtrer par catégorie de pantalon"
              >
                {CATEGORY_FILTERS.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-tab${active ? ' is-active' : ''}`}
                      onClick={() => setActiveCategory(tab.id)}
                    >
                      <span>{tab.label}</span>
                      <span className="filter-tab-count">
                        {categoryCounts[tab.id]}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                className="size-filter-group"
                role="group"
                aria-label="Filtrer par taille"
              >
                <span className="size-filter-label">Taille :</span>
                {SIZE_FILTERS.map((sz) => {
                  const active = activeSizeFilter === sz.id;
                  return (
                    <button
                      key={sz.id}
                      type="button"
                      aria-pressed={active}
                      className={`size-filter-btn${active ? ' is-active' : ''}`}
                      onClick={() => setActiveSizeFilter(sz.id)}
                    >
                      {sz.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="catalog-empty">
                <p className="catalog-empty-title">
                  Aucun pantalon ne correspond à cette combinaison de filtres.
                </p>
                <p className="catalog-empty-sub">
                  Réinitialisez les filtres pour afficher les 8 modèles en
                  stock.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setActiveCategory('all');
                    setActiveSizeFilter('all');
                  }}
                >
                  Afficher tout le catalogue
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onOpenDetail={(item, size) =>
                      setDetailState({ product: item, size })
                    }
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* SECTION 3: Collections & Savoir-Faire */}
        <section id="collections" className="pillars-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-heading">Quatre univers, une exigence</h2>
                <p className="section-subtitle">
                  Chaque pièce entrant chez MR CHIC PANTALON est vérifiée sur trois
                  critères : tenue du tissu, coupe moderne et finitions propres.
                </p>
              </div>
            </div>

            <div className="pillars-grid">
              {PILLARS.map((pillar) => (
                <article key={pillar.id} className="pillar-card">
                  <div>
                    <span className="pillar-index">{pillar.index}.</span>
                    <h3 className="pillar-title">{pillar.title}</h3>
                    <p className="pillar-origin">{pillar.origin}</p>
                    <p className="pillar-summary">{pillar.summary}</p>
                  </div>

                  <button
                    type="button"
                    className="pillar-link"
                    onClick={() => handleExploreCategory(pillar.id)}
                  >
                    Voir les modèles
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: Guide des tailles & Commande WhatsApp */}
        <section id="tailles" className="guide-section">
          <div className="container">
            <div className="section-header">
              <div>
                <h2 className="section-heading">Guide des tailles</h2>
                <p className="section-subtitle">
                  Correspondance entre tailles françaises (38 à 46) et tailles
                  streetwear internationales (S à XXL).
                </p>
              </div>
            </div>

            <div className="guide-grid">
              <div className="size-table-wrap">
                <table className="size-table">
                  <thead>
                    <tr>
                      <th>Taille FR</th>
                      <th>Équivalent</th>
                      <th>Tour de taille</th>
                      <th>Tour de hanches</th>
                      <th>Coupe recommandée</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZE_GUIDE_ROWS.map((row) => (
                      <tr key={row.fr}>
                        <td className="mono">{row.fr}</td>
                        <td className="mono">{row.intl}</td>
                        <td className="mono">{row.waist}</td>
                        <td className="mono">{row.hips}</td>
                        <td>{row.fit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div id="contact" className="whatsapp-card">
                <div>
                  <h3 className="whatsapp-card-title">
                    Besoin d’un conseil taille ou d’une pièce sur mesure ?
                  </h3>
                  <p className="whatsapp-card-text">
                    Notre équipe répond directement sur WhatsApp pour confirmer
                    les mensurations exactes en centimètres, réserver une pièce
                    unique custom ou organiser la livraison express.
                  </p>

                  <div className="whatsapp-card-meta">
                    <span>WhatsApp : +225 05 84 21 10 43</span>
                    <span>Paiement à la livraison ou Mobile Money</span>
                    <span>Expédition Abidjan &amp; intérieur du pays</span>
                  </div>
                </div>

                <div className="whatsapp-card-actions">
                  <a
                    href={directContactUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-full"
                  >
                    <MessageCircle size={18} aria-hidden="true" />
                    Écrire sur WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">MR CHIC PANTALON</span>
          <div className="footer-links">
            <a href="#catalogue">Catalogue</a>
            <span aria-hidden="true">·</span>
            <a href="#collections">Collections</a>
            <span aria-hidden="true">·</span>
            <a href="#tailles">Guide tailles</a>
            <span aria-hidden="true">·</span>
            <a
              href={directContactUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp +225 05 84 21 10 43
            </a>
          </div>
          <span>© 2026 MR CHIC PANTALON</span>
        </div>
      </footer>

      <ProductModal
        product={detailState?.product ?? null}
        initialSize={detailState?.size ?? ''}
        onClose={() => setDetailState(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />
    </>
  );
}
