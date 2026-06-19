/**
 * WEBSITE LAPTOP SECOND STORE
 * Core JavaScript Logic
 *
 * Features:
 * - Loading Screen Fadeout
 * - Sticky Navbar & Mobile Navigation Drawer
 * - Smooth Scrolling
 * - Typewriter Text Carousel in Hero Section
 * - Dynamic 10-Product Card Rendering
 * - Multi-image Product Slider (Auto-slide, Pause on Hover, Touch Swipe, Dot Navigation)
 * - Search & Filter (Intel, AMD)
 * - Modern Popup Modal with Detailed Spec View & Nested Slider
 * - Direct WhatsApp & Facebook Marketplace Integration
 */

// ==========================================================================
// 1. CONFIGURATION
// ==========================================================================
const WHATSAPP_NUMBER = "6281358124491"; // WhatsApp Number in international format
const STORE_NAME = "Laptop Second Store";

// ==========================================================================
// 2. PRODUCT DATA ARRAY (10 Premium Laptop Specs & Unsplash Images)
// ==========================================================================
const PRODUCTS = [
  {
    id: 1,
    name: "Dell Latitude 7400",
    brand: "Dell",
    processor: "Intel Core i5-8365U (Up to 4.1 GHz)",
    ram: "16 GB DDR4",
    ssd: "256 GB PCIe NVMe SSD",
    vga: "Intel UHD Graphics 620",
    screen: "14-Inch FHD (1920x1080) Anti-Glare",
    condition: "Sangat Mulus (96%)",
    age: "± 1.5 Tahun",
    priceOriginal: 5500000,
    priceDiscount: 5300000,
    badge: "NEGO",
    facebookUrl:
      "https://www.facebook.com/marketplace/profile/100088730553217/?ref=permalink&mibextid=dXMIcH",
    images: [
      "Foto Produk/card4.1.jpg",
      "Foto Produk/card4.2.jpg",
      "Foto Produk/card4.3.jpg",
    ],
    description:
      "Dell Latitude 7400 menawarkan performa responsif berkat Core i5 Gen 8, RAM 16GB, dan SSD 256GB. Desain tipis, elegan, serta layar touchscreen 14 inci membuat laptop ini nyaman digunakan untuk kerja, kuliah, meeting online, hingga multitasking sehari-hari. Siap pakai dan siap diajak produktif!",
  },
  {
    id: 2,
    name: "Dell Latitude 7310",
    brand: "Dell",
    processor: "Intel Core i5-10310U (Up to 4.4 GHz)",
    ram: "8 GB DDR4",
    ssd: "256 GB PCIe NVMe SSD",
    vga: "Intel UHD Graphics",
    screen: "13.3-Inch FHD (1920x1080) Anti-Glare",
    condition: "Sangat Mulus (97%), Baterai Tahan 6 Jam+",
    age: "± 2 Tahun",
    priceOriginal: 5300000,
    priceDiscount: 5200000,
    badge: "NEGO",
    facebookUrl:
      "https://www.facebook.com/marketplace/profile/100088730553217/?ref=permalink&mibextid=dXMIcH",
    images: [
      "Foto Produk/card3.2.jpg",
      "Foto Produk/card3.1.jpg",
      "Foto Produk/card3.3.jpg",
    ],
    description:
      "Dell Latitude 7310 hadir untuk Anda yang membutuhkan laptop tipis, ringan, dan responsif untuk aktivitas sehari-hari. Didukung Intel Core i5 Gen 10, RAM 8GB, dan SSD 256GB, laptop ini nyaman digunakan untuk kerja, kuliah, meeting online, maupun multitasking dengan performa yang tetap lancar.",
  },
  {
    id: 3,
    name: "Dell Latitude 5300",
    brand: "Dell",
    processor: "Intel Core i7-8665U (Up to 4.8 GHz)",
    ram: "8 GB DDR4",
    ssd: "128 GB PCIe NVMe SSD",
    vga: "Intel UHD Graphics 620",
    screen: "13.3-Inch FHD (1920x1080) Anti-Glare",
    condition: "Fisik Sangat Mulus (93%)",
    age: "1 Tahun",
    priceOriginal: 4800000,
    priceDiscount: 4700000,
    badge: "NEGO",
    facebookUrl:
      "https://www.facebook.com/marketplace/profile/100088730553217/?ref=permalink&mibextid=dXMIcH",
    images: [
      "Foto Produk/card1.1.jpg",
      "Foto Produk/card1.2.jpg",
      "Foto Produk/card1.3.jpg",
    ],
    description:
      "Dell Latitude 5300 hadir dengan Intel Core i7 Gen 8 dan layar touchscreen 13 inci yang responsif. Desain tipis, ringan, dan premium membuatnya nyaman dibawa ke kantor, kampus, maupun saat meeting online. Cocok untuk multitasking harian dengan performa yang tetap lancar dan responsif.",
  },
  {
    id: 4,
    name: "HP ProBook x360",
    brand: "HP",
    processor: "AMD Ryzen 5 5600U (Up to 4.2 GHz)",
    ram: "8 GB DDR4 3200MHz",
    ssd: "256 GB PCIe NVMe SSD",
    vga: "AMD Radeon Graphics",
    screen: "13.3-Inch IPS Touchscreen FHD (1920x1080)",
    condition: "Mulus Normal (93%)",
    age: "±1.5 Tahun",
    priceOriginal: 5300000,
    priceDiscount: 5200000,
    badge: "NEGO",
    facebookUrl:
      "https://www.facebook.com/marketplace/profile/100088730553217/?ref=permalink&mibextid=dXMIcH",
    images: [
      "Foto Produk/card2.1.jpg",
      "Foto Produk/card2.2.jpg",
      "Foto Produk/card2.3.jpg",
    ],
    description:
      "HP ProBook x360 hadir dengan Ryzen 5 5600U yang kencang, layar touchscreen 13 inci, dan engsel 360° yang bisa digunakan dalam mode laptop maupun tablet. Ringan, praktis, dan cocok untuk kerja, kuliah, meeting online, hingga aktivitas sehari-hari.",
  },
];

