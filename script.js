// ============================================================================
// 전역 변수 및 상수
// ============================================================================

// 이미지 경로 배열
const bCutImages = [
    '제이 B컷 이미지/1.webp',
    '제이 B컷 이미지/2.webp',
    '제이 B컷 이미지/3.webp',
    '제이 B컷 이미지/4.webp',
    '제이 B컷 이미지/5.webp',
    '제이 B컷 이미지/6.webp',
    '제이 B컷 이미지/7.webp',
    '제이 B컷 이미지/8.webp',
    '제이 B컷 이미지/9.webp',
    '제이 B컷 이미지/10.webp',
    '제이 B컷 이미지/11.webp',
    '제이 B컷 이미지/J.png'
];

const sceneImages = [
    '제이 첫 장면 이미지/첫장면1-2.gif',
    '제이 첫 장면 이미지/첫장면1-2.jpg',
    '제이 첫 장면 이미지/첫장면2-1.gif',
    '제이 첫 장면 이미지/첫장면2-2.jpg',
    '제이 첫 장면 이미지/첫장면3-1.gif',
    '제이 첫 장면 이미지/첫장면3-2.jpg'
];

// 모든 이미지 통합
const allImages = [...bCutImages, ...sceneImages];

// 현재 모달에서 보고 있는 이미지 인덱스
let currentImageIndex = 0;

// 배경음악 상태
let isMusicPlaying = false;

// DOM 요소들
let musicToggle, backgroundMusic, navMenu, hamburger, galleryGrid, modal, modalImage, modalCaption;

// ============================================================================
// 초기화 함수
// ============================================================================

document.addEventListener('DOMContentLoaded', function() {
    // DOM 요소 초기화
    initializeDOMElements();
    
    // 이벤트 리스너 등록
    setupEventListeners();
    
    // 갤러리 생성
    createGallery();
    
    // 장면 네비게이션 설정
    setupSceneNavigation();
    
    // 파티클 효과 초기화
    initializeParticles();
    
    // 네비게이션 스크롤 효과
    setupScrollNavigation();
    
    // 페이드 인 애니메이션
    setupFadeInAnimations();
    
    // 이미지 지연 로딩
    setupLazyLoading();
    
    console.log('제시 포드 캐릭터 사이트가 로드되었습니다.');
});

// ============================================================================
// DOM 요소 초기화
// ============================================================================

function initializeDOMElements() {
    musicToggle = document.getElementById('musicToggle');
    backgroundMusic = document.getElementById('backgroundMusic');
    navMenu = document.getElementById('navMenu');
    hamburger = document.getElementById('hamburger');
    galleryGrid = document.getElementById('galleryGrid');
    modal = document.getElementById('imageModal');
    modalImage = document.getElementById('modalImage');
    modalCaption = document.getElementById('modalCaption');
    
    // 요소 존재 확인
    if (!musicToggle || !backgroundMusic || !navMenu || !hamburger || !galleryGrid || !modal) {
        console.error('일부 DOM 요소를 찾을 수 없습니다.');
        return false;
    }
    
    return true;
}

// ============================================================================
// 이벤트 리스너 설정
// ============================================================================

function setupEventListeners() {
    // 배경음악 토글
    if (musicToggle && backgroundMusic) {
        musicToggle.addEventListener('click', toggleBackgroundMusic);
    }
    
    // 햄버거 메뉴 토글
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // 네비게이션 링크 클릭 (모바일에서 메뉴 닫기)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
    
    // 모달 관련 이벤트
    if (modal) {
        // 모달 닫기 (X 버튼)
        const modalClose = document.querySelector('.modal-close');
        if (modalClose) {
            modalClose.addEventListener('click', closeModal);
        }
        
        // 모달 닫기 (배경 클릭)
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
        // 모달 네비게이션
        const modalPrev = document.getElementById('modalPrev');
        const modalNext = document.getElementById('modalNext');
        
        if (modalPrev) {
            modalPrev.addEventListener('click', showPreviousImage);
        }
        
        if (modalNext) {
            modalNext.addEventListener('click', showNextImage);
        }
    }
    
    // 키보드 이벤트
    document.addEventListener('keydown', handleKeyboardEvents);
    
    // 윈도우 리사이즈 이벤트
    window.addEventListener('resize', handleWindowResize);
    
    // 스크롤 이벤트 (헤더 효과)
    window.addEventListener('scroll', handleScroll);
}

