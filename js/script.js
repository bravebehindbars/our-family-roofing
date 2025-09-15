
/**
 * Update the current year in the footer
 */
function updateCurrentYear() {
  const yearElement = document.getElementById("currentYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
}

// ============================================
// Contact Modal Functions
// ============================================

function showContactOptions() {
  const modal = document.getElementById('contact-options-modal');
  if (modal) {
    modal.classList.remove('hidden');
  }
}

function closeContactOptions() {
  const modal = document.getElementById('contact-options-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
}

// ============================================
// Back to Top Functionality
// ============================================

function setupBackToTop() {
  const backToTopButton = document.getElementById("backToTop");

  if (!backToTopButton) return;

  window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
      backToTopButton.classList.add("active");
    } else {
      backToTopButton.classList.remove("active");
    }
  });

  backToTopButton.addEventListener("click", function (e) {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ============================================
// Smooth Scrolling
// ============================================

function setupSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      e.preventDefault();
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ============================================
// Gallery Functionality
// ============================================

const galleryItems = [
  {
    image: "images/before1.jpg",
    thumb: "images/before1.jpg",
    title: "Residential Roof Replacement",
    category: "residential replacement",
    beforeAfter: true,
    afterImage: "images/after1.jpg"
  },
  {
    image: "images/before2.png",
    thumb: "images/before2.png",
    title: "Commercial Roof Repair",
    category: "commercial repair",
    beforeAfter: true,
    afterImage: "images/after2.jpg"
  },
  {
    image: "images/before3.png",
    thumb: "images/before3.png",
    title: "Storm Damage Repair",
    category: "residential repair",
    beforeAfter: true,
    afterImage: "images/after3.png"
  },
  {
    image: "images/before4.png",
    thumb: "images/before4.png",
    title: "Complete Roof Replacement",
    category: "residential replacement",
    beforeAfter: true,
    afterImage: "images/after4.png"
  },
  {
    image: "images/before5.png",
    thumb: "images/before5.png",
    title: "Shingle Replacement",
    category: "residential repair",
    beforeAfter: true,
    afterImage: "images/after5.png"
  },
  {
    image: "images/before8.png",
    thumb: "images/before8.png",
    title: "Commercial Roof Installation",
    category: "commercial",
    beforeAfter: false
  }
];

function initSimpleGallery() {
  const galleryGrid = document.getElementById('gallery-grid');

  if (!galleryGrid) return;

  galleryImages.forEach((pair, i) => {
    const beforeHTML = `
      <a href="${pair.before}" data-lightbox="roofing-${i}" data-title="Before">
        <img src="${pair.before}" class="rounded shadow hover:scale-105 transition" alt="Before ${i+1}" />
      </a>`;
    const afterHTML = `
      <a href="${pair.after}" data-lightbox="roofing-${i}" data-title="After">
        <img src="${pair.after}" class="rounded shadow hover:scale-105 transition" alt="After ${i+1}" />
      </a>`;
    galleryGrid.insertAdjacentHTML('beforeend', beforeHTML + afterHTML);
  });
}

function initAdvancedGallery() {
  const galleryContainer = document.getElementById("gallery-container");

  if (!galleryContainer) return;

  galleryItems.forEach((item) => {
    const category = item.category.split(" ")[0];
    const badgeText = item.beforeAfter ? "Before/After" : item.category.split(" ")[0];

    const galleryItem = `
      <div class="col-md-6 col-lg-4" data-category="${category}">
        <div class="gallery-item">
          <div class="gallery-img-container">
            <a href="${item.image}" data-lightbox="gallery" data-title="${item.title}">
              <img src="${item.thumb}" alt="${item.title}" class="gallery-img">
            </a>
            ${item.beforeAfter ? `
              <a href="${item.afterImage}" data-lightbox="gallery" data-title="${item.title} - After" class="d-none"></a>
            ` : ''}
            <span class="badge bg-primary badge-category">${badgeText}</span>
          </div>
          <div class="gallery-caption">
            <h5 class="mb-1">${item.title}</h5>
            <small class="text-muted">${item.category}</small>
          </div>
        </div>
      </div>
    `;

    galleryContainer.insertAdjacentHTML("beforeend", galleryItem);
  });

  // Initialize lightbox if available
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      resizeDuration: 200,
      wrapAround: true,
      showImageNumberLabel: false,
      albumLabel: "Image %1 of %2",
    });
  }
}

function filterGallery(category) {
  const items = document.querySelectorAll(".gallery-item");
  if (!items.length) return;

  items.forEach((item) => {
    if (category === "all" || item.parentElement.getAttribute("data-category") === category) {
      item.closest('[data-category]').style.display = "block";
    } else {
      item.closest('[data-category]').style.display = "none";
    }
  });
}

function setupGalleryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  if (!filterButtons.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      filterButtons.forEach((btn) => btn.classList.remove("active"));

      // Add active class to clicked button
      this.classList.add("active");

      // Filter gallery
      const filter = this.getAttribute("data-filter");
      filterGallery(filter === "all" ? "all" : filter);
    });
  });
}

// ============================================
// Initialize Everything
// ===========================================

document.addEventListener("DOMContentLoaded", function() {
  // Initialize utilities
  updateCurrentYear();
  setupBackToTop();
  setupSmoothScrolling();

  // Initialize galleries if they exist on the page
  if (document.getElementById('gallery-grid')) {
    initSimpleGallery();
  }

  if (document.getElementById('gallery-container')) {
    initAdvancedGallery();
    setupGalleryFilters();
  }
});
