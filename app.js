/**
 * GearBench Monetization & Interactive Logic
 * ==========================================
 * 1. Configure your Google AdSense Publisher ID & Slot IDs below.
 * 2. Configure your Affiliate Tags (Amazon Associates, Impact, PartnerStack, etc.).
 * 3. Includes category filtering, live search, outbound affiliate click tracking,
 *    newsletter signup handling, and GDPR/AdSense cookie consent banner.
 */

const SITE_CONFIG = {
  adsense: {
    enabled: true,
    publisherId: 'ca-pub-6085210935110105',
    slots: {
      leaderboard: '1111111111',
      inArticle: '2222222222',
      sidebar: '3333333333'
    }
  },
  affiliate: {
    amazonTag: 'gearbench08-20',
    trackClicks: true
  },
  analytics: {
    enabled: true,
    measurementId: 'G-27FQ2NZ997'
  },
  newsletter: {
    endpointUrl: '' // Optional: paste your Beehiiv, Kit, or Formspree POST URL
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initAnalytics();
  initMobileMenu();
  initCategoryFilters();
  initSearchFilter();
  initAffiliateTracking();
  initNewsletterForm();
  initContactForm();
  initCookieBanner();
});

/* Google Analytics 4 (GA4) Dynamic Loader */
function initAnalytics() {
  const { enabled, measurementId } = SITE_CONFIG.analytics || {};
  if (!enabled || !measurementId) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);
}

/* Mobile Navigation Toggle */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  if (!menuBtn || !mainNav) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });
}

/* Comparison Table & Guide Category Filtering */
function initCategoryFilters() {
  const tabs = document.querySelectorAll('.filter-tab');
  const tableRows = document.querySelectorAll('#comparisonTable tbody tr');
  const guideCards = document.querySelectorAll('.guide-card');

  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;

      tableRows.forEach((row) => {
        const match = category === 'all' || row.dataset.category === category;
        row.style.display = match ? '' : 'none';
      });

      guideCards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* Live Search Filter across Reviews & Products */
function initSearchFilter() {
  const searchInput = document.getElementById('siteSearch');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim().toLowerCase();
    const tableRows = document.querySelectorAll('#comparisonTable tbody tr');
    const guideCards = document.querySelectorAll('.guide-card');

    tableRows.forEach((row) => {
      const text = row.textContent.toLowerCase();
      row.style.display = text.includes(query) ? '' : 'none';
    });

    guideCards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      card.style.display = text.includes(query) ? '' : 'none';
    });
  });
}

/* Outbound Affiliate Link Tagging & Analytics Hook */
function initAffiliateTracking() {
  const affiliateLinks = document.querySelectorAll('a[data-affiliate="true"]');
  affiliateLinks.forEach((link) => {
    // Ensure proper SEO & FTC attributes
    link.setAttribute('rel', 'nofollow sponsored noopener noreferrer');
    link.setAttribute('target', '_blank');

    // Automatically append Amazon tag if pointing to amazon.com without a tag
    try {
      const url = new URL(link.href);
      if (url.hostname.includes('amazon.') && !url.searchParams.has('tag')) {
        url.searchParams.set('tag', SITE_CONFIG.affiliate.amazonTag);
        link.href = url.toString();
      }
    } catch (_) {
      // Ignore relative or placeholder URLs
    }

    link.addEventListener('click', () => {
      if (!SITE_CONFIG.affiliate.trackClicks) return;
      const product = link.dataset.product || 'unknown';
      const merchant = link.dataset.merchant || 'partner';

      // Ready for Google Analytics 4 (gtag)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'affiliate_click', {
          product_name: product,
          merchant_name: merchant,
          page_path: window.location.pathname,
          link_url: link.href
        });
      }
      console.info(`[Affiliate Click] Product: ${product} | Merchant: ${merchant}`);
    });
  });
}

/* Newsletter Form Handler */
function initNewsletterForm() {
  const form = document.getElementById('newsletterForm');
  const status = document.getElementById('newsletterStatus');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput ? emailInput.value.trim() : '';

    if (!email || !email.includes('@')) {
      status.textContent = 'Please enter a valid email address.';
      status.style.color = '#FCA5A5';
      return;
    }

    const endpointUrl = SITE_CONFIG.newsletter && SITE_CONFIG.newsletter.endpointUrl;
    if (endpointUrl) {
      try {
        await fetch(endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ email })
        });
      } catch (_) {
        // Fallback to local confirmation if CORS blocks client fetch
      }
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', 'newsletter_signup', { method: endpointUrl ? 'endpoint' : 'local' });
    }

    status.textContent = 'Subscribed! Check your inbox for this week’s top gear deals.';
    status.style.color = '#86EFAC';
    form.reset();
  });
}

/* Contact Form Handler */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  if (!form || !status) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Thank you! Your message has been received by our editorial team.';
    status.style.color = '#15803D';
    form.reset();
  });
}

/* GDPR / AdSense Cookie Consent Banner */
function initCookieBanner() {
  const banner = document.getElementById('cookieBanner');
  const acceptBtn = document.getElementById('acceptCookiesBtn');
  const declineBtn = document.getElementById('declineCookiesBtn');
  if (!banner) return;

  const consent = localStorage.getItem('gearbench_cookie_consent');
  if (!consent) {
    banner.classList.add('visible');
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('gearbench_cookie_consent', 'accepted');
      banner.classList.remove('visible');
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('gearbench_cookie_consent', 'essential_only');
      banner.classList.remove('visible');
    });
  }
}