// ============================================================================
// 배경음악 기능
// ============================================================================

function toggleBackgroundMusic() {
    if (!backgroundMusic || !musicToggle) return;
    
    try {
        if (isMusicPlaying) {
            backgroundMusic.pause();
            musicToggle.classList.remove('playing');
            musicToggle.innerHTML = '<i class="fas fa-music"></i>';
            isMusicPlaying = false;
        } else {
            // 브라우저 자동재생 정책 때문에 사용자 상호작용이 필요
            const playPromise = backgroundMusic.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    musicToggle.classList.add('playing');
                    musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
                    isMusicPlaying = true;
                }).catch(error => {
                    console.log('음악 재생 실패:', error);
                    alert('음악을 재생할 수 없습니다. 브라우저 설정을 확인해주세요.');
                });
            }
        }
    } catch (error) {
        console.error('음악 재생 중 오류:', error);
        alert('음악 파일을 찾을 수 없습니다.');
    }
}

// ============================================================================
// 모바일 메뉴 기능
// ============================================================================

function toggleMobileMenu() {
    if (!hamburger || !navMenu) return;
    
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // 바디 스크롤 제어
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function closeMobileMenu() {
    if (!hamburger || !navMenu) return;
    
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// ============================================================================
// 갤러리 생성 및 관리
// ============================================================================

function createGallery() {
    if (!galleryGrid) {
        console.error('갤러리 그리드를 찾을 수 없습니다.');
        return;
    }
    
    // 갤러리 초기화
    galleryGrid.innerHTML = '';
    
    allImages.forEach((imagePath, index) => {
        const galleryItem = createGalleryItem(imagePath, index);
        galleryGrid.appendChild(galleryItem);
    });
}

function createGalleryItem(imagePath, index) {
    // 갤러리 아이템 컨테이너 생성
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    galleryItem.setAttribute('data-index', index);
    
    // 이미지 요소 생성
    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = getImageAltText(imagePath);
    img.loading = 'lazy'; // 지연 로딩
    
    // 오버레이 생성
    const overlay = document.createElement('div');
    overlay.className = 'gallery-item-overlay';
    overlay.innerHTML = '<i class="fas fa-search-plus"></i>';
    
    // 클릭 이벤트 추가
    galleryItem.addEventListener('click', () => openModal(index));
    
    // 이미지 로드 에러 처리
    img.addEventListener('error', function() {
        console.warn(`이미지 로드 실패: ${imagePath}`);
        this.alt = '이미지를 불러올 수 없습니다';
        this.style.backgroundColor = '#f0f0f0';
        this.style.display = 'flex';
        this.style.alignItems = 'center';
        this.style.justifyContent = 'center';
    });
    
    // 이미지 로드 성공 시 페이드 인 효과
    img.addEventListener('load', function() {
        this.style.opacity = '0';
        this.style.transition = 'opacity 0.3s ease';
        setTimeout(() => {
            this.style.opacity = '1';
        }, 100);
    });
    
    galleryItem.appendChild(img);
    galleryItem.appendChild(overlay);
    
    return galleryItem;
}

function getImageAltText(imagePath) {
    const filename = imagePath.split('/').pop();
    
    if (filename.includes('첫장면')) {
        return `제시 첫 장면 - ${filename}`;
    } else if (filename === 'J.png') {
        return '제시 포드 메인 이미지';
    } else {
        return `제시 포드 이미지 - ${filename}`;
    }
}

// ============================================================================
// 이미지 모달 기능
// ============================================================================

function openModal(index) {
    if (!modal || !modalImage) return;
    
    currentImageIndex = index;
    updateModalImage();
    modal.style.display = 'block';
    
    // 바디 스크롤 방지
    document.body.style.overflow = 'hidden';
    
    // ESC 키로 닫기 안내
    setTimeout(() => {
        if (modal.style.display === 'block') {
            console.log('ESC 키를 눌러 모달을 닫을 수 있습니다.');
        }
    }, 1000);
}

function closeModal() {
    if (!modal) return;
    
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function updateModalImage() {
    if (!modalImage || !modalCaption) return;
    
    const imagePath = allImages[currentImageIndex];
    modalImage.src = imagePath;
    modalImage.alt = getImageAltText(imagePath);
    modalCaption.textContent = getImageCaption(imagePath);
    
    // 이미지 로드 상태 표시
    modalImage.style.opacity = '0';
    
    modalImage.onload = function() {
        this.style.opacity = '1';
    };
    
    modalImage.onerror = function() {
        console.error(`모달 이미지 로드 실패: ${imagePath}`);
        modalCaption.textContent = '이미지를 불러올 수 없습니다';
    };
}

function getImageCaption(imagePath) {
    const filename = imagePath.split('/').pop();
    
    if (filename.includes('첫장면1')) {
        return '첫 장면 1 - 해변에서의 만남';
    } else if (filename.includes('첫장면2')) {
        return '첫 장면 2 - 서핑숍에서';
    } else if (filename.includes('첫장면3')) {
        return '첫 장면 3 - 고백의 순간';
    } else if (filename === 'J.png') {
        return '제시 포드 (J) - 메인 캐릭터 이미지';
    } else {
        return `제시 포드 - ${filename}`;
    }
}

function showPreviousImage() {
    currentImageIndex = (currentImageIndex - 1 + allImages.length) % allImages.length;
    updateModalImage();
}

function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % allImages.length;
    updateModalImage();
}

// ============================================================================
// 키보드 이벤트 처리
// ============================================================================

function handleKeyboardEvents(e) {
    // 모달이 열려있을 때만 동작
    if (modal && modal.style.display === 'block') {
        switch(e.key) {
            case 'Escape':
                closeModal();
                break;
            case 'ArrowLeft':
                showPreviousImage();
                break;
            case 'ArrowRight':
                showNextImage();
                break;
        }
    }
    
    // 음악 토글 (스페이스 바 - 모달이 닫혀있을 때만)
    if (e.key === ' ' && (!modal || modal.style.display === 'none')) {
        e.preventDefault();
        toggleBackgroundMusic();
    }
}

// ============================================================================
// 장면 네비게이션 기능
// ============================================================================

function setupSceneNavigation() {
    const sceneNavBtns = document.querySelectorAll('.scene-nav-btn');
    const scenes = document.querySelectorAll('.scene[data-scene]');
    
    if (sceneNavBtns.length === 0 || scenes.length === 0) {
        console.warn('장면 네비게이션 요소를 찾을 수 없습니다.');
        return;
    }
    
    // 네비게이션 버튼 클릭 이벤트
    sceneNavBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const targetScene = this.getAttribute('data-scene');
            showScene(targetScene);
            
            // 활성 버튼 변경
            sceneNavBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // 초기 장면 설정 (장면 1)
    showScene('1');
}

function showScene(sceneNumber) {
    const scenes = document.querySelectorAll('.scene[data-scene]');
    
    scenes.forEach(scene => {
        const sceneData = scene.getAttribute('data-scene');
        if (sceneData === sceneNumber) {
            scene.classList.add('active');
        } else {
            scene.classList.remove('active');
        }
    });
}

// ============================================================================
// 파티클 효과 초기화
// ============================================================================

function initializeParticles() {
    // 파티클 컨테이너가 있는지 확인
    const particlesContainer = document.getElementById('particles-js');
    if (!particlesContainer) {
        console.warn('Particles 컨테이너를 찾을 수 없습니다.');
        return;
    }
    
    // Particles.js 라이브러리가 로드되었는지 확인
    if (typeof particlesJS === 'undefined') {
        console.warn('Particles.js 라이브러리가 로드되지 않았습니다. 기본 배경으로 표시합니다.');
        // 파티클이 없어도 배경은 보이도록 설정
        particlesContainer.style.background = 'linear-gradient(135deg, rgba(26, 54, 93, 0.05) 0%, rgba(45, 125, 210, 0.03) 100%)';
        return;
    }
    
    // 모바일에서는 파티클 수를 줄여서 성능 최적화
    const isMobile = window.innerWidth <= 768;
    const particleCount = isMobile ? 25 : 80;
    
    particlesJS('particles-js', {
        particles: {
            number: {
                value: particleCount,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: ['#1a365d', '#2d7dd2', '#f6ad55', '#4a5568', '#2b6cb0']
            },
            shape: {
                type: ['circle', 'triangle'],
                stroke: {
                    width: 1,
                    color: '#2d7dd2'
                }
            },
            opacity: {
                value: 0.6,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.3,
                    sync: false
                }
            },
            size: {
                value: 4,
                random: true,
                anim: {
                    enable: true,
                    speed: 2,
                    size_min: 1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 120,
                color: '#2d7dd2',
                opacity: 0.4,
                width: 1.5
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: true,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: !isMobile, // 모바일에서는 호버 효과 비활성화
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 200,
                    line_linked: {
                        opacity: 0.8
                    }
                },
                push: {
                    particles_nb: 6
                }
            }
        },
        retina_detect: true
    });
    
    // 초기화 완료 로그
    console.log(`🎨 파티클 효과가 초기화되었습니다! (파티클 수: ${particleCount}, 모바일: ${isMobile})`);
    
    // 파티클이 제대로 표시되는지 확인
    setTimeout(() => {
        const canvas = particlesContainer.querySelector('canvas');
        if (canvas) {
            console.log('✅ 파티클 캔버스가 성공적으로 생성되었습니다.');
        } else {
            console.warn('⚠️ 파티클 캔버스 생성에 실패했습니다.');
        }
    }, 1000);
}

// ============================================================================
// 스크롤 관련 기능
// ============================================================================

function setupScrollNavigation() {
    // 부드러운 스크롤을 위한 네비게이션 링크 처리
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // 모바일 메뉴 닫기
                closeMobileMenu();
            }
        });
    });
}

