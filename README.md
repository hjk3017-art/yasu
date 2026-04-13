# YASU — 자사몰 쇼핑몰

프리미엄 다크 테마의 자사몰 소핑몰 프레임워크입니다.

## 🗂️ 파일 구조

```
yasu/
├── index.html          ← 메인 홈페이지
├── shop.html           ← 상품 목록 (필터/정렬 포함)
├── product.html        ← 상품 상세 페이지
├── cart.html           ← 장바구니
├── about.html          ← 브랜드 소개
├── css/
│   └── style.css       ← 전체 스타일
└── js/
    ├── data.js         ← ⭐ 상품/카테고리 데이터 (여기서 편집!)
    ├── cart.js         ← 장바구니 로직 + 공통 헤더
    ├── main.js         ← 메인 페이지 스크립트
    ├── shop.js         ← 쇼핑 페이지 스크립트
    ├── product.js      ← 상품 상세 스크립트
    └── cart-page.js    ← 장바구니 페이지 스크립트
```

## ✏️ 상품 추가하는 법

`js/data.js` 파일에서 `PRODUCTS` 배열에 객체를 추가하세요:

```js
{
  id: 5,                      // 고유 번호
  name: '상품 이름',
  category: 'cat1',           // CATEGORIES의 id와 일치
  categoryName: '카테고리1',
  price: 29900,
  originalPrice: 39000,       // 할인 전 가격 (없으면 null)
  description: '상품 설명...',
  images: ['img/product1.jpg'], // 이미지 경로 배열
  emoji: '📦',                // 이미지 없을 때 표시
  badge: 'new',               // 'new' | 'best' | 'sale' | null
  rating: 4.5,
  reviewCount: 0,
  reviews: [],
  stock: 100,
  isFeatured: true,           // 메인 페이지 추천 표시 여부
  isNew: true,                // 신상품 여부
  options: {
    색상: ['블랙', '화이트'], // 옵션 추가 (없으면 빈 객체)
  },
}
```

## 🎨 카테고리 추가/수정

`js/data.js`의 `CATEGORIES` 배열을 수정하세요.

## 🚀 배포

GitHub Pages로 자동 배포됩니다: https://hjk3017-art.github.io/yasu/
