document.addEventListener("DOMContentLoaded", () => {
  // 1. 다크 모드 토글 및 localStorage 상태 유지
  const themeToggleBtn = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("portfolio-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggleBtn.textContent = "라이트 모드 전환";
  }

  themeToggleBtn.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    themeToggleBtn.textContent = isDark ? "라이트 모드 전환" : "다크 모드 전환";
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });

  // 2. 프로젝트 카테고리 필터링 (DOM & 배열 메서드 활용)
  const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));
  const projectCards = Array.from(document.querySelectorAll("#project-list .card"));

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // 버튼 활성화 상태 변경
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      const selectedCategory = button.dataset.filter;

      // 선택한 카테고리에 맞는 카드만 표시
      projectCards.forEach((card) => {
        const isMatch =
          selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("hidden", !isMatch);
      });
    });
  });
});