function handleScroll() {
    const header = document.querySelector('.header');
    if (!header) return;
    
    // 스크롤 위치에 따른 헤더 스타일 변경
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
}

// ============================================================================
// 페이드 인 애니메이션
// ============================================================================

function setupFadeInAnimations() {
    // Intersection Observer를 사용한 스크롤 애니메이션
    if ('IntersectionObserver' in window) {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target); // 한 번만 실행
                }
            });
        }, observerOptions);
        
        // 애니메이션을 적용할 요소들 선택
        const animateElements = document.querySelectorAll('.profile-section, .scene, .gallery-item');
        animateElements.forEach(el => {
            observer.observe(el);
        });
    } else {
        // Intersection Observer를 지원하지 않는 브라우저의 경우 즉시 표시
        const animateElements = document.querySelectorAll('.profile-section, .scene, .gallery-item');
        animateElements.forEach(el => {
            el.classList.add('fade-in');
        });
    }
}

// ============================================================================
// 지연 로딩 설정
// ============================================================================

function setupLazyLoading() {
    // 이미지 지연 로딩을 위한 Intersection Observer
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // data-src가 있으면 src로 변경 (필요시)
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    
                    // loading 클래스 제거
                    img.classList.remove('loading');
                    
                    observer.unobserve(img);
                }
            });
        });
        
        // loading="lazy" 속성이 있는 이미지들 관찰
        const lazyImages = document.querySelectorAll('img[loading="lazy"]');
        lazyImages.forEach(img => {
            img.classList.add('loading');
            imageObserver.observe(img);
        });
    }
}

