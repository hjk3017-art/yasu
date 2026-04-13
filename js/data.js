/**
 * YASU - Sample Data Store
 * 상품, 카테고리 샘플 데이터 (나중에 실제 데이터로 교체하면 됩니다)
 */

// ─── 카테고리 ───────────────────────────────────────────────
const CATEGORIES = [
  { id: 'all',   name: '전체',    icon: '🛍️', count: 0 },
  { id: 'cat1',  name: '카테고리1', icon: '📦', count: 0 },
  { id: 'cat2',  name: '카테고리2', icon: '🎁', count: 0 },
  { id: 'cat3',  name: '카테고리3', icon: '✨', count: 0 },
  { id: 'cat4',  name: '카테고리4', icon: '🌟', count: 0 },
];

// ─── 상품 데이터 ─────────────────────────────────────────────
// badge: 'new' | 'best' | 'sale' | null
// 상품을 추가할 때 이 배열에 객체를 추가하세요.
const PRODUCTS = [
  {
    id: 1,
    name: '상품 이름을 입력하세요',
    category: 'cat1',
    categoryName: '카테고리1',
    price: 29900,
    originalPrice: null,   // 할인 전 가격 (없으면 null)
    description: '상품에 대한 자세한 설명을 입력하세요. 소재, 특징, 사용방법 등 고객이 궁금해할 내용을 적어주세요.',
    images: [],            // 이미지 URL 배열 (없으면 이모지 표시)
    emoji: '📦',           // 이미지 없을 때 대체 이모지
    badge: 'new',          // 'new' | 'best' | 'sale' | null
    rating: 4.5,
    reviewCount: 0,
    reviews: [],
    stock: 99,
    tags: ['신상품'],
    isFeatured: true,
    isNew: true,
    options: {
      // 예: color: ['블랙', '화이트', '그레이'], size: ['S', 'M', 'L']
    },
  },
  {
    id: 2,
    name: '상품 2번',
    category: 'cat2',
    categoryName: '카테고리2',
    price: 49900,
    originalPrice: 69000,
    description: '두 번째 상품 설명입니다.',
    images: [],
    emoji: '🎁',
    badge: 'sale',
    rating: 4.8,
    reviewCount: 0,
    reviews: [],
    stock: 50,
    tags: ['할인', '베스트'],
    isFeatured: true,
    isNew: false,
    options: {},
  },
  {
    id: 3,
    name: '상품 3번',
    category: 'cat3',
    categoryName: '카테고리3',
    price: 19900,
    originalPrice: null,
    description: '세 번째 상품 설명입니다.',
    images: [],
    emoji: '✨',
    badge: 'best',
    rating: 4.3,
    reviewCount: 0,
    reviews: [],
    stock: 30,
    tags: ['인기'],
    isFeatured: true,
    isNew: true,
    options: {},
  },
  {
    id: 4,
    name: '상품 4번',
    category: 'cat1',
    categoryName: '카테고리1',
    price: 89000,
    originalPrice: null,
    description: '네 번째 상품 설명입니다.',
    images: [],
    emoji: '🌟',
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

// ─── 카운트 업데이트 ──────────────────────────────────────────
CATEGORIES.forEach(cat => {
  if (cat.id === 'all') {
    cat.count = PRODUCTS.length;
  } else {
    cat.count = PRODUCTS.filter(p => p.category === cat.id).length;
  }
});

// ─── Helper Functions ─────────────────────────────────────────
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
  return '₩' + price.toLocaleString('ko-KR');
}

function getDiscountPercent(original, sale) {
  if (!original) return null;
  return Math.round((1 - sale / original) * 100);
}

function renderStars(rating, size = 'sm') {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return '★'.repeat(full) + (half ? '½' : '') + '☆'.repeat(empty);
}