// Active Intervals Map to manage sliders cleanup
const sliderIntervals = {};

// ==========================================================================
// 3. INITIALIZATION ON PAGE LOAD
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // 3.1 Fadeout Loading Screen
  const loadingScreen = document.getElementById("loading-screen");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loadingScreen.classList.add("fade-out");
    }, 800); // 800ms display for premium feel
  });

  // Fallback if load event fires before DOMContentLoaded binds
  if (document.readyState === "complete") {
    setTimeout(() => {
      loadingScreen.classList.add("fade-out");
    }, 800);
  }

  // 3.2 Sticky Navbar Scroll Listener
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("sticky");
    } else {
      header.classList.remove("sticky");
    }
    highlightActiveMenuLink();
  });

  // 3.3 Mobile Navbar Menu Drawer
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const navMenu = document.querySelector(".nav-menu");

  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");
    const icon = mobileToggle.querySelector("i");
    if (navMenu.classList.contains("open")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  // Close menu when clicking navigation links
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      mobileToggle.querySelector("i").classList.add("fa-bars");
      mobileToggle.querySelector("i").classList.remove("fa-xmark");
    });
  });

  // Close menu when clicking outside navbar
  document.addEventListener("click", (e) => {
    if (
      !navMenu.contains(e.target) &&
      !mobileToggle.contains(e.target) &&
      navMenu.classList.contains("open")
    ) {
      navMenu.classList.remove("open");
      mobileToggle.querySelector("i").classList.add("fa-bars");
      mobileToggle.querySelector("i").classList.remove("fa-xmark");
    }
  });

  // 3.4 Typing Text Effect in Hero
  initTypewriter();

  // 3.5 Render All Products Initially
  renderProducts(PRODUCTS);

  // 3.6 Search and Filter Controls
  const searchInput = document.getElementById("search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let activeFilter = "all";
  let activeSearch = "";

  function handleFilterAndSearch() {
    const filteredList = PRODUCTS.filter((prod) => {
      // Match Filter Tab
      let matchesFilter = false;
      if (activeFilter === "all") {
        matchesFilter = true;
      } else {
        matchesFilter = prod.brand.toLowerCase() === activeFilter.toLowerCase();
      }

      // Match Search Bar (Search by Name, Processor, RAM)
      const query = activeSearch.toLowerCase();
      const matchesSearch =
        prod.name.toLowerCase().includes(query) ||
        prod.processor.toLowerCase().includes(query) ||
        prod.ram.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });

    renderProducts(filteredList);
  }

  searchInput.addEventListener("input", (e) => {
    activeSearch = e.target.value;
    handleFilterAndSearch();
  });

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter");
      handleFilterAndSearch();
    });
  });

  // 3.7 Modal Controls
  const modal = document.getElementById("detail-modal");
  const modalClose = document.getElementById("modal-close");

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Keyboard Esc close listener
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) {
      closeModal();
    }
  });
});