// ============================================================================
// 윈도우 리사이즈 처리
// ============================================================================

function handleWindowResize() {
    // 모바일 메뉴가 열려있는 상태에서 데스크톱으로 전환될 때 처리
    if (window.innerWidth > 768) {
        closeMobileMenu();
    }
    
    // 갤러리 리사이즈 처리 (필요시)
    // 현재는 CSS Grid로 자동 처리되므로 별도 작업 불필요
}

// ============================================================================
// 유틸리티 함수들
// ============================================================================

// 디바이스 타입 감지
function isMobileDevice() {
    return window.innerWidth <= 768;
}

// 터치 디바이스 감지
function isTouchDevice() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
}

// 이미지 사전 로딩 (선택적)
function preloadImages() {
    allImages.forEach(imagePath => {
        const img = new Image();
        img.src = imagePath;
    });
}

// 에러 로깅
function logError(message, error) {
    console.error(`[제시 포드 사이트] ${message}:`, error);
}

// ============================================================================
// 성능 최적화
// ============================================================================

// 스크롤 이벤트 스로틀링
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// 디바운스 함수
function debounce(func, wait, immediate) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// 스크롤 이벤트에 스로틀링 적용
window.addEventListener('scroll', throttle(handleScroll, 16)); // ~60fps

// 리사이즈 이벤트에 디바운스 적용
window.addEventListener('resize', debounce(handleWindowResize, 250));

