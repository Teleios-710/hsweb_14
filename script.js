document.addEventListener("DOMContentLoaded", () => {
  // 1. 포인트 컬러 테마 전환 (시안 <-> 바이올렛)
  const accentBtn = document.getElementById("accent-switch");
  const savedAccent = localStorage.getItem("junho-accent");

  if (savedAccent === "alt") {
    document.body.classList.add("alt-accent");
  }

  accentBtn.addEventListener("click", () => {
    const isAlt = document.body.classList.toggle("alt-accent");
    localStorage.setItem("junho-accent", isAlt ? "alt" : "cyan");
  });

  // 2. 프로젝트 카테고리 필터링
  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const projectRows = Array.from(document.querySelectorAll("#project-feed .project-row"));

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabButtons.forEach((item) => item.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      projectRows.forEach((row) => {
        const visible = filter === "all" || row.dataset.category === filter;
        row.classList.toggle("hidden", !visible);
      });
    });
  });

  // 3. 인터랙티브 터미널 명령어 출력
  const cmdDisplay = document.getElementById("terminal-cmd");
  const outputDisplay = document.getElementById("terminal-output");
  const cmdButtons = Array.from(document.querySelectorAll(".cmd-chip"));

  const responses = {
    about: {
      cmd: "cat about.txt",
      text: "한신대 AI·SW계열 1학년 이준호 | 관심 분야: 웹 개발, 알고리즘, 웹 보안 | 배포: GitHub Pages"
    },
    goals: {
      cmd: "./check_goals.sh",
      text: "풀스택 웹 프로젝트 완성, 그래프·자료구조 알고리즘 숙련, 웹 취약점 분석 역량 확장"
    },
    setup: {
      cmd: "env --list-tools",
      text: "VS Code, GitHub Pages, Supabase, Burp Suite, Dreamhack, Python / C / JS"
    }
  };

  cmdButtons.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.cmd;
      if (responses[key]) {
        cmdDisplay.textContent = responses[key].cmd;
        outputDisplay.textContent = responses[key].text;
      }
    });
  });
});
