// app.js - GRAVCAL Enterprise E-commerce Platform
// Modular Vanilla JavaScript Application

// ============================================================================
// MODULE 1: APPLICATION STATE MANAGEMENT
// ============================================================================

const AppState = (() => {
  // Private state
  let state = {
    // Cart state
    cart: [],

    // Products state
    products: [],
    filteredProducts: [],

    // Filter state
    activeFilters: {
      category: "all",
      priceMax: 500,
      skill: "all",
      stock: "all",
    },

    // Language state
    currentLanguage: "en",

    // Checkout state
    checkoutStep: 1,
    couponApplied: false,
    couponDiscount: 0,
    couponCode: "",

    // User state
    userInfo: {
      name: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "tunisia",
    },

    // Shipping state
    shippingCost: 0,
    taxRate: 0.19,
  };

  // Language translations
  const translations = {
    en: {
      // Navigation
      "nav.home": "Home",
      "nav.equipment": "Equipment",
      "nav.athletes": "Athletes",
      "nav.education": "Education",
      "nav.testimonials": "Testimonials",
      "nav.community": "Community",

      // Language switcher
      "lang.en": "EN",
      "lang.fr": "FR",
      "lang.ar": "AR",

      // Hero section
      "hero.title": "CONTROL GRAVITY",
      "hero.subtitle": "Elite Calisthenics Equipment for Serious Athletes",
      "hero.description":
        "Professional-grade street workout equipment engineered for maximum performance, durability, and athletic progression.",
      "hero.cta.primary": "EXPLORE EQUIPMENT",
      "hero.cta.secondary": "MEET ATHLETES",

      // Products section
      "products.title": "PROFESSIONAL EQUIPMENT",
      "products.subtitle": "Engineered for elite performance and durability",

      // Filters
      "filters.title": "FILTER EQUIPMENT",
      "filters.reset": "Reset All",
      "filters.category": "Category",
      "filters.price": "Price Range",
      "filters.skill": "Skill Level",
      "filters.stock": "Stock Status",

      // Cart
      "cart.title": "YOUR CART",
      "cart.empty": "Your cart is empty",
      "cart.subtotal": "Subtotal",
      "cart.coupon.placeholder": "Enter coupon code",
      "cart.coupon.apply": "Apply",
      "cart.shipping.country": "Shipping to:",
      "cart.tax": "Tax (19%)",
      "cart.total": "TOTAL",
      "cart.checkout": "PROCEED TO CHECKOUT",

      // Checkout
      "checkout.title": "CHECKOUT",
      "checkout.step1": "Information",
      "checkout.step2": "Payment",
      "checkout.step3": "Confirmation",
      "checkout.contact": "Contact Information",
      "checkout.fullName": "Full Name",
      "checkout.email": "Email Address",
      "checkout.phone": "Phone Number",
      "checkout.shipping": "Shipping Address",
      "checkout.address": "Street Address",
      "checkout.city": "City",
      "checkout.country": "Country",
      "checkout.next": "Next: Payment",
      "checkout.prev": "Back",
      "checkout.payment": "Payment Method",
      "checkout.cod": "Cash on Delivery",
      "checkout.codDesc": "Pay when you receive your order",
      "checkout.card": "Credit/Debit Card",
      "checkout.cardDesc": "Secure online payment",
      "checkout.cardNumber": "Card Number",
      "checkout.expiry": "Expiry Date",
      "checkout.cvc": "CVC",
      "checkout.placeOrder": "Place Order",
      "checkout.success": "Order Confirmed!",
      "checkout.successMessage":
        "Thank you for your order. You will receive a confirmation email shortly.",
      "checkout.orderId": "Order ID:",
      "checkout.continue": "Continue Shopping",
      "checkout.track": "Track Order",
      "checkout.summary": "Order Summary",
      "checkout.subtotal": "Subtotal",
      "checkout.shipping": "Shipping",
      "checkout.tax": "Tax",
      "checkout.discount": "Discount",
      "checkout.total": "TOTAL",

      // Athletes
      "athletes.title": "ATHLETE AUTHORITY",
      "athletes.subtitle": "Trusted by elite athletes worldwide",
      "athletes.titles.champion": "National Street Workout Champion",
      "athletes.titles.coach": "Strength & Conditioning Coach",
      "athletes.quotes.1":
        '"GRAVCAL equipment provides the stability and precision needed for competition-level training. This is not beginner gear - this is professional hardware."',
      "athletes.quotes.2":
        '"The engineering behind GRAVCAL parallettes and rings is unmatched. My athletes achieve better form and faster progression with this equipment."',
      "athletes.stats.years": "Years Pro",
      "athletes.stats.titles": "National Titles",
      "athletes.stats.gravcal": "GRAVCAL User",
      "athletes.stats.athletes": "Athletes Trained",
      "athletes.stats.gyms": "Gym Partnerships",
      "athletes.stats.since": "Since",

      // Education
      "education.title": "PERFORMANCE EDUCATION",
      "education.subtitle": "Knowledge is power in calisthenics",
      "education.topics.equipment": "Equipment Importance",
      "education.topics.injury": "Injury Prevention",
      "education.topics.mindset": "Performance Mindset",
      "education.content.equipment":
        "Professional equipment isn't a luxury - it's a safety requirement. Proper bars, rings, and parallettes ensure correct form, reduce injury risk, and maximize training efficiency.",
      "education.content.injury":
        "70% of calisthenics injuries stem from improper equipment or technique. GRAVCAL equipment is engineered with biomechanics in mind to protect joints and tendons.",
      "education.content.mindset":
        "Elite performance requires elite tools. When your equipment doesn't fail, your mind doesn't doubt. Train with confidence using competition-grade gear.",

      // Testimonials
      "testimonials.title": "ATHLETE TESTIMONIALS",
      "testimonials.subtitle": "Real feedback from the GRAVCAL community",
      "testimonials.1.text":
        '"As a gym owner, durability is everything. After 2 years of daily use, our GRAVCAL pull-up bars show zero wear. This is industrial-grade equipment."',
      "testimonials.1.role": "Gym Owner, Tunis",
      "testimonials.2.text":
        '"The rings\' grip texture makes all the difference in muscle-up transitions. Finally, equipment that understands what athletes actually need."',
      "testimonials.2.role": "Competition Athlete",
      "testimonials.3.text":
        '"Shipping to Algeria was seamless. The equipment arrived perfectly packed. The quality exceeded my expectations - truly professional grade."',
      "testimonials.3.role": "Personal Trainer, Algiers",

      // Community
      "community.title": "JOIN THE GRAVCAL COMMUNITY",
      "community.description":
        "Get training programs, athlete interviews, and exclusive equipment launches delivered to your inbox.",
      "community.stats.athletes": "Elite Athletes",
      "community.stats.gyms": "Partner Gyms",
      "community.stats.countries": "Countries",

      // Newsletter
      "newsletter.title": "ATHLETE NEWSLETTER",
      "newsholder.email": "Your email address",
      "newsletter.select": "Select your level",
      "levels.beginner": "Beginner",
      "levels.intermediate": "Intermediate",
      "levels.advanced": "Advanced",
      "levels.elite": "Elite/Competitor",
      "newsletter.submit": "JOIN COMMUNITY",
      "newsletter.privacy":
        "By subscribing, you agree to our Privacy Policy. No spam, only value.",

      // Footer
      "footer.tagline": "Gravity + Calisthenics",
      "footer.manifesto":
        "We engineer equipment for athletes who refuse to compromise. Professional grade. Competition proven. Gravity controlled.",
      "footer.equipment": "EQUIPMENT",
      "footer.pullup": "Pull-Up Systems",
      "footer.parallettes": "Parallettes",
      "footer.rings": "Rings",
      "footer.bands": "Resistance Bands",
      "footer.weighted": "Weighted Equipment",
      "footer.company": "COMPANY",
      "footer.athletes": "Athletes",
      "footer.education": "Education",
      "footer.testimonials": "Testimonials",
      "footer.community": "Community",
      "footer.contact": "Contact",
      "footer.support": "SUPPORT",
      "footer.shipping": "Shipping Policy",
      "footer.returns": "Returns & Warranty",
      "footer.size": "Size Guide",
      "footer.faq": "FAQ",
      "footer.wholesale": "Wholesale",
      "footer.legal": "LEGAL",
      "footer.terms": "Terms of Service",
      "footer.privacy": "Privacy Policy",
      "footer.cookies": "Cookie Policy",
      "footer.compliance": "Compliance",
      "footer.follow": "Follow GRAVCAL:",
      "footer.copyright":
        "© 2023 GRAVCAL. All rights reserved. Gravity + Calisthenics is a registered trademark.",
      "footer.location": "Manufactured in Tunisia. Distributed worldwide.",
    },

    fr: {
      // French translations would go here
      "nav.home": "Accueil",
      "nav.equipment": "Équipement",
      // ... more French translations
    },

    ar: {
      // Arabic translations would go here
      "nav.home": "الرئيسية",
      "nav.equipment": "المعدات",
      // ... more Arabic translations
    },
  };

  // Initialize state from localStorage
  const init = () => {
    const savedCart = localStorage.getItem("gravcal_cart");
    const savedLanguage = localStorage.getItem("gravcal_language");

    if (savedCart) {
      state.cart = JSON.parse(savedCart);
    }

    if (savedLanguage) {
      state.currentLanguage = savedLanguage;
    }

    // Load products
    loadProducts();

    // Apply RTL if Arabic
    if (state.currentLanguage === "ar") {
      document.body.classList.add("rtl");
      document.body.dir = "rtl";
    }
  };

  // Load product data
  const loadProducts = () => {
    // This would typically come from an API
    // For now, we'll use sample data
    state.products = [
      {
        id: "GC-PU-001",
        name: "TITAN Pull-Up Bar",
        category: "pullup",
        price: 189.99,
        stock: 15,
        skillLevel: "intermediate",
        difficulty: "Intermediate",
        athleteUsage: "Competition",
        images: [
          "https://images.unsplash.com/photo-1598974357801-cbca100e5d10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Professional-grade pull-up bar with competition width and reinforced steel construction.",
        specifications: {
          material: "Steel with anti-rust coating",
          width: "120cm",
          maxWeight: "200kg",
          gripType: "Knurled",
          installation: "Wall-mounted",
        },
      },
      {
        id: "GC-PA-002",
        name: "PRECISION Parallettes",
        category: "parallettes",
        price: 89.99,
        stock: 25,
        skillLevel: "beginner",
        difficulty: "Beginner to Advanced",
        athleteUsage: "Training",
        images: [
          "https://images.unsplash.com/photo-1596357395217-80de13130e92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Adjustable height parallettes for L-sits, handstands, and push-up variations.",
        specifications: {
          material: "Aircraft-grade aluminum",
          height: "Adjustable 30-50cm",
          baseWidth: "60cm",
          maxWeight: "150kg",
          gripDiameter: "3.5cm",
        },
      },
      {
        id: "GC-RI-003",
        name: "COMPETITION Rings",
        category: "rings",
        price: 129.99,
        stock: 8,
        skillLevel: "advanced",
        difficulty: "Advanced",
        athleteUsage: "Competition",
        images: [
          "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Professional gymnastics rings with competition-standard grip and straps.",
        specifications: {
          material: "Maple wood with non-slip finish",
          diameter: "28cm",
          strapLength: "5m",
          maxWeight: "250kg",
          buckleType: "Competition quick-adjust",
        },
      },
      {
        id: "GC-RB-004",
        name: "RESISTANCE Band Set",
        category: "bands",
        price: 59.99,
        stock: 40,
        skillLevel: "beginner",
        difficulty: "All Levels",
        athleteUsage: "Rehabilitation",
        images: [
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Complete set of 5 resistance bands for progressive strength training.",
        specifications: {
          material: "Natural latex",
          resistance: "10-50kg per band",
          length: "120cm",
          includes: "5 bands, door anchor, carrying bag",
          colorCoded: "Yes",
        },
      },
      {
        id: "GC-WE-005",
        name: "WEIGHTED Vest",
        category: "weighted",
        price: 149.99,
        stock: 12,
        skillLevel: "intermediate",
        difficulty: "Intermediate to Elite",
        athleteUsage: "Strength",
        images: [
          "https://images.unsplash.com/photo-1598974357801-cbca100e5d10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Adjustable weighted vest for pull-up and dip progression.",
        specifications: {
          material: "Neoprene with steel weights",
          maxWeight: "40kg",
          adjustable: "1kg increments",
          sizes: "S-XXL",
          color: "Black",
        },
      },
      {
        id: "GC-AC-006",
        name: "GRIP Strength Trainer",
        category: "accessories",
        price: 34.99,
        stock: 50,
        skillLevel: "all",
        difficulty: "All Levels",
        athleteUsage: "Training",
        images: [
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description: "Portable grip strengthener for forearm development.",
        specifications: {
          material: "Steel spring with foam grip",
          resistance: "Adjustable 10-60kg",
          color: "Red",
          portable: "Yes",
          warranty: "2 years",
        },
      },
      {
        id: "GC-PU-007",
        name: "FREESTANDING Pull-Up Rig",
        category: "pullup",
        price: 459.99,
        stock: 5,
        skillLevel: "elite",
        difficulty: "Elite",
        athleteUsage: "Gym",
        images: [
          "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description: "Commercial-grade freestanding pull-up and dip station.",
        specifications: {
          material: '3" steel tubing',
          dimensions: "240x240x240cm",
          maxWeight: "300kg",
          stations: "Pull-up, dip, knee raise",
          installation: "Free-standing, no wall needed",
        },
      },
      {
        id: "GC-PA-008",
        name: "TRAVEL Parallettes",
        category: "parallettes",
        price: 69.99,
        stock: 30,
        skillLevel: "beginner",
        difficulty: "Beginner",
        athleteUsage: "Travel",
        images: [
          "https://images.unsplash.com/photo-1596357395217-80de13130e92?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Compact, travel-friendly parallettes for training anywhere.",
        specifications: {
          material: "Aircraft-grade aluminum",
          collapsedSize: "50x15x10cm",
          weight: "2.5kg",
          maxWeight: "120kg",
          includes: "Carry bag",
        },
      },
      {
        id: "GC-RI-009",
        name: "TRAINING Rings",
        category: "rings",
        price: 89.99,
        stock: 20,
        skillLevel: "intermediate",
        difficulty: "Intermediate",
        athleteUsage: "Training",
        images: [
          "https://images.unsplash.com/photo-1536922246289-88c42f957773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description: "Durable training rings for home and gym use.",
        specifications: {
          material: "Plastic with textured grip",
          strapLength: "4m",
          maxWeight: "150kg",
          mounting: "Tree, beam, or pull-up bar",
          color: "Black",
        },
      },
      {
        id: "GC-RB-010",
        name: "HEAVY Resistance Bands",
        category: "bands",
        price: 79.99,
        stock: 18,
        skillLevel: "advanced",
        difficulty: "Advanced",
        athleteUsage: "Strength",
        images: [
          "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description: "Extra heavy resistance bands for advanced athletes.",
        specifications: {
          material: "Extra thick latex",
          resistance: "50-100kg per band",
          length: "100cm",
          includes: "3 heavy bands, handles",
          color: "Black",
        },
      },
      {
        id: "GC-WE-011",
        name: "DIP BELT",
        category: "weighted",
        price: 49.99,
        stock: 35,
        skillLevel: "intermediate",
        difficulty: "Intermediate",
        athleteUsage: "Strength",
        images: [
          "https://images.unsplash.com/photo-1598974357801-cbca100e5d10?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description: "Heavy-duty dip belt for weighted calisthenics.",
        specifications: {
          material: "Nylon belt, steel chain",
          maxWeight: "100kg",
          chainLength: "Adjustable",
          padding: "Extra thick",
          color: "Black/Red",
        },
      },
      {
        id: "GC-AC-012",
        name: "WRIST WRAPS",
        category: "accessories",
        price: 24.99,
        stock: 60,
        skillLevel: "all",
        difficulty: "All Levels",
        athleteUsage: "Protection",
        images: [
          "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        ],
        description:
          "Professional wrist wraps for support during heavy training.",
        specifications: {
          material: "Neoprene/velcro",
          length: "45cm",
          supportLevel: "Medium",
          colors: "Black, Red, Blue",
          washable: "Yes",
        },
      },
    ];

    state.filteredProducts = [...state.products];
  };

  // Public API
  return {
    // State getters
    getCart: () => [...state.cart],
    getProducts: () => [...state.products],
    getFilteredProducts: () => [...state.filteredProducts],
    getActiveFilters: () => ({ ...state.activeFilters }),
    getCurrentLanguage: () => state.currentLanguage,
    getCheckoutStep: () => state.checkoutStep,
    getCouponDiscount: () => state.couponDiscount,
    getUserInfo: () => ({ ...state.userInfo }),
    getShippingCost: () => state.shippingCost,
    getTaxRate: () => state.taxRate,
    getTranslation: (key) => translations[state.currentLanguage]?.[key] || key,

    // State setters
    setCart: (newCart) => {
      state.cart = [...newCart];
      localStorage.setItem("gravcal_cart", JSON.stringify(state.cart));
    },

    setFilteredProducts: (products) => {
      state.filteredProducts = [...products];
    },

    setActiveFilter: (filter, value) => {
      state.activeFilters[filter] = value;
    },

    setLanguage: (lang) => {
      state.currentLanguage = lang;
      localStorage.setItem("gravcal_language", lang);

      // Update RTL
      if (lang === "ar") {
        document.body.classList.add("rtl");
        document.body.dir = "rtl";
      } else {
        document.body.classList.remove("rtl");
        document.body.dir = "ltr";
      }
    },

    setCheckoutStep: (step) => {
      state.checkoutStep = step;
    },

    setCouponDiscount: (discount) => {
      state.couponDiscount = discount;
      state.couponApplied = discount > 0;
    },

    setUserInfo: (info) => {
      state.userInfo = { ...state.userInfo, ...info };
    },

    setShippingCost: (cost) => {
      state.shippingCost = cost;
    },

    // Initialize
    init,
  };
})();

// ============================================================================
// MODULE 2: CART MANAGEMENT
// ============================================================================

const CartManager = (() => {
  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    const cart = AppState.getCart();
    const existingItemIndex = cart.findIndex((item) => item.id === product.id);

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.push({
        ...product,
        quantity,
        addedAt: new Date().toISOString(),
      });
    }

    AppState.setCart(cart);
    updateCartDisplay();
    showNotification("Item added to cart!", "success");
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    const cart = AppState.getCart().filter((item) => item.id !== productId);
    AppState.setCart(cart);
    updateCartDisplay();
    showNotification("Item removed from cart", "info");
  };

  // Update item quantity
  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    const cart = AppState.getCart().map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );

    AppState.setCart(cart);
    updateCartDisplay();
  };

  // Calculate cart totals
  const calculateTotals = () => {
    const cart = AppState.getCart();
    const couponDiscount = AppState.getCouponDiscount();
    const shippingCost = AppState.getShippingCost();
    const taxRate = AppState.getTaxRate();

    // Calculate subtotal
    const subtotal = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    // Calculate tax
    const taxableAmount = subtotal - couponDiscount;
    const tax = taxableAmount > 0 ? taxableAmount * taxRate : 0;

    // Calculate total
    const total = subtotal + shippingCost + tax - couponDiscount;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      shipping: parseFloat(shippingCost.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      discount: parseFloat(couponDiscount.toFixed(2)),
      total: parseFloat(total.toFixed(2)),
    };
  };

  // Apply coupon code
  const applyCoupon = (code) => {
    const validCoupons = {
      GRAVCAL10: 0.1, // 10% discount
      ELITE15: 0.15, // 15% discount
      TUNISIA20: 0.2, // 20% discount
    };

    const discountPercentage = validCoupons[code.toUpperCase()];

    if (discountPercentage) {
      const cart = AppState.getCart();
      const subtotal = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
      );
      const discount = subtotal * discountPercentage;

      AppState.setCouponDiscount(discount);
      updateCartDisplay();

      return {
        success: true,
        message: `Coupon applied! ${discountPercentage * 100}% discount`,
        discount,
      };
    }

    return {
      success: false,
      message: "Invalid coupon code",
      discount: 0,
    };
  };

  // Clear coupon
  const clearCoupon = () => {
    AppState.setCouponDiscount(0);
    updateCartDisplay();
  };

  // Calculate shipping cost based on country
  const calculateShipping = (country) => {
    const shippingRates = {
      tunisia: 0,
      algeria: 15,
      morocco: 20,
      europe: 30,
      international: 50,
    };

    const cost = shippingRates[country] || 50;
    AppState.setShippingCost(cost);
    updateCartDisplay();

    return cost;
  };

  // Update cart display
  const updateCartDisplay = () => {
    const cart = AppState.getCart();
    const totals = calculateTotals();

    // Update cart counter
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-counter").textContent = totalItems;

    // Update cart items in mini-cart
    updateCartItemsDisplay();

    // Update cart summary
    document.getElementById(
      "cart-subtotal"
    ).textContent = `${totals.subtotal.toFixed(2)} DT`;
    document.getElementById("tax-amount").textContent = `${totals.tax.toFixed(
      2
    )} DT`;
    document.getElementById("cart-total").textContent = `${totals.total.toFixed(
      2
    )} DT`;

    // Update checkout summary if checkout is active
    if (
      document.getElementById("checkout-container").classList.contains("active")
    ) {
      updateCheckoutDisplay();
    }
  };

  // Update cart items display
  const updateCartItemsDisplay = () => {
    const cart = AppState.getCart();
    const cartItemsElement = document.getElementById("cart-items");
    const cartEmptyElement = document.getElementById("cart-empty");

    if (cart.length === 0) {
      cartEmptyElement.style.display = "block";
      cartItemsElement.innerHTML = "";
      cartItemsElement.appendChild(cartEmptyElement);
      return;
    }

    cartEmptyElement.style.display = "none";

    const itemsHTML = cart
      .map(
        (item) => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.images[0]}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price.toFixed(
                      2
                    )} DT</div>
                </div>
                <div class="cart-item-controls">
                    <button class="quantity-btn minus" onclick="CartManager.updateQuantity('${
                      item.id
                    }', ${item.quantity - 1})">-</button>
                    <span class="quantity-display">${item.quantity}</span>
                    <button class="quantity-btn plus" onclick="CartManager.updateQuantity('${
                      item.id
                    }', ${item.quantity + 1})">+</button>
                    <button class="remove-item" onclick="CartManager.removeFromCart('${
                      item.id
                    }')">&times;</button>
                </div>
            </div>
        `
      )
      .join("");

    cartItemsElement.innerHTML = itemsHTML;
  };

  // Update checkout display
  const updateCheckoutDisplay = () => {
    const cart = AppState.getCart();
    const totals = calculateTotals();
    const checkoutItemsElement = document.getElementById("checkout-items");

    // Update checkout items
    const itemsHTML = cart
      .map(
        (item) => `
            <div class="summary-item">
                <div class="summary-item-info">
                    <div class="summary-item-title">${item.name}</div>
                    <div class="summary-item-quantity">Qty: ${
                      item.quantity
                    }</div>
                </div>
                <div class="summary-item-price">${(
                  item.price * item.quantity
                ).toFixed(2)} DT</div>
            </div>
        `
      )
      .join("");

    checkoutItemsElement.innerHTML = itemsHTML;

    // Update checkout totals
    document.getElementById(
      "checkout-subtotal"
    ).textContent = `${totals.subtotal.toFixed(2)} DT`;
    document.getElementById(
      "checkout-shipping"
    ).textContent = `${totals.shipping.toFixed(2)} DT`;
    document.getElementById("checkout-tax").textContent = `${totals.tax.toFixed(
      2
    )} DT`;
    document.getElementById(
      "checkout-discount"
    ).textContent = `-${totals.discount.toFixed(2)} DT`;
    document.getElementById(
      "checkout-total"
    ).textContent = `${totals.total.toFixed(2)} DT`;
  };

  // Clear cart
  const clearCart = () => {
    AppState.setCart([]);
    AppState.setCouponDiscount(0);
    updateCartDisplay();
    showNotification("Cart cleared", "info");
  };

  // Public API
  return {
    addToCart,
    removeFromCart,
    updateQuantity,
    calculateTotals,
    applyCoupon,
    clearCoupon,
    calculateShipping,
    updateCartDisplay,
    clearCart,
  };
})();

// ============================================================================
// MODULE 3: PRODUCT FILTERING ENGINE
// ============================================================================

const ProductFilter = (() => {
  // Apply filters
  const applyFilters = () => {
    const products = AppState.getProducts();
    const filters = AppState.getActiveFilters();

    let filtered = [...products];

    // Category filter
    if (filters.category !== "all") {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Price filter
    filtered = filtered.filter((product) => product.price <= filters.priceMax);

    // Skill level filter
    if (filters.skill !== "all") {
      filtered = filtered.filter(
        (product) => product.skillLevel === filters.skill
      );
    }

    // Stock filter
    if (filters.stock === "in-stock") {
      filtered = filtered.filter((product) => product.stock > 10);
    } else if (filters.stock === "low-stock") {
      filtered = filtered.filter(
        (product) => product.stock > 0 && product.stock <= 10
      );
    }

    AppState.setFilteredProducts(filtered);
    renderProducts();
    updateProductsCount();
  };

  // Reset all filters
  const resetFilters = () => {
    AppState.setActiveFilter("category", "all");
    AppState.setActiveFilter("priceMax", 500);
    AppState.setActiveFilter("skill", "all");
    AppState.setActiveFilter("stock", "all");

    // Update UI
    document.querySelectorAll(".filter-option.active").forEach((btn) => {
      if (btn.dataset.value !== "all") {
        btn.classList.remove("active");
      }
    });

    document.getElementById("price-range").value = 500;
    document.getElementById("price-max").textContent = "500 DT";

    applyFilters();
  };

  // Render products
  const renderProducts = () => {
    const products = AppState.getFilteredProducts();
    const grid = document.getElementById("products-grid");

    const productsHTML = products
      .map((product) => {
        const stockStatus =
          product.stock > 10
            ? "in-stock"
            : product.stock > 0
            ? "low-stock"
            : "out-of-stock";
        const stockText =
          product.stock > 10
            ? "In Stock"
            : product.stock > 0
            ? `Low Stock (${product.stock})`
            : "Out of Stock";

        return `
                <div class="product-card" data-category="${
                  product.category
                }" data-price="${product.price}" data-skill="${
          product.skillLevel
        }">
                    <div class="product-badge ${stockStatus}">${stockText}</div>
                    <div class="product-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                    </div>
                    <div class="product-content">
                        <div class="product-category">${product.category.toUpperCase()}</div>
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${
                          product.description
                        }</p>
                        
                        <div class="product-specs">
                            <span class="spec-tag">${product.difficulty}</span>
                            <span class="spec-tag">${
                              product.athleteUsage
                            }</span>
                            <span class="spec-tag">${
                              product.specifications.material.split(" ")[0]
                            }</span>
                        </div>
                        
                        <div class="product-footer">
                            <div class="product-price">
                                <span class="currency">DT</span> ${product.price.toFixed(
                                  2
                                )}
                            </div>
                            <div class="product-actions">
                                <button class="view-details" onclick="ProductUI.showProductDetail('${
                                  product.id
                                }')">
                                    Details
                                </button>
                                <button class="add-to-cart" onclick="CartManager.addToCart(${JSON.stringify(
                                  product
                                ).replace(/"/g, "&quot;")}, 1)" ${
          product.stock === 0 ? "disabled" : ""
        }>
                                    ${
                                      product.stock === 0
                                        ? "Out of Stock"
                                        : "Add to Cart"
                                    }
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
      })
      .join("");

    grid.innerHTML = productsHTML;
  };

  // Update products count
  const updateProductsCount = () => {
    const products = AppState.getFilteredProducts();
    const countElement = document.getElementById("products-count");
    countElement.textContent = `${products.length} products found`;
  };

  // Initialize filter event listeners
  const initFilters = () => {
    // Category filter buttons
    document.querySelectorAll('[data-filter="category"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll('[data-filter="category"]')
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        AppState.setActiveFilter("category", btn.dataset.value);
        applyFilters();
      });
    });

    // Price range slider
    const priceSlider = document.getElementById("price-range");
    const priceMaxElement = document.getElementById("price-max");

    priceSlider.addEventListener("input", () => {
      const maxPrice = parseInt(priceSlider.value);
      priceMaxElement.textContent = `${maxPrice} DT`;
      AppState.setActiveFilter("priceMax", maxPrice);
      applyFilters();
    });

    // Skill level filter buttons
    document.querySelectorAll('[data-filter="skill"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll('[data-filter="skill"]')
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        AppState.setActiveFilter("skill", btn.dataset.value);
        applyFilters();
      });
    });

    // Stock filter buttons
    document.querySelectorAll('[data-filter="stock"]').forEach((btn) => {
      btn.addEventListener("click", () => {
        document
          .querySelectorAll('[data-filter="stock"]')
          .forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        AppState.setActiveFilter("stock", btn.dataset.value);
        applyFilters();
      });
    });

    // Reset filters button
    document
      .getElementById("reset-filters")
      .addEventListener("click", resetFilters);
  };

  // Public API
  return {
    applyFilters,
    resetFilters,
    renderProducts,
    updateProductsCount,
    initFilters,
  };
})();

