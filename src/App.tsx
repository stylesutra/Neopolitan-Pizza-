import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { AdminPage } from './components/AdminPage';
import { CartAddCelebration, type CartAddEvent } from './components/CartAddCelebration';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { GalleryPage } from './components/GalleryPage';
import { HomePage } from './components/HomePage';
import { InvoiceModal } from './components/InvoiceModal';
import { MenuPage } from './components/MenuPage';
import { Navbar } from './components/Navbar';
import { OffersPage } from './components/OffersPage';
import { PizzaIntroOverlay } from './components/PizzaIntroOverlay';
import { ProductDetailModal } from './components/ProductDetailModal';
import { INITIAL_MENU_PRODUCTS } from './data/menuData';
import { DEFAULT_SITE_CONFIG } from './data/restaurantData';
import type {
  CartItem,
  CustomerDetails,
  OrderRecord,
  OrderStatus,
  OrderType,
  PageRoute,
  Product,
  ProductVariant,
  ReservationRecord,
  ReservationStatus,
  SiteConfig,
} from './types';
import { calculateBillingSummary } from './utils/billing';

const STORAGE_KEYS = {
  cart: 'neopolitan_cart_v5',
  products: 'neopolitan_products_v5',
  orders: 'neopolitan_orders_v5',
  reservations: 'neopolitan_reservations_v5',
  config: 'neopolitan_config_v5',
  orderType: 'neopolitan_order_type_v5',
  studentDiscount: 'neopolitan_student_discount_v5',
};

const VALID_PAGES: PageRoute[] = ['home', 'about', 'menu', 'offers', 'gallery', 'contact', 'admin'];

const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Neopolitan Pizza – Premium Casual Dining Café',
  about: 'Our Story – Neopolitan Pizza | Waghodia Road',
  menu: 'Menu – Neopolitan Pizza | Casual Dining Café',
  offers: 'Special Offers & Combos – Neopolitan Pizza',
  gallery: 'Photo Gallery – Neopolitan Pizza Waghodia Road',
  contact: 'Reserve a Table & Contact – Neopolitan Pizza',
  admin: 'Central Menu, Reservations & Orders – Neopolitan Pizza',
};