// ==========================================================================
// 4. TYPEWRITER EFFECT
// ==========================================================================
function initTypewriter() {
  const textElement = document.getElementById("typing-text");
  const slogans = [
    "Temukan laptop second terbaik dengan kondisi terawat, spesifikasi jelas, dan harga terbaik.",
    "Semua laptop telah lolos uji QC 20 poin inspeksi fungsi hardware & software.",
    "Dapatkan garansi resmi toko untuk setiap pembelian laptop impian Anda.",
    "Bisa COD, cek unit sepuasnya baru bayar. Transaksi aman dan tepercaya!",
  ];

  let sloganIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 50;

  function type() {
    const currentSlogan = slogans[sloganIndex];

    if (isDeleting) {
      textElement.textContent = currentSlogan.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 20; // Delete faster
    } else {
      textElement.textContent = currentSlogan.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 40; // Typing pace
    }

    if (!isDeleting && charIndex === currentSlogan.length) {
      typingSpeed = 3000; // Pause at full text
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      sloganIndex = (sloganIndex + 1) % slogans.length;
      typingSpeed = 500; // Pause before typing next slogan
    }

    setTimeout(type, typingSpeed);
  }

  setTimeout(type, 1000); // Initial delay
}

// Highlight active menu links during scroll
function highlightActiveMenuLink() {
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");
  let currentId = "hero";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}

// ==========================================================================
// 5. PRODUCT RENDERING & CARD INITIALIZATION
// ==========================================================================
function renderProducts(productList) {
  const container = document.getElementById("product-container");
  container.innerHTML = ""; // Clear existing grid items

  if (productList.length === 0) {
    container.innerHTML = `
            <div class="no-products text-center" style="grid-column: 1 / -1; padding: 60px 0;">
                <i class="fa-solid fa-laptop-code" style="font-size: 3.5rem; color: var(--border-color); margin-bottom: 20px;"></i>
                <h3>Laptop Tidak Ditemukan</h3>
                <p style="color: var(--text-muted)">Coba cari dengan kata kunci lain atau pilih filter yang berbeda.</p>
            </div>
        `;
    return;
  }

  // Format currency to Rupiah
  const formatIDR = (num) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  productList.forEach((product) => {
    const isSold = product.badge.toUpperCase() === "SOLD";
    const badgeClass = product.badge.toLowerCase().replace(" ", "-");

    // Create product card elements
    const card = document.createElement("div");
    card.className = `product-card ${isSold ? "sold-out" : ""}`;
    card.setAttribute("data-id", product.id);

    // Build Slider Markup
    let slidesHtml = "";
    let dotsHtml = "";
    product.images.forEach((imgUrl, idx) => {
      slidesHtml += `
                <div class="card-slide">
                    <img src="${imgUrl}" alt="${product.name} - View ${idx + 1}" loading="lazy">
                </div>
            `;
      dotsHtml += `<span class="dot ${idx === 0 ? "active" : ""}" data-index="${idx}"></span>`;
    });

    // WhatsApp message structure
    const waText = encodeURIComponent(
      `Halo, saya tertarik dengan laptop ${product.name}. Apakah masih tersedia?`,
    );
    const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    card.innerHTML = `
            <span class="badge-status ${badgeClass}">${product.badge}</span>
            
            <div class="card-slider-container">
                <div class="card-slides" id="slides-track-${product.id}">
                    ${slidesHtml}
                </div>
                <button class="slider-btn prev" aria-label="Previous Slide">
                    <i class="fa-solid fa-chevron-left"></i>
                </button>
                <button class="slider-btn next" aria-label="Next Slide">
                    <i class="fa-solid fa-chevron-right"></i>
                </button>
                <div class="slider-dots">
                    ${dotsHtml}
                </div>
            </div>

            <div class="product-info-content">
                <h3 class="product-name">${product.name}</h3>
                
                <div class="product-meta-row">
                    <span><i class="fa-solid fa-circle-info"></i> ${product.condition}</span>
                    <span><i class="fa-solid fa-hourglass-half"></i> ${product.age}</span>
                </div>

                <ul class="product-specs">
                    <li><i class="fa-solid fa-microchip"></i> Processor: ${product.processor}</li>
                    <li><i class="fa-solid fa-memory"></i> RAM: ${product.ram}</li>
                    <li><i class="fa-solid fa-hard-drive"></i> SSD: ${product.ssd}</li>
                    <li><i class="fa-solid fa-tv"></i> VGA: ${product.vga}</li>
                    <li><i class="fa-solid fa-display"></i> Layar: ${product.screen}</li>
                </ul>

                <div class="product-price-box">
                    <span class="price-old">${formatIDR(product.priceOriginal)}</span>
                    <span class="price-new">${formatIDR(product.priceDiscount)}</span>
                </div>

                <div class="card-actions">
                    <button class="btn btn-outline" onclick="openProductDetail(${product.id})">
                        <i class="fa-solid fa-expand"></i> Detail
                    </button>
                    ${
                      isSold
                        ? `<button class="btn btn-whatsapp" disabled><i class="fa-solid fa-ban"></i> Terjual</button>`
                        : `<a href="${waLink}" target="_blank" class="btn btn-whatsapp"><i class="fab fa-whatsapp"></i> Beli</a>`
                    }
                </div>
            </div>
        `;

    container.appendChild(card);
    initializeCardSlider(card, product);
  });
}

