document.addEventListener("DOMContentLoaded", () => {
  // 1. 프로필 좌측 메뉴 탭 전환
  const sideButtons = Array.from(document.querySelectorAll(".side-btn"));
  const tabContents = Array.from(document.querySelectorAll(".spec-tab-content"));

  sideButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = `tab-${btn.dataset.tab}`;

      sideButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      tabContents.forEach((panel) => {
        panel.classList.toggle("active", panel.id === targetId);
      });
    });
  });

  // 2. 상단 메뉴 클릭 시 활성 표시 및 히어로 문구 동기화
  const navLinks = Array.from(document.querySelectorAll(".top-nav .nav-link"));
  const heroTitle = document.getElementById("hero-title");
  const heroDesc = document.getElementById("hero-desc");

  const heroPresets = {
    about: {
      title: "내 프로필 & 교과 개요",
      desc: "한신대학교 AI·SW계열 1학년 이준호의 소개와 학습 환경 정보를 확인합니다."
    },
    projects: {
      title: "만든 것 & 프로젝트",
      desc: "웹 스토어, 웹 노트 앱, 알고리즘 시뮬레이터 등 직접 만든 결과물을 모았습니다."
    },
    status: {
      title: "나의 역량 신호등",
      desc: "HTML·CSS·JS, 자료구조·알고리즘, 웹 보안, 배포 영역별 자체 점검 현황입니다."
    },
    stack: {
      title: "사용 기술",
      desc: "프로젝트와 실습에서 활용하는 언어, 프레임워크, 데이터베이스 및 보안 도구입니다."
    }
  };

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => item.classList.remove("active"));
      link.classList.add("active");

      const key = link.dataset.section;
      if (heroPresets[key]) {
        heroTitle.textContent = heroPresets[key].title;
        heroDesc.textContent = heroPresets[key].desc;
      }
    });
  });
});