function getInitialPageFromHash(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [showIntro, setShowIntro] = useState(true);
  const [products, setProducts] = useState<Product[]>(() => {
    const stored = readStorage<Product[] | null>(STORAGE_KEYS.products, null);
    if (
      stored &&
      stored.length === INITIAL_MENU_PRODUCTS.length &&
      stored.every((p, idx) => p.id === INITIAL_MENU_PRODUCTS[idx].id)
    ) {
      return stored;
    }
    return INITIAL_MENU_PRODUCTS;
  });
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [reservations, setReservations] = useState<ReservationRecord[]>(() =>
    readStorage(STORAGE_KEYS.reservations, [])
  );
  const [config, setConfig] = useState<SiteConfig>(() =>
    readStorage(STORAGE_KEYS.config, DEFAULT_SITE_CONFIG)
  );
  const [orderType, setOrderType] = useState<OrderType>(() =>
    readStorage(STORAGE_KEYS.orderType, 'delivery')
  );
  const [studentDiscountApplied, setStudentDiscountApplied] = useState<boolean>(() =>
    readStorage(STORAGE_KEYS.studentDiscount, false)
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeInvoice, setActiveInvoice] = useState<OrderRecord | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [cartAddEvent, setCartAddEvent] = useState<CartAddEvent | null>(null);

  const handleFinishIntro = useCallback(() => {
    setShowIntro(false);
  }, []);

  // Always land on Home on initial load, then sync browser Back/Forward hash navigation
  useEffect(() => {
    if (window.location.hash && window.location.hash !== '#home') {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#home`);
    }
    const onHashChange = () => setCurrentPage(getInitialPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Module 7: JavaScript DOM Manipulation & Event Listeners
  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
    document.documentElement.setAttribute('data-active-page', currentPage);
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        `${PAGE_TITLES[currentPage]} — Handcrafted Veg & Non-Veg pizzas, garlic breads, pasta, and casual dining at Waghodia Road, Vadodara.`
      );
    }
  }, [currentPage]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProduct(null);
        setCartOpen(false);
        setCheckoutOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Persist app state locally
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
      window.localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
      window.localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
      window.localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
      window.localStorage.setItem(STORAGE_KEYS.orderType, JSON.stringify(orderType));
      window.localStorage.setItem(
        STORAGE_KEYS.studentDiscount,
        JSON.stringify(studentDiscountApplied)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [cart, products, orders, reservations, config, orderType, studentDiscountApplied]);

  // Auto-hide toast & cart celebration
  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  useEffect(() => {
    if (!cartAddEvent) return;
    const timer = window.setTimeout(() => setCartAddEvent(null), 3400);
    return () => window.clearTimeout(timer);
  }, [cartAddEvent]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
  };

  const billing = useMemo(
    () =>
      calculateBillingSummary({
        items: cart,
        orderType,
        baseDeliveryCharge: config.deliveryFee,
        taxRate: config.taxRate,
        studentDiscountApplied,
      }),
    [cart, orderType, config.deliveryFee, config.taxRate, studentDiscountApplied]
  );

  const totalBagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleAddToCart = (
    product: Product,
    variant?: ProductVariant,
    quantity = 1,
    jainPreparation = false
  ) => {
    if (!product.available) return;
    const activeVariant = variant ?? product.variants?.[0];
    const unitPrice = activeVariant ? activeVariant.price : product.price;
    const variantLabel = activeVariant?.label;
    const cartKey = `${product.id}__${variantLabel ?? 'std'}__${jainPreparation ? 'jain' : 'reg'}`;

    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          name: product.name,
          category: product.category,
          variantLabel,
          jainPreparation,
          unitPrice,
          quantity,
          image: product.image,
          dietary: product.dietary,
        },
      ];
    });

    setCartAddEvent({
      id: Date.now() + Math.random(),
      name: product.name,
      category: product.category,
      variantLabel,
    });
  };

  const handleUpdateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handleSubmitOrder = (customer: CustomerDetails) => {
    const orderNumber = `NP-${new Date().getFullYear()}-${String(1001 + orders.length)}`;
    const finalBilling = calculateBillingSummary({
      items: cart,
      orderType: customer.orderType,
      baseDeliveryCharge: config.deliveryFee,
      taxRate: config.taxRate,
      studentDiscountApplied,
    });

    const newOrder: OrderRecord = {
      orderNumber,
      createdAt: new Date().toISOString(),
      customer,
      items: [...cart],
      billing: finalBilling,
      status: 'Received',
      paymentStatus: `${customer.paymentMethod} — Pending Collection`,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setStudentDiscountApplied(false);
    setCheckoutOpen(false);
    setCartOpen(false);
    setActiveInvoice(newOrder);
  };

  const handleCreateReservation = (
    payload: Omit<ReservationRecord, 'reservationId' | 'createdAt' | 'status'>
  ): ReservationRecord => {
    const reservationId = `RES-${new Date().getFullYear()}-${String(2001 + reservations.length)}`;
    const record: ReservationRecord = {
      ...payload,
      reservationId,
      createdAt: new Date().toISOString(),
      status: 'Confirmed',
    };
    setReservations((prev) => [record, ...prev]);
    setToastMessage(`Table reserved (${reservationId}) — Confirmed for ${payload.date}`);
    return record;
  };

  const handleUpdateReservationStatus = (
    reservationId: string,
    status: ReservationStatus
  ) => {
    setReservations((prev) =>
      prev.map((r) => (r.reservationId === reservationId ? { ...r, status } : r))
    );
  };

  const handleCancelReservation = (reservationId: string) => {
    handleUpdateReservationStatus(reservationId, 'Cancelled');
    setToastMessage(`Reservation ${reservationId} cancelled.`);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleUpdateOrderStatus = (orderNumber: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.orderNumber === orderNumber ? { ...o, status } : o))
    );
  };

  const handleResetDefaults = () => {
    setProducts(INITIAL_MENU_PRODUCTS);
    setOrders([]);
    setReservations([]);
    setCart([]);
    setConfig(DEFAULT_SITE_CONFIG);
    setOrderType('delivery');
    setStudentDiscountApplied(false);
    setToastMessage('Menu and store settings restored to defaults.');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1C1B19]">
      <PizzaIntroOverlay visible={showIntro} onFinish={handleFinishIntro} />

      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {currentPage === 'home' && (
          <HomePage
            products={products}
            config={config}
            onNavigate={navigate}
            onQuickAdd={(p) => handleAddToCart(p, p.variants?.[0], 1, false)}
            onSelectProduct={setSelectedProduct}
            onReplayIntro={() => setShowIntro(true)}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'menu' && (
          <MenuPage
            products={products}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateQty={handleUpdateCartQty}
            onSelectProduct={setSelectedProduct}
          />
        )}
        {currentPage === 'offers' && (
          <OffersPage
            billing={billing}
            config={config}
            studentDiscountApplied={studentDiscountApplied}
            onToggleStudentDiscount={setStudentDiscountApplied}
            onNavigate={navigate}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'contact' && (
          <ContactPage
            config={config}
            reservations={reservations}
            onCreateReservation={handleCreateReservation}
            onCancelReservation={handleCancelReservation}
          />
        )}
        {currentPage === 'admin' && (
          <AdminPage
            products={products}
            orders={orders}
            reservations={reservations}
            config={config}
            onUpdateProduct={handleUpdateProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onUpdateReservationStatus={handleUpdateReservationStatus}
            onUpdateConfig={setConfig}
            onViewInvoice={setActiveInvoice}
            onResetDefaults={handleResetDefaults}
          />
        )}
      </main>

      <Footer config={config} onNavigate={navigate} />

      {/* Product Detail Popup */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Slide-out Shopping Bag */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        billing={billing}
        orderType={orderType}
        studentDiscountApplied={studentDiscountApplied}
        onToggleStudentDiscount={setStudentDiscountApplied}
        onChangeOrderType={setOrderType}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
        onExploreMenu={() => navigate('menu')}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        items={cart}
        billing={billing}
        orderType={orderType}
        studentDiscountApplied={studentDiscountApplied}
        onToggleStudentDiscount={setStudentDiscountApplied}
        onChangeOrderType={setOrderType}
        onSubmitOrder={handleSubmitOrder}
      />

      {/* Printable & PDF Invoice Modal */}
      <InvoiceModal
        order={activeInvoice}
        config={config}
        onClose={() => setActiveInvoice(null)}
      />

      {/* Category-Aware Flying Dish & Celebration Toast */}
      <CartAddCelebration
        event={cartAddEvent}
        totalBagCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      {/* General Toast for Reservations & Settings */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-5 sm:bottom-5 z-40 bg-[#120E0C] text-[#FAF6EE] px-4 py-3 rounded-2xl shadow-2xl border border-[#E0B45C]/45 flex items-center justify-between sm:justify-start gap-3 text-xs font-medium no-print"
        >
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