// ============================================================================
// MODULE 4: LANGUAGE MANAGEMENT
// ============================================================================

const LanguageManager = (() => {
  // Apply translations to the page
  const applyTranslations = () => {
    const language = AppState.getCurrentLanguage();

    // Update language buttons
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.remove("active");
      if (btn.dataset.lang === language) {
        btn.classList.add("active");
      }
    });

    // Update all translatable elements
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.getAttribute("data-i18n");
      const translation = AppState.getTranslation(key);
      element.textContent = translation;
    });

    // Update placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      const key = element.getAttribute("data-i18n-placeholder");
      const translation = AppState.getTranslation(key);
      element.setAttribute("placeholder", translation);
    });

    // Update RTL
    if (language === "ar") {
      document.body.classList.add("rtl");
      document.body.dir = "rtl";
    } else {
      document.body.classList.remove("rtl");
      document.body.dir = "ltr";
    }
  };

  // Change language
  const changeLanguage = (language) => {
    AppState.setLanguage(language);
    applyTranslations();
    showNotification(`Language changed to ${language.toUpperCase()}`, "info");
  };

  // Initialize language switcher
  const initLanguageSwitcher = () => {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        changeLanguage(btn.dataset.lang);
      });
    });
  };

  // Public API
  return {
    applyTranslations,
    changeLanguage,
    initLanguageSwitcher,
  };
})();

