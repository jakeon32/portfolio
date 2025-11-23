// Portfolio data
const portfolioData = {
    1: {
        category: 'UI/UX 디자인',
        title: 'AI 기반 대시보드 리디자인',
        date: '2024.11.15',
        client: '테크코퍼레이션',
        role: '리드 디자이너',
        image: 'images/ui_dashboard_dark.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>데이터 과학자와 비즈니스 분석가가 사용하는 엔터프라이즈급 분석 대시보드의 전면 재설계 프로젝트였습니다. 기존의 복잡하고 직관적이지 않은 인터페이스를 AI 기반의 예측 분석 기능을 통합하여 현대적으로 재해석했습니다. 파워 유저가 요구하는 기능의 깊이를 유지하면서도, 방대한 데이터를 한눈에 파악할 수 있도록 시각적 계층 구조를 최적화하는 것이 핵심 과제였습니다.</p>
            
            <h2>주요 문제점 및 해결책</h2>
            <p>기존 시스템은 열악한 정보 구조, 일관성 없는 디자인 패턴, 가파른 학습 곡선으로 인해 사용자들의 불만이 높았습니다. 이를 해결하기 위해 다음과 같은 접근 방식을 취했습니다:</p>
            <ul>
                <li><strong>정보 구조 재설계:</strong> 사용자의 워크플로우를 분석하여 메뉴 구조를 단순화하고, 자주 사용하는 기능을 전면에 배치했습니다.</li>
                <li><strong>AI 인사이트 통합:</strong> 단순한 데이터 나열이 아닌, AI가 분석한 주요 인사이트와 이상 징후를 대시보드 상단에 자연어 형태로 제공하여 의사결정 속도를 높였습니다.</li>
                <li><strong>다크 모드 최적화:</strong> 장시간 모니터를 응시하는 분석가들의 눈 피로도를 줄이기 위해, 명도 대비가 세심하게 조정된 다크 모드를 기본 인터페이스로 채택했습니다.</li>
            </ul>

            <h2>디자인 프로세스</h2>
            <p><strong>리서치 및 발견:</strong> 다양한 부서의 25명의 활성 사용자를 대상으로 심층 인터뷰와 섀도잉(Shadowing)을 진행했습니다. 이를 통해 실제 업무 환경에서의 페인 포인트(Pain Point)를 정확히 파악했습니다.</p>
            <p><strong>프로토타이핑 및 테스트:</strong> Figma를 활용하여 고해상도 프로토타입을 제작하고, 3차례의 사용성 테스트를 거쳐 인터페이스를 다듬었습니다. 특히 복잡한 차트 설정 과정에서의 클릭 수를 40% 이상 줄이는 성과를 거두었습니다.</p>

            <h2>성과</h2>
            <p>출시 후 3개월 간의 지표 분석 결과, 작업 완료 시간이 평균 65% 감소했으며, 일일 활성 사용자(DAU)가 40% 증가했습니다. 무엇보다 "이제야 데이터가 이야기를 하는 것 같다"는 사용자들의 긍정적인 피드백이 가장 큰 성과였습니다.</p>
        `
    },
    2: {
        category: '웹 개발',
        title: '인터랙티브 포트폴리오 웹사이트',
        date: '2024.10.22',
        client: '개인 프로젝트',
        role: '디자이너 및 개발자',
        image: 'images/ui_creative_abstract.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>웹 인터랙션의 가능성을 탐구하기 위해 제작된 실험적인 포트폴리오 웹사이트입니다. 정적인 정보 전달을 넘어, 사용자의 스크롤과 마우스 움직임에 따라 유기적으로 반응하는 몰입형 경험을 제공하고자 했습니다.</p>
            
            <h2>기술 구현</h2>
            <p><strong>WebGL & Three.js:</strong> 브라우저 상에서 고성능 3D 그래픽을 구현하기 위해 Three.js를 활용했습니다. 커서의 위치에 따라 실시간으로 변형되는 추상적인 3D 오브젝트는 사이트의 독창적인 아이덴티티를 형성합니다.</p>
            <p><strong>GSAP & ScrollTrigger:</strong> 부드럽고 정교한 애니메이션 제어를 위해 GSAP(GreenSock Animation Platform)를 사용했습니다. 스크롤 위치에 따라 요소들이 시차를 두고 등장하거나 변형되는 패럴랙스 효과를 구현하여 깊이감을 더했습니다.</p>
            <p><strong>성능 최적화:</strong> 화려한 그래픽을 사용하면서도 쾌적한 브라우징 경험을 제공하기 위해, 텍스처 압축, 쉐이더 최적화, 그리고 RequestAnimationFrame을 활용한 렌더링 루프 최적화에 공을 들였습니다.</p>

            <h2>디자인 철학</h2>
            <p>이 프로젝트는 '디지털 공간에서의 촉각적 경험'을 주제로 합니다. 마우스 커서를 따라다니는 미세한 파티클, 클릭 시의 파동 효과 등은 사용자가 화면 너머의 콘텐츠와 실제로 상호작용하고 있다는 느낌을 줍니다.</p>
        `
    },
    3: {
        category: '모바일 앱',
        title: '피트니스 트래킹 앱',
        date: '2024.09.10',
        client: '헬스테크 스타트업',
        role: '프로덕트 디자이너',
        image: 'images/ui_mobile_fitness.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>단순한 운동 기록을 넘어, 사용자의 라이프스타일 개선을 돕는 올인원 피트니스 코칭 애플리케이션입니다. 운동, 영양, 수면 데이터를 통합적으로 분석하여 개인화된 건강 가이드를 제공합니다.</p>
            
            <h2>사용자 경험(UX) 전략</h2>
            <p><strong>동기 부여 시스템:</strong> 운동 습관 형성을 위해 게이미피케이션 요소를 도입했습니다. 목표 달성 시 제공되는 배지와 레벨 시스템은 사용자의 지속적인 참여를 유도합니다.</p>
            <p><strong>직관적인 데이터 입력:</strong> 운동 중에는 복잡한 조작이 어렵다는 점을 고려하여, 제스처 기반의 간편 입력 시스템을 고안했습니다. 자주 하는 운동은 '즐겨찾기'를 통해 원터치로 기록할 수 있습니다.</p>
            
            <h2>비주얼 디자인</h2>
            <p>건강하고 활기찬 이미지를 전달하기 위해 채도가 높은 파스텔 톤의 컬러 팔레트를 사용했습니다. 복잡한 건강 데이터는 직관적인 도넛 차트와 라인 그래프로 시각화하여, 사용자가 자신의 상태를 한눈에 파악할 수 있도록 했습니다.</p>
        `
    },
    4: {
        category: '모션 디자인',
        title: '브랜드 아이덴티티 애니메이션',
        date: '2024.08.05',
        client: '이노베이트랩',
        role: '모션 디자이너',
        image: 'images/ui_creative_abstract.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>AI 기술을 선도하는 스타트업 '이노베이트랩'의 역동적인 브랜드 이미지를 구축하기 위한 모션 그래픽 프로젝트입니다. 정적인 로고에 생명력을 불어넣어, 브랜드가 추구하는 '끊임없는 진화'와 '연결'의 가치를 시각적으로 표현했습니다.</p>
            
            <h2>컨셉 개발</h2>
            <p>브랜드의 핵심 키워드인 'Synapse(신경 연결)'에서 영감을 받아, 점과 선이 유기적으로 연결되고 확장되는 모션 랭귀지를 개발했습니다. 이는 데이터와 기술이 만나 새로운 가치를 창출하는 과정을 상징합니다.</p>
            
            <h2>애니메이션 시스템</h2>
            <p>단발성 영상 제작에 그치지 않고, 다양한 매체에서 일관된 브랜드 경험을 제공할 수 있도록 모션 가이드라인을 수립했습니다.</p>
            <ul>
                <li><strong>로고 인트로/아웃트로:</strong> 유튜브 및 프레젠테이션용 시그니처 모션</li>
                <li><strong>마이크로 인터랙션:</strong> 앱 및 웹사이트의 로딩, 버튼 클릭, 화면 전환 시 사용되는 UI 모션</li>
                <li><strong>디지털 사이니지:</strong> 오피스 로비 및 전시회용 루핑 백그라운드 영상</li>
            </ul>
        `
    },
    5: {
        category: '이커머스',
        title: '패션 리테일 플랫폼',
        date: '2024.07.18',
        client: '럭셔리 패션 브랜드',
        role: 'UX 리드',
        image: 'images/ui_fashion_ecommerce.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>오프라인 매장의 고급스러운 쇼핑 경험을 디지털 환경으로 확장한 프리미엄 패션 이커머스 플랫폼입니다. 단순한 상품 판매를 넘어, 브랜드의 철학을 전달하고 고객에게 영감을 주는 콘텐츠 커머스를 지향했습니다.</p>
            
            <h2>핵심 기능: AR 피팅룸</h2>
            <p>온라인 쇼핑의 가장 큰 장벽인 '착용감 확인 불가' 문제를 해결하기 위해 웹 기반 증강현실(WebAR) 기술을 도입했습니다. 별도의 앱 설치 없이도, 사용자는 카메라를 통해 가방이나 액세서리를 가상으로 착용해보고 실제 크기와 스타일을 확인할 수 있습니다.</p>
            
            <h2>디자인 디테일</h2>
            <p>럭셔리 브랜드의 품격을 유지하기 위해 여백을 충분히 활용한 미니멀리즘 디자인을 적용했습니다. 타이포그래피는 세리프와 산세리프 서체를 조화롭게 사용하여 모던하면서도 클래식한 분위기를 연출했습니다. 또한, 고해상도 제품 이미지를 빠르게 로딩할 수 있도록 이미지 최적화 기술을 적극 활용했습니다.</p>
            
            <h2>성과</h2>
            <p>AR 기능 도입 후 제품 상세 페이지의 체류 시간이 평균 3배 증가했으며, 반품률은 15% 감소하는 유의미한 성과를 거두었습니다.</p>
        `
    },
    6: {
        category: '게임 UI',
        title: 'RPG 인터페이스 디자인',
        date: '2024.06.12',
        client: '인디 게임 스튜디오',
        role: 'UI/UX 디자이너',
        image: 'images/ui_game_fantasy.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>중세 판타지 세계관을 배경으로 하는 오픈월드 RPG 게임의 사용자 인터페이스(UI) 디자인 프로젝트입니다. 플레이어의 몰입을 방해하지 않으면서도 필요한 정보를 효과적으로 전달하는 'Diegetic UI'를 목표로 했습니다.</p>
            
            <h2>디자인 컨셉: 고대 마법서</h2>
            <p>모든 UI 요소는 게임 내 존재하는 물건처럼 보이도록 디자인했습니다. 인벤토리 창은 낡은 가죽 가방처럼, 스킬 트리는 고대 양피지에 그려진 마법진처럼 표현하여 UI 자체가 게임 세계관의 일부가 되도록 했습니다.</p>
            
            <h2>아이콘 디자인</h2>
            <p>게임의 깊이를 더하기 위해 500여 개의 아이템 및 스킬 아이콘을 픽셀 단위로 세밀하게 제작했습니다. 각 아이콘은 아이템의 등급(일반, 희귀, 전설)에 따라 테두리와 효과를 다르게 적용하여 시각적 만족감을 높였습니다.</p>
        `
    },
    7: {
        category: 'AI 도구',
        title: 'AI 이미지 생성기 인터페이스',
        date: '2024.05.28',
        client: '크리에이티브AI 스타트업',
        role: '프로덕트 디자이너',
        image: 'images/ui_ai_tool.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>복잡한 프롬프트 엔지니어링 없이도 누구나 고품질의 AI 이미지를 생성할 수 있는 웹 애플리케이션 디자인입니다. 기술적 장벽을 낮추고 창작의 즐거움에 집중할 수 있는 직관적인 도구를 만드는 것이 목표였습니다.</p>
            
            <h2>주요 기능</h2>
            <p><strong>스마트 프롬프트 빌더:</strong> 사용자가 원하는 스타일, 조명, 구도를 선택하면 자동으로 최적의 프롬프트를 생성해주는 기능을 구현했습니다. 이는 초보 사용자도 전문가 수준의 결과물을 얻을 수 있도록 돕습니다.</p>
            <p><strong>실시간 캔버스:</strong> 텍스트를 입력하는 동시에 이미지가 생성되는 과정을 실시간으로 보여주는 분할 화면 인터페이스를 도입했습니다. 이는 사용자의 창작 욕구를 자극하고 즉각적인 피드백을 제공합니다.</p>
            
            <h2>영향</h2>
            <p>베타 런칭 첫 달 만에 10만 명 이상의 가입자를 확보했으며, 사용자 커뮤니티에서 "가장 사용하기 쉬운 AI 도구"라는 평가를 받았습니다.</p>
        `
    },
    8: {
        category: '데이터 시각화',
        title: '금융 애널리틱스 대시보드',
        date: '2024.04.20',
        client: '투자 회사',
        role: '데이터 시각화 디자이너',
        image: 'images/ui_dashboard_dark.png',
        content: `
            <h2>프로젝트 개요</h2>
            <p>초단타 매매(High-Frequency Trading) 트레이더를 위한 실시간 금융 데이터 시각화 플랫폼입니다. 밀리초(ms) 단위로 변하는 시장 데이터를 지연 없이 시각화하고, 복잡한 금융 지표를 명확하게 전달하는 것이 핵심이었습니다.</p>
            
            <h2>기술적 도전과 해결</h2>
            <p>수천 개의 종목 데이터를 실시간으로 렌더링하기 위해 Canvas API와 WebGL을 활용한 고성능 차트 라이브러리를 커스텀 제작했습니다. 이를 통해 CPU 점유율을 최소화하면서도 부드러운 60fps 차트 스크롤을 구현했습니다.</p>
            
            <h2>사용자 중심 디자인</h2>
            <p>트레이더들의 시선 추적(Eye-tracking) 데이터를 분석하여, 가장 중요한 가격 정보와 거래량 데이터를 화면 중앙에 배치했습니다. 또한, 긴박한 상황에서도 실수를 방지할 수 있도록 매수/매도 버튼의 색상과 위치를 인체공학적으로 설계했습니다.</p>
        `
    }
};

// Custom cursor with particle trail
const cursor = document.querySelector('.custom-cursor');
let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;

// 파티클 트레일 시스템
const particles = [];
const maxParticles = 15;

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 2;
        this.speedX = (Math.random() - 0.5) * 1;
        this.speedY = (Math.random() - 0.5) * 1;
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.02;

        this.element = document.createElement('div');
        this.element.className = 'cursor-particle';
        this.element.style.cssText = `
            position: fixed;
            width: ${this.size}px;
            height: ${this.size}px;
            background: var(--color-accent-cyan);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 6px var(--color-accent-cyan);
        `;
        document.body.appendChild(this.element);
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= this.decay;

        this.element.style.left = this.x + 'px';
        this.element.style.top = this.y + 'px';
        this.element.style.opacity = this.life;
        this.element.style.transform = `scale(${this.life})`;

        return this.life > 0;
    }

    remove() {
        this.element.remove();
    }
}

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('active');

    // 파티클 생성 (일정 확률로)
    if (Math.random() > 0.7) {
        particles.push(new Particle(cursorX, cursorY));

        // 최대 파티클 수 제한
        if (particles.length > maxParticles) {
            const removed = particles.shift();
            removed.remove();
        }
    }
});

function animateCursor() {
    // 0.7로 증가하여 더 빠른 반응성
    cursorX += (mouseX - cursorX) * 0.7;
    cursorY += (mouseY - cursorY) * 0.7;

    // 커서의 중심을 마우스 포인터에 맞추기 위해 -50% offset 적용
    cursor.style.transform = `translate(calc(${cursorX}px - 50%), calc(${cursorY}px - 50%))`;

    // 파티클 업데이트
    for (let i = particles.length - 1; i >= 0; i--) {
        if (!particles[i].update()) {
            particles[i].remove();
            particles.splice(i, 1);
        }
    }

    requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect for cursor
const hoverElements = document.querySelectorAll('a, button, .portfolio-item, .close-btn');
hoverElements.forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// Navigation scroll effect
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Intersection Observer for fade-in
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Portfolio items 먼저 선언
const portfolioItems = document.querySelectorAll('.portfolio-item');

// Parallax effect - 스크롤 성능 최적화
let ticking = false;
let lastScrollY = window.pageYOffset;

window.addEventListener('scroll', () => {
    lastScrollY = window.pageYOffset;

    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateParallax(lastScrollY);
            ticking = false;
        });
        ticking = true;
    }
});

function updateParallax(scrolled) {
    const parallaxElements = document.querySelectorAll('.parallax');

    parallaxElements.forEach((el, index) => {
        // 호버 중이면 parallax 적용하지 않음 (흔들림 방지)
        if (el.matches(':hover') || el.classList.contains('focused')) {
            return;
        }

        const speed = 0.3 + (index % 3) * 0.1;
        const yPos = -(scrolled * speed);

        // rotation 유지하면서 parallax 적용
        el.style.transform = `translateY(${yPos}px) rotate(var(--rotation, 0deg))`;
    });
}

// 초기 parallax 적용
updateParallax(window.pageYOffset);

// 호버 시 parallax 일시 중지
portfolioItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.classList.add('focused');
    });

    item.addEventListener('mouseleave', () => {
        item.classList.remove('focused');
        // 호버 해제 후 현재 스크롤 위치에 맞춰 parallax 재적용
        setTimeout(() => {
            updateParallax(window.pageYOffset);
        }, 100);
    });
});

// Portfolio item click
const detailView = document.getElementById('detailView');
const detailContent = document.getElementById('detailContent');
const closeBtn = document.getElementById('closeBtn');

portfolioItems.forEach(item => {
    item.addEventListener('click', () => {
        const id = item.getAttribute('data-id');
        const data = portfolioData[id];

        if (data) {
            showDetail(data);
        }
    });
});

function showDetail(data) {
    const emoji = {
        'UI/UX 디자인': '🎨',
        '웹 개발': '🌐',
        '모바일 앱': '📱',
        '모션 디자인': '🎬',
        '이커머스': '🛍️',
        '게임 UI': '🎮',
        'AI 도구': '🤖',
        '데이터 시각화': '📊'
    }[data.category] || '✨';

    // Use image if available, otherwise fallback to emoji
    const imageContent = data.image
        ? `<img src="${data.image}" alt="${data.title}">`
        : emoji;

    detailContent.innerHTML = `
        <div class="detail-header">
            <div class="detail-category">${data.category}</div>
            <h1 class="detail-title">${data.title}</h1>
            <div class="detail-meta">
                <span>날짜: ${data.date}</span>
                <span>클라이언트: ${data.client}</span>
                <span>역할: ${data.role}</span>
            </div>
        </div>
        <div class="detail-image">${imageContent}</div>
        <div class="detail-body">
            ${data.content}
        </div>
    `;

    detailView.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function hideDetail() {
    detailView.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeBtn.addEventListener('click', hideDetail);

// Close on escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && detailView.classList.contains('active')) {
        hideDetail();
    }
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// WebGL Background Effect
function initWebGL() {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.position = 'fixed';
    renderer.domElement.style.top = '0';
    renderer.domElement.style.left = '0';
    renderer.domElement.style.zIndex = '-1';
    document.body.prepend(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 700;

    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 15; // Spread particles
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    // Material
    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x00d4ff,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });

    // Mesh
    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);

    camera.position.z = 3;

    // Mouse interaction
    let webGLMouseX = 0;
    let webGLMouseY = 0;

    document.addEventListener('mousemove', (event) => {
        webGLMouseX = event.clientX / window.innerWidth - 0.5;
        webGLMouseY = event.clientY / window.innerHeight - 0.5;
    });

    // Animation
    const clock = new THREE.Clock();

    function animate() {
        const elapsedTime = clock.getElapsedTime();

        // Rotate entire system
        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.rotation.x = elapsedTime * 0.02;

        // Mouse interaction
        particlesMesh.rotation.y += webGLMouseX * 0.1;
        particlesMesh.rotation.x += webGLMouseY * 0.1;

        // Wave effect
        const positions = particlesGeometry.attributes.position.array;
        for (let i = 0; i < particlesCount; i++) {
            const i3 = i * 3;
            const x = particlesGeometry.attributes.position.array[i3];
            // positions[i3 + 1] = Math.sin(elapsedTime + x) * 0.5; // Simple wave
        }
        particlesGeometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Initialize WebGL after DOM content is loaded
document.addEventListener('DOMContentLoaded', () => {
    initWebGL();
});
