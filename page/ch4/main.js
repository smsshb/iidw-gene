const sections = Array.from(document.querySelectorAll("main section"));
const navLinks = Array.from(document.querySelectorAll("nav a[data-target]"));

function setActive(id) {
  navLinks.forEach((a) =>
    a.classList.toggle("active", a.dataset.target === id)
  );
}

// 초기
setActive("s1");

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((e) => e.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (visible?.target?.id) setActive(visible.target.id);
  },
  {
    root: null,
    rootMargin: "-45% 0px -45% 0px",
    threshold: [0, 0.25, 0.5, 0.75, 1],
  }
);

sections.forEach((sec) => observer.observe(sec));

// 네비 클릭 시 해당 섹션으로 스크롤
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById(link.dataset.target);
    if (!target) return;

    target.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  });
});

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
  backToTop.addEventListener("click", (e) => {
    e.preventDefault();

    // 표준: 문서 최상단으로 부드럽게 이동
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  });
}
