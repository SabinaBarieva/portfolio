const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Responsive UI",
  "API Routes",
  "Forms",
  "Git",
  "Vercel",
  "Material UI"
];

const projects = [
  {
    title: "Apple Store",
    type: "Командний навчальний проєкт",
    img: "img/project1.jpg",
    description:
      "Командна робота з каталогом та інтерфейсом інтернет-магазину.",
    tags: ["Team project", "JavaScript", "Responsive"],
    url: "https://www.applestore.pp.ua"
  },
  {
    title: "Vikna Novi",
    type: "Особистий проєкт",
    img: "img/project3.jpg",
    description:
      "Сайт віконної компанії з адаптивною версткою, мультимовністю та формами.",
    tags: ["Next.js", "Forms", "Captcha", "Vercel"],
    url: "https://www.viknanovi.shop/"
  },
  {
    title: "Vikno City",
    type: "Особистий проєкт",
    img: "img/project2.jpg",
    description:
      "Landing page для віконної тематики.",
    tags: ["Frontend", "Landing", "Responsive"],
    url: "https://window-omega-drab.vercel.app/"
  }
];

const skillsList = document.getElementById("skillsList");
const projectsList = document.getElementById("projectsList");
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");

skillsList.innerHTML = skills
  .map((skill) => `<span class="skill">${skill}</span>`)
  .join("");

projectsList.innerHTML = projects
  .map(
    (project) => `
      <article class="project-card reveal">
        <div class="project-cover">
  <img src="${project.img}" alt="${project.title}">
</div>

        <div class="project-body">
          <div class="project-type">${project.type}</div>

          <h3>${project.title}</h3>

          <p>${project.description}</p>


          <a
            class="small-link"
            href="${project.url}"
            target="_blank"
          >
            Відкрити сайт →
          </a>
        </div>
      </article>
    `
  )
  .join("");

document.getElementById("year").textContent = new Date().getFullYear();

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => {
  observer.observe(el);
});
