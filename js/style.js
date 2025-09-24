// ========== 전역 변수 ==========
let isModalOpen = false;
let isScrolling = false;
let isAnimating = false;
let currentSection = 0;

const sections = [
    '#intro',
    '#about',
    '#skill',
    '#project1',
    '#project2',
    '#project3',
    '#project4',
    '#contact'
];

// ========== 모달 관련 함수 ==========
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        isModalOpen = true;
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        isModalOpen = false;
    }
}

// 모달 오버레이 클릭 시 닫기
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('m-overlay')) {
        const modalId = e.target.id;
        closeModal(modalId);
    }
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        const activeModal = document.querySelector('.m-overlay.active');
        if (activeModal) {
            closeModal(activeModal.id);
        }
    }
});

// ========== jQuery 시작 ==========
$(document).ready(function () {

    // ========== 섹션 높이 강제 세팅 ==========
    function setFullHeight() {
        const winH = window.innerHeight;
        const sectionSelectors = ['#intro', '#about', '#skill', '#project1', '#project2', '#project3', '#project4', '#contact'];
        
        sectionSelectors.forEach(selector => {
            $(selector).css("height", winH + "px");
        });
        
        $('.i-contain').css("height", winH + "px");
    }

    setFullHeight();
    $(window).on("resize orientationchange", setFullHeight);

    // ========== 초기 설정 ==========
    $('html, body').scrollTop(0);

    // ========== 네비게이션 업데이트 ==========
    function updateActiveNav(sectionIndex) {
        // 데스크탑 네비게이션
        $('.fixed-gnb li a').removeClass('active');
        if (sectionIndex >= 3 && sectionIndex <= 6) {
            $('.fixed-gnb li a[href="#project1"]').addClass('active');
        } else if (sectionIndex === 7) {
            $('.fixed-gnb li a[href="#contact"]').addClass('active');
        } else {
            $('.fixed-gnb li a').eq(sectionIndex).addClass('active');
        }

        // 모바일 메뉴 네비게이션
        $('.m-menu-item a').removeClass('active');
        if (sectionIndex >= 3 && sectionIndex <= 6) {
            // project1, 2, 3, 4일 때 Project 활성화
            $('.m-menu-item a[href="#project1"]').addClass('active');
        } else {
            const currentHash = sections[sectionIndex];
            $('.m-menu-item a[href="' + currentHash + '"]').addClass('active');
        }
    }

    function updateHeaderVisibility(sectionIndex) {
        const $hwrap = $('.h-wrap');
        if (sectionIndex === 0 || sectionIndex === 7) {
            $hwrap.fadeIn(300);
        } else {
            $hwrap.fadeOut(300);
        }
    }

    // ========== 현재 섹션 감지 ==========
    function detectCurrentSection() {
        if (isAnimating) return;

        const scrollTop = $(window).scrollTop();
        const windowHeight = $(window).height();

        sections.forEach((section, index) => {
            const $section = $(section);
            if ($section.length === 0) return;

            const sectionTop = $section.offset().top;
            const sectionHeight = $section.outerHeight();

            if (scrollTop >= sectionTop - windowHeight / 3 &&
                scrollTop < sectionTop + sectionHeight - windowHeight / 3) {
                if (currentSection !== index) {
                    currentSection = index;
                    updateActiveNav(index);
                    updateHeaderVisibility(index);
                }
            }
        });
    }

    // ========== 네비게이션 클릭 이벤트 ==========
    $(".fixed-gnb li a").on("click", function (e) {
        e.preventDefault();
        if (isAnimating) return;

        // Go TOP 버튼
        if ($(this).parent().attr('id') === 'top') {
            currentSection = 0;
            isScrolling = true;
            isAnimating = true;

            $('html, body').animate({ scrollTop: 0 }, 500, function () {
                updateActiveNav(0);
                updateHeaderVisibility(0);
                isScrolling = false;
                isAnimating = false;
            });
            return;
        }

        // 일반 네비게이션
        if (this.hash !== "") {
            let hash = this.hash;
            let sectionIndex = sections.indexOf(hash);
            if (sectionIndex === -1) return;

            currentSection = sectionIndex;
            isAnimating = true;

            $("html, body").animate({
                scrollTop: $(hash).offset().top
            }, 500, function () {
                updateActiveNav(sectionIndex);
                updateHeaderVisibility(sectionIndex);
                isAnimating = false;
            });
        }
    });

    // ========== 스크롤 감지 ==========
    $(window).on('scroll', function () {
        if (!isAnimating) detectCurrentSection();
    });

    // ========== 마우스 휠 이벤트 ==========
    $(window).on('wheel', function (e) {
        if (isModalOpen) return;
        
        if (!isScrolling && !isAnimating) {
            e.preventDefault();
            isScrolling = true;
            isAnimating = true;

            if (e.originalEvent.deltaY > 0 && currentSection < sections.length - 1) {
                currentSection++;
            } else if (e.originalEvent.deltaY < 0 && currentSection > 0) {
                currentSection--;
            }

            $("html, body").animate({
                scrollTop: $(sections[currentSection]).offset().top
            }, 600, function () {
                updateActiveNav(currentSection);
                updateHeaderVisibility(currentSection);
                isScrolling = false;
                isAnimating = false;
            });
        }
    });

    // ========== 키보드 네비게이션 ==========
    $(document).on('keydown', function (e) {
        if (isAnimating || isModalOpen) return;

        let targetIndex = currentSection;
        if (e.key === 'ArrowDown' || e.key === 'PageDown') {
            if (currentSection < sections.length - 1) targetIndex++;
        } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
            if (currentSection > 0) targetIndex--;
        } else if (e.key === 'Home') {
            targetIndex = 0;
        } else if (e.key === 'End') {
            targetIndex = sections.length - 1;
        } else {
            return;
        }

        e.preventDefault();
        isAnimating = true;
        currentSection = targetIndex;

        $("html, body").animate({
            scrollTop: $(sections[currentSection]).offset().top
        }, 600, function () {
            updateActiveNav(currentSection);
            updateHeaderVisibility(currentSection);
            isAnimating = false;
        });
    });

    // ========== 파티클 생성 ==========
    function createParticles() {
        const container1 = document.querySelector('.i-contain');
        const container2 = document.querySelector('#contact');
        if (!container1 && !container2) return;
        
        const particleCount = 150;
        
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            
            const size = Math.random() * 4 + 2;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
            
            if (container1) {
                container1.appendChild(particle);
            }
            
            if (container2) {
                const clone = particle.cloneNode(true);
                clone.className = 'contact-particle';
                container2.appendChild(clone);
            }
        }
    }

    // ========== 스킬 애니메이션 ==========
    function startSkillAnimation() {
        $('.s-item').each(function (index) {
            const $bar = $(this).find('.s-bar-fill');
            const $percentage = $(this).find('.s-per');
            const targetWidth = parseInt($bar.data('width'), 10);

            $bar.css("width", "0%");
            $percentage.text("0%");

            $({ progress: 0 }).delay(index * 150).animate({ progress: targetWidth }, {
                duration: 1500,
                easing: "swing",
                step: function (now) {
                    $bar.css("width", now + "%");
                    $percentage.text(Math.round(now) + "%");
                },
                complete: function () {
                    $bar.css("width", targetWidth + "%");
                    $percentage.text(targetWidth + "%");
                }
            });
        });
    }

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startSkillAnimation();
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    // ========== 모바일 메뉴 ==========
    const mGnbWrap = document.querySelector('.m-gnb-wrap');
    const openBtn = document.querySelector('.m-gnb button.open');
    const menuList = document.querySelector('.m-menu-list');
    const menuItems = document.querySelectorAll('.m-menu-item a');
    const mobileTopBtn = document.querySelector('.m-gnb a.talk');

    // 메뉴 열기/닫기
    if (openBtn && menuList && mGnbWrap) {
        openBtn.addEventListener('click', () => {
            const isOpen = openBtn.classList.contains('on');
            
            if (isOpen) {
                // 닫기
                openBtn.classList.remove('on');
                openBtn.setAttribute('aria-expanded', 'false');
                menuList.classList.remove('active');
                mGnbWrap.classList.remove('menu-open');
                document.body.style.overflow = '';
            } else {
                // 열기
                openBtn.classList.add('on');
                openBtn.setAttribute('aria-expanded', 'true');
                menuList.classList.add('active');
                mGnbWrap.classList.add('menu-open');
                document.body.style.overflow = 'hidden';
            }
        });
    }

    // 오버레이 클릭 시 메뉴 닫기
    if (mGnbWrap) {
        mGnbWrap.addEventListener('click', (e) => {
            // 오버레이 영역 클릭 시 (메뉴 리스트 외부)
            if (e.target === mGnbWrap || e.target === mGnbWrap.querySelector('::before')) {
                if (mGnbWrap.classList.contains('menu-open')) {
                    openBtn.classList.remove('on');
                    openBtn.setAttribute('aria-expanded', 'false');
                    menuList.classList.remove('active');
                    mGnbWrap.classList.remove('menu-open');
                    document.body.style.overflow = '';
                }
            }
        });
    }

    // 메뉴 항목 클릭 시 섹션 이동 (메뉴는 닫지 않음)
    if (menuItems && menuList && openBtn) {
        menuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const target = item.getAttribute('href');
                
                // 섹션으로 이동
                const sectionIndex = sections.indexOf(target);
                if (sectionIndex !== -1) {
                    currentSection = sectionIndex;
                    isAnimating = true;
                    
                    $("html, body").animate({
                        scrollTop: $(target).offset().top
                    }, 600, function () {
                        updateActiveNav(sectionIndex);
                        updateHeaderVisibility(sectionIndex);
                        isAnimating = false;
                    });
                }
            });
        });
    }

    // 모바일 Go TOP 버튼
    if (mobileTopBtn) {
        mobileTopBtn.addEventListener('click', (e) => {
            e.preventDefault();
            currentSection = 0;
            isAnimating = true;
            
            $('html, body').animate({ scrollTop: 0 }, 600, function () {
                updateActiveNav(0);
                updateHeaderVisibility(0);
                isAnimating = false;
            });
        });
    }

    // ESC 키로 모바일 메뉴 닫기
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuList && menuList.classList.contains('active') && openBtn && mGnbWrap) {
            openBtn.classList.remove('on');
            openBtn.setAttribute('aria-expanded', 'false');
            menuList.classList.remove('active');
            mGnbWrap.classList.remove('menu-open');
            document.body.style.overflow = '';
        }
    });

    // ========== 초기화 ==========
    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1100, once: false });
    }

    updateActiveNav(0);
    updateHeaderVisibility(0);
    createParticles();

    const skillSection = document.querySelector('#skill');
    if (skillSection) skillObserver.observe(skillSection);

}); // jQuery end