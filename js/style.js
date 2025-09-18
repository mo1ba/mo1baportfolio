let isModalOpen = false;

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // 배경 스크롤 방지
        isModalOpen = true;
    }
}

// 모달 닫기 함수
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // 배경 스크롤 복원
        isModalOpen = false;
    }
}

// 모달 배경 클릭 시 닫기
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
$(document).ready(function () {

    $('html, body').scrollTop(0);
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

    // ========== 네비게이션 ==========
    function updateActiveNav(sectionIndex) {
        $('.fixed-gnb li a').removeClass('active');
        if (sectionIndex >= 3 && sectionIndex <= 6) {
            $('.fixed-gnb li a[href="#project1"]').addClass('active');
        } else if (sectionIndex === 7) {
            $('.fixed-gnb li a[href="#contact"]').addClass('active');
        } else {
            $('.fixed-gnb li a').eq(sectionIndex).addClass('active');
        }
    }
    // .h-wrap section 시작과 끝만 나타남
    function updateHeaderVisibility(sectionIndex) {
        const $hwrap = $('.h-wrap');
        if (sectionIndex === 0 || sectionIndex === 7) {
            $hwrap.fadeIn(300);
        } else {
            $hwrap.fadeOut(300);
        }
    }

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

    // ========== 네비 클릭 ==========
    $(".fixed-gnb li a").on("click", function (e) {
        e.preventDefault();
        if (isAnimating) return;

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

    // ========== 마우스 휠 ==========
    $(window).on('wheel', function (e) {
        // 모달이 열려있으면 풀페이지 스크롤 비활성화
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

    // ========== 키보드 네비 ==========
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

    // ========== 반응형 로그 ==========
    $(window).resize(function () {
        if ($(window).width() < 768) {
            console.log('모바일');
        } else if ($(window).width() < 1200) {
            console.log('태블릿');
        } else {
            console.log('데스크탑');
        }
    });
// ========== 파티클 ==========
function createIntroParticles() {
    const container = document.querySelector('.i-contain');
    if (!container) return;
    
    const particleCount = 150;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // 랜덤 크기와 위치
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // 랜덤 애니메이션 지연
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        container.appendChild(particle);
    }
}

function createContactParticles() {
    const container = document.querySelector('#contact');
    if (!container) return;
    
    const particleCount = 150;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'contact-particle';
        
        // 랜덤 크기와 위치
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // 랜덤 애니메이션 지연
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        
        container.appendChild(particle);
    }
}

    

    // ========== 스킬 애니메이션 ==========
    function startSkillAnimation() {
        $('.s-item').each(function (index) {
            const $bar = $(this).find('.s-bar-fill');
            const $percentage = $(this).find('.s-per');
            const targetWidth = parseInt($bar.data('width'), 10);

            // 초기화
            $bar.css("width", "0%");
            $percentage.text("0%");

            // 바 + 숫자 동시에 애니메이션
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

    // ========== 초기화 ==========
    updateActiveNav(0);
    updateHeaderVisibility(0);
    createIntroParticles();
    createContactParticles();

    const skillSection = document.querySelector('#skill');
    if (skillSection) skillObserver.observe(skillSection);

    if (typeof AOS !== 'undefined') {
        AOS.init({ duration: 1100, once: false });
    }

}); // js end //