// ==========================================================================
// 6. CARD SLIDER FUNCTION (Auto-slide, Swipe, Clicks)
// ==========================================================================
function initializeCardSlider(cardElement, product) {
  const track = cardElement.querySelector(`#slides-track-${product.id}`);
  const slides = cardElement.querySelectorAll(".card-slide");
  const dots = cardElement.querySelectorAll(".dot");
  const btnNext = cardElement.querySelector(".slider-btn.next");
  const btnPrev = cardElement.querySelector(".slider-btn.prev");
  const container = cardElement.querySelector(".card-slider-container");

  let currentIndex = 0;
  const totalSlides = slides.length;

  // Clear any previous interval for this ID
  if (sliderIntervals[product.id]) {
    clearInterval(sliderIntervals[product.id]);
  }

  // Move to specific slide
  function goToSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    // Update dots
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  // Next Slide handler
  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  // Previous Slide handler
  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Set up Auto-slide (3 seconds)
  let autoPlayInterval;
  function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 3000);
    sliderIntervals[product.id] = autoPlayInterval;
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Attach Click Event listeners
  btnNext.addEventListener("click", (e) => {
    e.stopPropagation();
    nextSlide();
  });

  btnPrev.addEventListener("click", (e) => {
    e.stopPropagation();
    prevSlide();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", (e) => {
      e.stopPropagation();
      const index = parseInt(dot.getAttribute("data-index"));
      goToSlide(index);
    });
  });

  // Hover pauses auto-slide
  container.addEventListener("mouseenter", stopAutoPlay);
  container.addEventListener("mouseleave", startAutoPlay);

  // Touch events for mobile swipe
  let touchStartX = 0;
  let touchEndX = 0;

  container.addEventListener(
    "touchstart",
    (e) => {
      stopAutoPlay();
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );

  container.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].clientX;
      handleSwipeGesture();
      startAutoPlay();
    },
    { passive: true },
  );

  function handleSwipeGesture() {
    const threshold = 50; // min distance to trigger swipe
    if (touchEndX < touchStartX - threshold) {
      // swiped left -> next
      nextSlide();
    } else if (touchEndX > touchStartX + threshold) {
      // swiped right -> prev
      prevSlide();
    }
  }

  // Start auto slider on init
  startAutoPlay();
}

// ==========================================================================
// 7. MODAL DETAILED DISPLAY & NESTED SLIDER INITIALIZATION
// ==========================================================================
let modalSliderInterval = null;

