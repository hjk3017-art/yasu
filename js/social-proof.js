const LAST_NAMES = ['김','이','박','최','정','강','조','윤','장','임','한','오','서','신','권','황','안','송','전','홍','유','고','문','양','손','배','조','백','허','유','남','심','노','정','하','곽','성','차','주','우','구','신','임','나','전','민','유','진','지','엄','채','원','천','방','공','강','현','함','변','염','양','변','여','추','노','도','소','신','석','선','설','마','길','주','연','방','위','표','명','기','반','왕','금','옥','육','인','맹','제','모','장','남','탁','국','여','진','어','은','편','구','용'];
const FIRST_NAMES = ['지','서','민','하','주','시','유','다','예','은','수','아','도','연','현','동','소','우','승','건','태','준','율','윤','찬','호','보','성','채','종','환','창','상','경','혁'];

const REVIEW_MESSAGES = [
  "진작 살 걸 그랬네요! 너무 만족합니다.",
  "배송이 정말 빠르고 포장도 꼼꼼해서 좋았어요.",
  "퀄리티 대박입니다👍 주변에 추천하고 있어요.",
  "디자인이 너무 맘에 들어요. 사진보다 실물이 낫네요.",
  "생각했던 것보다 훨씬 더 고급스러워요.",
  "이 가격에 이런 품질이라니 가성비 최고입니다.",
  "재구매 의사 100%입니다. 너무 잘 쓰고 있어요.",
  "선물용으로 샀는데 받는 사람이 너무 좋아하네요!",
  "소재도 부드럽고 마감 처리도 아주 깔끔합니다.",
  "품절되기 전에 운 좋게 잘 샀네요ㅠㅠ 완전 예뻐요.",
  "딱 제가 원하던 스타일입니다. 번창하세요!",
  "다른 곳보다 저렴하게 잘 샀어요. 만족합니다.",
  "두 번째 방문인데 역시나 실망시키지 않네요.",
  "마감이 훌륭합니다. 오래 쓸 수 있을 것 같아요.",
  "색상이 화면과 똑같이 예쁩니다❤️",
  "리뷰 보고 샀는데 역시나 좋은 이유가 있었네요.",
  "기대 이상입니다. 앞으로 자주 애용할게요!",
  "배송도 빠르고 품질도 좋고 뭐 하나 빠지는 게 없네요."
];

const TIME_AGO = [
  "방금 전", "1분 전", "2분 전", "5분 전", "10분 전", "15분 전", 
  "30분 전", "1시간 전", "2시간 전", "3시간 전", "5시간 전", "어제"
];

function getRandomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateRandomName() {
  const last = getRandomItem(LAST_NAMES);
  const first = getRandomItem(FIRST_NAMES);
  return `${last}*${first}`;
}

function createSocialProofHTML(name, message, timeAgo) {
  return `
    <div class="social-proof-content">
      <div class="social-proof-header">
        <span class="social-proof-name">${name} 님</span>
        <span class="social-proof-stars">★★★★★</span>
      </div>
      <p class="social-proof-message">"${message}"</p>
      <div class="social-proof-footer">
        <span class="social-proof-time"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> ${timeAgo} 작성</span>
        <span class="social-proof-verified">✓ 인증된 구매자</span>
      </div>
    </div>
  `;
}

function initSocialProof() {
  let container = document.getElementById('social-proof-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'social-proof-container';
    document.body.appendChild(container);
  }

  function showNextPopup() {
    const name = generateRandomName();
    const message = getRandomItem(REVIEW_MESSAGES);
    const timeAgo = getRandomItem(TIME_AGO);

    const popup = document.createElement('div');
    popup.className = 'social-proof-popup';
    popup.innerHTML = createSocialProofHTML(name, message, timeAgo);
    
    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'social-proof-close';
    closeBtn.innerHTML = '×';
    closeBtn.onclick = () => {
      popup.classList.remove('show');
      setTimeout(() => popup.remove(), 400);
    };
    popup.appendChild(closeBtn);

    container.appendChild(popup);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        popup.classList.add('show');
      });
    });

    // Auto hide after 5.5s
    setTimeout(() => {
      if (container.contains(popup)) {
        popup.classList.remove('show');
        setTimeout(() => {
          if (container.contains(popup)) popup.remove();
        }, 400);
      }
    }, 5500);

    // triggers every 7-15s
    const nextDelay = Math.random() * 8000 + 7000;
    setTimeout(showNextPopup, nextDelay);
  }

  // initial popup delay
  setTimeout(showNextPopup, 2000);
}

document.addEventListener('DOMContentLoaded', initSocialProof);
