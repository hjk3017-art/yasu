/**
 * Checkit - Sample Data Store
 * ?í’ˆ, ì¹´í…Œê³ ë¦¬ ?˜í”Œ ?°ì´??(?˜ì¤‘???¤ì œ ?°ì´?°ë¡œ êµì²´?˜ë©´ ?©ë‹ˆ??
 */

// ?€?€?€ ì¹´í…Œê³ ë¦¬ ?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
const CATEGORIES = [
  { id: 'all',   name: '?„ì²´',    icon: '?›ï¸?, count: 0 },
  { id: 'cat1',  name: 'ì¹´í…Œê³ ë¦¬1', icon: '?“¦', count: 0 },
  { id: 'cat2',  name: 'ì¹´í…Œê³ ë¦¬2', icon: '?Ž', count: 0 },
  { id: 'cat3',  name: 'ì¹´í…Œê³ ë¦¬3', icon: '??, count: 0 },
  { id: 'cat4',  name: 'ì¹´í…Œê³ ë¦¬4', icon: '?ŒŸ', count: 0 },
];

// ?€?€?€ ?í’ˆ ?°ì´???€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
// badge: 'new' | 'best' | 'sale' | null
// ?í’ˆ??ì¶”ê???????ë°°ì—´??ê°ì²´ë¥?ì¶”ê??˜ì„¸??
const PRODUCTS = [
  {
    id: 1,
    name: '?í’ˆ ?´ë¦„???…ë ¥?˜ì„¸??,
    category: 'cat1',
    categoryName: 'ì¹´í…Œê³ ë¦¬1',
    price: 29900,
    originalPrice: null,   // ? ì¸ ??ê°€ê²?(?†ìœ¼ë©?null)
    description: '?í’ˆ???€???ì„¸???¤ëª…???…ë ¥?˜ì„¸?? ?Œìž¬, ?¹ì§•, ?¬ìš©ë°©ë²• ??ê³ ê°??ê¶ê¸ˆ?´í•  ?´ìš©???ì–´ì£¼ì„¸??',
    images: [],            // ?´ë?ì§€ URL ë°°ì—´ (?†ìœ¼ë©??´ëª¨ì§€ ?œì‹œ)
    emoji: '?“¦',           // ?´ë?ì§€ ?†ì„ ???€ì²??´ëª¨ì§€
    badge: 'new',          // 'new' | 'best' | 'sale' | null
    rating: 4.5,
    reviewCount: 0,
    reviews: [],
    stock: 99,
    tags: ['? ìƒ??],
    isFeatured: true,
    isNew: true,
    options: {
      // ?? color: ['ë¸”ëž™', '?”ì´??, 'ê·¸ë ˆ??], size: ['S', 'M', 'L']
    },
  },
  {
    id: 2,
    name: '?í’ˆ 2ë²?,
    category: 'cat2',
    categoryName: 'ì¹´í…Œê³ ë¦¬2',
    price: 49900,
    originalPrice: 69000,
    description: '??ë²ˆì§¸ ?í’ˆ ?¤ëª…?…ë‹ˆ??',
    images: [],
    emoji: '?Ž',
    badge: 'sale',
    rating: 4.8,
    reviewCount: 0,
    reviews: [],
    stock: 50,
    tags: ['? ì¸', 'ë² ìŠ¤??],
    isFeatured: true,
    isNew: false,
    options: {},
  },
  {
    id: 3,
    name: '?í’ˆ 3ë²?,
    category: 'cat3',
    categoryName: 'ì¹´í…Œê³ ë¦¬3',
    price: 19900,
    originalPrice: null,
    description: '??ë²ˆì§¸ ?í’ˆ ?¤ëª…?…ë‹ˆ??',
    images: [],
    emoji: '??,
    badge: 'best',
    rating: 4.3,
    reviewCount: 0,
    reviews: [],
    stock: 30,
    tags: ['?¸ê¸°'],
    isFeatured: true,
    isNew: true,
    options: {},
  },
  {
    id: 4,
    name: '?í’ˆ 4ë²?,
    category: 'cat1',
    categoryName: 'ì¹´í…Œê³ ë¦¬1',
    price: 89000,
    originalPrice: null,
    description: '??ë²ˆì§¸ ?í’ˆ ?¤ëª…?…ë‹ˆ??',
    images: [],
    emoji: '?ŒŸ',
    badge: null,
    rating: 4.0,
    reviewCount: 0,
    reviews: [],
    stock: 20,
    tags: [],
    isFeatured: false,
    isNew: true,
    options: {},
  },
];

// ?€?€?€ ì¹´ìš´???…ë°?´íŠ¸ ?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
CATEGORIES.forEach(cat => {
  if (cat.id === 'all') {
    cat.count = PRODUCTS.length;
  } else {
    cat.count = PRODUCTS.filter(p => p.category === cat.id).length;
  }
});

// ?€?€?€ Helper Functions ?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€?€
function getProductById(id) {
  return PRODUCTS.find(p => p.id === parseInt(id));
}

function getFeaturedProducts(limit = 4) {
  return PRODUCTS.filter(p => p.isFeatured).slice(0, limit);
}

function getNewProducts(limit = 4) {
  return PRODUCTS.filter(p => p.isNew).slice(0, limit);
}

function getRelatedProducts(product, limit = 4) {
  return PRODUCTS
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, limit);
}

function formatPrice(price) {
  return '?? + price.toLocaleString('ko-KR');
}

function getDiscountPercent(original, sale) {
  if (!original) return null;
  return Math.round((1 - sale / original) * 100);
}

function renderStars(rating, size = 'sm') {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '??.repeat(full) + (half ? 'Â½' : '') + '??.repeat(empty);
}