// ============================================================================
// MODULE 5: CHECKOUT SYSTEM
// ============================================================================

const CheckoutManager = (() => {
  // Initialize checkout
  const initCheckout = () => {
    setupStepNavigation();
    setupPaymentToggle();
    setupFormValidation();
    setupOrderSubmission();
  };

  // Setup step navigation
  const setupStepNavigation = () => {
    // Next step buttons
    document.getElementById("next-step-1").addEventListener("click", () => {
      if (validateStep1()) {
        goToStep(2);
      }
    });

    document.getElementById("next-step-2").addEventListener("click", () => {
      if (validateStep2()) {
        processOrder();
      }
    });

    // Previous step buttons
    document.getElementById("prev-step-2").addEventListener("click", () => {
      goToStep(1);
    });

    // Continue shopping button
    document
      .getElementById("continue-shopping")
      .addEventListener("click", () => {
        document.getElementById("checkout").classList.remove("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
  };

  // Setup payment method toggle
  const setupPaymentToggle = () => {
    const cardPayment = document.getElementById("card");
    const cardDetails = document.getElementById("card-details");

    cardPayment.addEventListener("change", () => {
      if (cardPayment.checked) {
        cardDetails.style.display = "block";
      }
    });

    document.getElementById("cod").addEventListener("change", () => {
      cardDetails.style.display = "none";
    });
  };

  // Setup form validation
  const setupFormValidation = () => {
    const form = document.getElementById("checkout-form");

    // Real-time validation
    document.getElementById("full-name").addEventListener("blur", validateName);
    document.getElementById("email").addEventListener("blur", validateEmail);
    document.getElementById("phone").addEventListener("blur", validatePhone);
    document
      .getElementById("address")
      .addEventListener("blur", validateAddress);
    document.getElementById("city").addEventListener("blur", validateCity);
  };

  // Validate step 1
  const validateStep1 = () => {
    const isValid =
      validateName() &&
      validateEmail() &&
      validatePhone() &&
      validateAddress() &&
      validateCity();

    if (isValid) {
      // Save user info
      AppState.setUserInfo({
        name: document.getElementById("full-name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        country: document.getElementById("country").value,
      });
    }

    return isValid;
  };

  // Validate step 2
  const validateStep2 = () => {
    const cardPayment = document.getElementById("card").checked;

    if (cardPayment) {
      return validateCardDetails();
    }

    return true;
  };

  // Individual validation functions
  const validateName = () => {
    const input = document.getElementById("full-name");
    const error = document.getElementById("name-error");
    const name = input.value.trim();

    if (name.length < 2) {
      showError(input, error, "Name must be at least 2 characters");
      return false;
    }

    clearError(input, error);
    return true;
  };

  const validateEmail = () => {
    const input = document.getElementById("email");
    const error = document.getElementById("email-error");
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      showError(input, error, "Please enter a valid email address");
      return false;
    }

    clearError(input, error);
    return true;
  };

  const validatePhone = () => {
    const input = document.getElementById("phone");
    const error = document.getElementById("phone-error");
    const phone = input.value.trim();
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;

    if (!phoneRegex.test(phone)) {
      showError(input, error, "Please enter a valid phone number");
      return false;
    }

    clearError(input, error);
    return true;
  };

  const validateAddress = () => {
    const input = document.getElementById("address");
    const error = document.getElementById("address-error");
    const address = input.value.trim();

    if (address.length < 5) {
      showError(input, error, "Please enter a valid address");
      return false;
    }

    clearError(input, error);
    return true;
  };

  const validateCity = () => {
    const input = document.getElementById("city");
    const error = document.getElementById("city-error");
    const city = input.value.trim();

    if (city.length < 2) {
      showError(input, error, "Please enter a valid city");
      return false;
    }

    clearError(input, error);
    return true;
  };

  const validateCardDetails = () => {
    const cardNumber = document.getElementById("card-number").value.trim();
    const cardExpiry = document.getElementById("card-expiry").value.trim();
    const cardCVC = document.getElementById("card-cvc").value.trim();

    // Simple validation - in a real app, use a proper payment processor
    if (!cardNumber || cardNumber.replace(/\s/g, "").length !== 16) {
      showNotification("Please enter a valid 16-digit card number", "error");
      return false;
    }

    if (!cardExpiry || !/^\d{2}\/\d{2}$/.test(cardExpiry)) {
      showNotification("Please enter a valid expiry date (MM/YY)", "error");
      return false;
    }

    if (!cardCVC || cardCVC.length !== 3) {
      showNotification("Please enter a valid 3-digit CVC", "error");
      return false;
    }

    return true;
  };

  // Show error
  const showError = (input, errorElement, message) => {
    input.classList.add("error");
    errorElement.textContent = message;
    errorElement.classList.add("show");
  };

  // Clear error
  const clearError = (input, errorElement) => {
    input.classList.remove("error");
    errorElement.classList.remove("show");
  };

  // Go to specific step
  const goToStep = (step) => {
    // Update step indicators
    document.querySelectorAll(".step").forEach((stepElement) => {
      stepElement.classList.remove("active");
      if (parseInt(stepElement.dataset.step) === step) {
        stepElement.classList.add("active");
      }
    });

    // Update step content
    document.querySelectorAll(".checkout-step").forEach((stepContent) => {
      stepContent.classList.remove("active");
      if (stepContent.id === `step-${step}`) {
        stepContent.classList.add("active");
      }
    });

    // Scroll to top of checkout
    document.getElementById("checkout").scrollIntoView({ behavior: "smooth" });
  };

  // Process order
  const processOrder = () => {
    const cart = AppState.getCart();

    if (cart.length === 0) {
      showNotification("Your cart is empty", "error");
      return;
    }

    // Generate order ID
    const orderId = `GC-${new Date().getFullYear()}-${Math.floor(
      Math.random() * 1000
    )
      .toString()
      .padStart(3, "0")}`;
    document.getElementById("order-id").textContent = orderId;

    // Go to confirmation step
    goToStep(3);

    // Clear cart
    setTimeout(() => {
      CartManager.clearCart();
    }, 3000);

    // Show success notification
    showNotification("Order placed successfully!", "success");
  };

  // Setup order submission
  const setupOrderSubmission = () => {
    const startCheckoutBtn = document.getElementById("start-checkout");

    startCheckoutBtn.addEventListener("click", () => {
      const cart = AppState.getCart();

      if (cart.length === 0) {
        showNotification("Your cart is empty", "error");
        return;
      }

      // Show checkout section
      document.getElementById("checkout").classList.add("active");

      // Scroll to checkout
      setTimeout(() => {
        document
          .getElementById("checkout")
          .scrollIntoView({ behavior: "smooth" });
      }, 100);
    });
  };

  // Public API
  return {
    initCheckout,
    goToStep,
    processOrder,
  };
})();

// ============================================================================
// MODULE 6: PRODUCT UI & MODAL
// ============================================================================

const ProductUI = (() => {
  // Show product detail modal
  const showProductDetail = (productId) => {
    const products = AppState.getProducts();
    const product = products.find((p) => p.id === productId);

    if (!product) return;

    const modal = document.getElementById("product-modal");
    const overlay = document.getElementById("product-modal-overlay");

    const stockStatus =
      product.stock > 10
        ? "in-stock"
        : product.stock > 0
        ? "low-stock"
        : "out-of-stock";
    const stockText =
      product.stock > 10
        ? "In Stock"
        : product.stock > 0
        ? `Low Stock (${product.stock})`
        : "Out of Stock";

    // Create modal content
    const modalContent = `
            <div class="product-modal-content">
                <button class="modal-close" onclick="ProductUI.closeProductDetail()">&times;</button>
                
                <div class="product-detail">
                    <div class="product-detail-image">
                        <img src="${product.images[0]}" alt="${product.name}">
                    </div>
                    
                    <div class="product-detail-info">
                        <div class="product-badge ${stockStatus}">${stockText}</div>
                        <div class="product-category">${product.category.toUpperCase()}</div>
                        <h2>${product.name}</h2>
                        
                        <div class="product-price-large">
                            <span class="currency">DT</span> ${product.price.toFixed(
                              2
                            )}
                        </div>
                        
                        <div class="product-specs-detail">
                            <div class="spec-item">
                                <span class="spec-label">Difficulty:</span>
                                <span class="spec-value">${
                                  product.difficulty
                                }</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-label">Athlete Usage:</span>
                                <span class="spec-value">${
                                  product.athleteUsage
                                }</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-label">Material:</span>
                                <span class="spec-value">${
                                  product.specifications.material
                                }</span>
                            </div>
                            <div class="spec-item">
                                <span class="spec-label">Max Weight:</span>
                                <span class="spec-value">${
                                  product.specifications.maxWeight
                                }</span>
                            </div>
                        </div>
                        
                        <p class="product-description-full">${
                          product.description
                        }</p>
                        
                        <div class="product-actions-large">
                            <button class="btn btn-secondary" onclick="ProductUI.closeProductDetail()">
                                Close
                            </button>
                            <button class="btn btn-primary" onclick="CartManager.addToCart(${JSON.stringify(
                              product
                            ).replace(
                              /"/g,
                              "&quot;"
                            )}, 1); ProductUI.closeProductDetail();" ${
      product.stock === 0 ? "disabled" : ""
    }>
                                ${
                                  product.stock === 0
                                    ? "Out of Stock"
                                    : "Add to Cart"
                                }
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

    modal.innerHTML = modalContent;
    modal.classList.add("active");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  // Close product detail modal
  const closeProductDetail = () => {
    const modal = document.getElementById("product-modal");
    const overlay = document.getElementById("product-modal-overlay");

    modal.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  };

  // Initialize product modal
  const initProductModal = () => {
    const overlay = document.getElementById("product-modal-overlay");

    overlay.addEventListener("click", closeProductDetail);

    // Close modal on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeProductDetail();
      }
    });
  };

  // Public API
  return {
    showProductDetail,
    closeProductDetail,
    initProductModal,
  };
})();

// ============================================================================
// MODULE 7: UI UTILITIES & NOTIFICATIONS
// ============================================================================

const UIUtilities = (() => {
  // Show notification
  const showNotification = (message, type = "info") => {
    // Remove existing notification
    const existingNotification = document.querySelector(".notification");
    if (existingNotification) {
      existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;

    // Add styles
    const style = document.createElement("style");
    style.textContent = `
            .notification {
                position: fixed;
                top: 100px;
                right: 20px;
                background: var(--gray-dark);
                color: white;
                padding: 1rem 1.5rem;
                border-radius: var(--radius-md);
                border-left: 4px solid var(--accent-primary);
                box-shadow: var(--shadow-lg);
                z-index: var(--z-toast);
                display: flex;
                align-items: center;
                gap: 1rem;
                animation: slideIn 0.3s ease-out;
                max-width: 400px;
            }
            
            .notification-success {
                border-left-color: #00ff00;
            }
            
            .notification-error {
                border-left-color: #ff0000;
            }
            
            .notification-warning {
                border-left-color: #ff9900;
            }
            
            .notification-close {
                background: transparent;
                border: none;
                color: rgba(255, 255, 255, 0.7);
                font-size: 1.5rem;
                cursor: pointer;
                line-height: 1;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            
            .notification-close:hover {
                color: white;
            }
            
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;

    document.head.appendChild(style);
    document.body.appendChild(notification);

    // Add close functionality
    notification
      .querySelector(".notification-close")
      .addEventListener("click", () => {
        notification.remove();
      });

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.remove();
      }
    }, 5000);
  };

  // Initialize navbar scroll behavior
  const initNavbarScroll = () => {
    const navbar = document.getElementById("main-navbar");
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
      const currentScroll = window.pageYOffset;

      // Shrink navbar on scroll
      if (currentScroll > 100) {
        navbar.classList.add("shrink");
      } else {
        navbar.classList.remove("shrink");
      }

      // Hide navbar on scroll down, show on scroll up
      if (currentScroll > lastScroll && currentScroll > 200) {
        navbar.style.transform = "translateY(-100%)";
      } else {
        navbar.style.transform = "translateY(0)";
      }

      lastScroll = currentScroll;
    });
  };

  // Initialize cart toggle
  const initCartToggle = () => {
    const cartToggle = document.getElementById("cart-toggle");
    const cartClose = document.getElementById("cart-close");
    const cartOverlay = document.getElementById("cart-overlay");
    const cart = document.getElementById("mini-cart");

    cartToggle.addEventListener("click", () => {
      cart.classList.add("active");
      cartOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    });

    cartClose.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);

    // Close cart on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCart();
      }
    });
  };

  // Close cart
  const closeCart = () => {
    const cart = document.getElementById("mini-cart");
    const overlay = document.getElementById("cart-overlay");

    cart.classList.remove("active");
    overlay.classList.remove("active");
    document.body.style.overflow = "auto";
  };

  // Initialize newsletter form
  const initNewsletterForm = () => {
    const form = document.getElementById("newsletter-form");

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const email = document.getElementById("newsletter-email").value;
      const level = document.getElementById("newsletter-level").value;

      if (!email || !level) {
        showNotification("Please fill in all fields", "error");
        return;
      }

      // Simulate form submission
      showNotification(
        "Thank you for joining the GRAVCAL community!",
        "success"
      );
      form.reset();
    });
  };

  // Initialize coupon functionality
  const initCouponFunctionality = () => {
    const applyCouponBtn = document.getElementById("apply-coupon");
    const couponInput = document.getElementById("coupon-input");
    const couponMessage = document.getElementById("coupon-message");

    applyCouponBtn.addEventListener("click", () => {
      const result = CartManager.applyCoupon(couponInput.value);

      couponMessage.textContent = result.message;
      couponMessage.className =
        "coupon-message " + (result.success ? "success" : "error");
      couponMessage.style.display = "block";

      if (result.success) {
        couponInput.value = "";
      }
    });
  };

  // Initialize shipping calculation
  const initShippingCalculation = () => {
    const shippingCountry = document.getElementById("shipping-country");
    const shippingCostElement = document.getElementById("shipping-cost");

    shippingCountry.addEventListener("change", () => {
      const cost = CartManager.calculateShipping(shippingCountry.value);
      shippingCostElement.textContent = `${cost.toFixed(2)} DT`;
    });
  };

  // Initialize smooth scrolling
  const initSmoothScrolling = () => {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        e.preventDefault();

        const targetId = this.getAttribute("href");
        if (targetId === "#") return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const navbarHeight =
            document.getElementById("main-navbar").offsetHeight;
          const targetPosition = targetElement.offsetTop - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      });
    });
  };

  // Public API
  return {
    showNotification,
    initNavbarScroll,
    initCartToggle,
    closeCart,
    initNewsletterForm,
    initCouponFunctionality,
    initShippingCalculation,
    initSmoothScrolling,
  };
})();

// ============================================================================
// APPLICATION INITIALIZATION
// ============================================================================

// Global namespace for modules
window.CartManager = CartManager;
window.ProductUI = ProductUI;

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  console.log("GRAVCAL Enterprise E-commerce Platform - Initializing...");

  // Initialize state
  AppState.init();

  // Initialize modules
  ProductFilter.initFilters();
  ProductFilter.renderProducts();
  ProductFilter.updateProductsCount();

  LanguageManager.applyTranslations();
  LanguageManager.initLanguageSwitcher();

  CartManager.updateCartDisplay();
  CheckoutManager.initCheckout();
  ProductUI.initProductModal();

  // Initialize UI utilities
  UIUtilities.initNavbarScroll();
  UIUtilities.initCartToggle();
  UIUtilities.initNewsletterForm();
  UIUtilities.initCouponFunctionality();
  UIUtilities.initShippingCalculation();
  UIUtilities.initSmoothScrolling();

  // Set initial shipping cost
  CartManager.calculateShipping("tunisia");

  console.log(
    "GRAVCAL Enterprise E-commerce Platform - Initialized successfully!"
  );
});

// Global notification function
const showNotification = UIUtilities.showNotification;