// ============================================================================
// 접근성 개선
// ============================================================================

// 키보드 포커스 관리
document.addEventListener('keydown', function(e) {
    // Tab 키 네비게이션 개선
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }
});

document.addEventListener('mousedown', function() {
    document.body.classList.remove('keyboard-navigation');
});

// 스크린 리더를 위한 아리아 라벨 업데이트
function updateAriaLabels() {
    if (musicToggle) {
        const label = isMusicPlaying ? '배경음악 정지' : '배경음악 재생';
        musicToggle.setAttribute('aria-label', label);
    }
}

// ============================================================================
// 개발 모드 디버깅
// ============================================================================

// 개발 환경에서만 실행되는 디버깅 기능
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    // 디버깅 정보 출력
    console.log('🌊 제시 포드 캐릭터 사이트 - 개발 모드');
    console.log('📸 총 이미지 수:', allImages.length);
    console.log('🎵 배경음악 파일:', '제이 브금.mp3');
    
    // 전역 디버깅 함수 추가
    window.jessieDebug = {
        images: allImages,
        openModal: openModal,
        toggleMusic: toggleBackgroundMusic,
        currentIndex: () => currentImageIndex
    };
}

// ============================================================================
// 에러 처리 및 복구
// ============================================================================

// 전역 에러 핸들러
window.addEventListener('error', function(e) {
    logError('전역 오류 발생', e.error);
});

// Promise 에러 처리
window.addEventListener('unhandledrejection', function(e) {
    logError('처리되지 않은 Promise 거부', e.reason);
    e.preventDefault(); // 브라우저 콘솔에 표시되지 않도록 방지
});

// 페이지 언로드 시 정리
window.addEventListener('beforeunload', function() {
    // 음악 정지
    if (backgroundMusic && isMusicPlaying) {
        backgroundMusic.pause();
    }
    
    // 모바일 메뉴 닫기
    closeMobileMenu();
    
    // 모달 닫기
    closeModal();
});

// ============================================================================
// 초기화 완료 체크
// ============================================================================

// DOM 로딩 완료 후 최종 검증
window.addEventListener('load', function() {
    // 필수 요소들이 모두 로드되었는지 확인
    const requiredElements = [
        'musicToggle',
        'backgroundMusic', 
        'navMenu',
        'hamburger',
        'galleryGrid',
        'imageModal'
    ];
    
    const missingElements = requiredElements.filter(id => !document.getElementById(id));
    
    if (missingElements.length > 0) {
        console.warn('누락된 요소들:', missingElements);
    } else {
        console.log('✅ 모든 요소가 성공적으로 로드되었습니다.');
    }
    
    // 이미지 사전 로딩 (선택적, 성능에 따라 결정)
    if (!isMobileDevice()) {
        setTimeout(preloadImages, 2000); // 2초 후 사전 로딩 시작
    }
});

// 서비스 워커 등록 (PWA를 원할 경우, 선택적)
/*
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
            .then(function(registration) {
                console.log('ServiceWorker 등록 성공:', registration.scope);
            })
            .catch(function(error) {
                console.log('ServiceWorker 등록 실패:', error);
            });
    });
}
*/