function openProductDetail(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const modal = document.getElementById("detail-modal");
  const isSold = product.badge.toUpperCase() === "SOLD";

  // Setup basic details
  document.getElementById("modal-product-name").textContent = product.name;
  document.getElementById("modal-condition").textContent = product.condition;
  document.getElementById("modal-age").textContent = product.age;
  document.getElementById("modal-description").textContent =
    product.description;

  // Status Badge
  const badgeEl = document.getElementById("modal-badge-status");
  badgeEl.textContent = product.badge;
  badgeEl.className = `modal-badge ${product.badge.toLowerCase().replace(" ", "-")}`;

  // Specs
  document.getElementById("modal-spec-cpu").textContent = product.processor;
  document.getElementById("modal-spec-ram").textContent = product.ram;
  document.getElementById("modal-spec-storage").textContent = product.ssd;
  document.getElementById("modal-spec-vga").textContent = product.vga;
  document.getElementById("modal-spec-screen").textContent = product.screen;

  // Currency Formatter
  const formatIDR = (num) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(num);
  };

  document.getElementById("modal-price-old").textContent = formatIDR(
    product.priceOriginal,
  );
  document.getElementById("modal-price-new").textContent = formatIDR(
    product.priceDiscount,
  );

  // Facebook & WhatsApp buttons setup
  const fbBtn = document.getElementById("modal-fb-btn");
  fbBtn.href = product.facebookUrl;

  const waBtn = document.getElementById("modal-wa-btn");
  const waText = encodeURIComponent(
    `Halo, saya tertarik dengan laptop ${product.name}. Apakah masih tersedia?`,
  );
  waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

  if (isSold) {
    waBtn.innerHTML = `<i class="fa-solid fa-ban"></i> Laptop Sudah Terjual`;
    waBtn.classList.add("disabled-link");
    waBtn.style.backgroundColor = "var(--text-muted)";
    waBtn.style.pointerEvents = "none";
  } else {
    waBtn.innerHTML = `<i class="fab fa-whatsapp"></i> Hubungi via WhatsApp`;
    waBtn.classList.remove("disabled-link");
    waBtn.style.backgroundColor = "";
    waBtn.style.pointerEvents = "";
  }

  // Modal Image Slider Initialization
  initModalSlider(product);

  // Open Modal
  modal.classList.add("open");
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function initModalSlider(product) {
  const track = document.getElementById("modal-slider-track");
  const dotsContainer = document.getElementById("modal-slider-dots");
  const btnPrev = document.getElementById("modal-prev-btn");
  const btnNext = document.getElementById("modal-next-btn");
  const sliderContainer = track.parentElement;

  // Clear track and dots
  track.innerHTML = "";
  dotsContainer.innerHTML = "";

  // Load slides and dots
  product.images.forEach((imgUrl, idx) => {
    const img = document.createElement("img");
    img.src = imgUrl;
    img.alt = `${product.name} detail view ${idx + 1}`;
    track.appendChild(img);

    const dot = document.createElement("span");
    dot.className = `modal-dot ${idx === 0 ? "active" : ""}`;
    dot.setAttribute("data-index", idx);
    dot.addEventListener("click", () => goToModalSlide(idx));
    dotsContainer.appendChild(dot);
  });

  let currentIndex = 0;
  const totalSlides = product.images.length;

  function goToModalSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    const dots = dotsContainer.querySelectorAll(".modal-dot");
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  function nextModalSlide() {
    goToModalSlide(currentIndex + 1);
  }

  function prevModalSlide() {
    goToModalSlide(currentIndex - 1);
  }

  // Set up Auto-slide (3 seconds)
  if (modalSliderInterval) {
    clearInterval(modalSliderInterval);
  }
  modalSliderInterval = setInterval(nextModalSlide, 3000);

  // Bind navigation buttons
  // We clone elements to purge older event listeners
  const newBtnNext = btnNext.cloneNode(true);
  const newBtnPrev = btnPrev.cloneNode(true);
  btnNext.parentNode.replaceChild(newBtnNext, btnNext);
  btnPrev.parentNode.replaceChild(newBtnPrev, btnPrev);

  newBtnNext.addEventListener("click", () => {
    nextModalSlide();
    resetModalAutoPlay();
  });

  newBtnPrev.addEventListener("click", () => {
    prevModalSlide();
    resetModalAutoPlay();
  });

  function resetModalAutoPlay() {
    clearInterval(modalSliderInterval);
    modalSliderInterval = setInterval(nextModalSlide, 3000);
  }

  // Hover stops auto-slide
  sliderContainer.addEventListener("mouseenter", () => {
    clearInterval(modalSliderInterval);
  });

  sliderContainer.addEventListener("mouseleave", () => {
    resetModalAutoPlay();
  });

  // Swipe controls for mobile modal
  let touchStartX = 0;
  let touchEndX = 0;

  sliderContainer.addEventListener(
    "touchstart",
    (e) => {
      clearInterval(modalSliderInterval);
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );

  sliderContainer.addEventListener(
    "touchend",
    (e) => {
      touchEndX = e.changedTouches[0].clientX;
      handleModalSwipeGesture();
      resetModalAutoPlay();
    },
    { passive: true },
  );

  function handleModalSwipeGesture() {
    const threshold = 50;
    if (touchEndX < touchStartX - threshold) {
      nextModalSlide();
    } else if (touchEndX > touchStartX + threshold) {
      prevModalSlide();
    }
  }
}

function closeModal() {
  const modal = document.getElementById("detail-modal");
  modal.classList.remove("open");
  document.body.style.overflow = ""; // Restore background scrolling

  if (modalSliderInterval) {
    clearInterval(modalSliderInterval);
    modalSliderInterval = null;
  }
}

// Globals mapping for direct onclick binding in HTML
window.openProductDetail = openProductDetail;
window.closeModal = closeModal;
