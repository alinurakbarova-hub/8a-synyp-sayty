const students = [
  ["Алихан Берікұлы", "Староста"],
  ["Айлин Нұрғали", "Оқу ісі"],
  ["Данияр Сәтжан", "Спорт"],
  ["Мәдина Қасымова", "Шығармашылық"],
  ["Ерасыл Төлеу", "Информатика"],
  ["Аружан Бекзат", "Әдебиет"],
  ["Нұрислам Әділ", "Математика"],
  ["Сабина Қуат", "Ағылшын тілі"],
  ["Темірлан Жомарт", "Тарих"],
  ["Камила Рахмет", "Биология"],
  ["Ислам Бекназар", "Физика"],
  ["Аяулым Серік", "Музыка"],
  ["Бекзат Нұрлан", "География"],
  ["Жанель Әли", "Химия"],
  ["Рамазан Орал", "Дене шынықтыру"],
  ["Меруерт Қайрат", "Қазақ тілі"],
  ["Санжар Еркін", "Сурет"],
  ["Амина Тұрсын", "Волонтер"],
  ["Елнұр Бақыт", "Технология"],
  ["Диана Әсет", "Журналистика"],
  ["Нұрсұлтан Марат", "Шахматы"],
  ["Гүлназ Ербол", "Дебат"],
  ["Арман Қанат", "Робототехника"],
  ["Ләйлә Жандос", "Экология"]
];

const colors = ["#3ee0b0", "#7c5cff", "#ff7a59", "#ffd166", "#5ad1ff", "#ff8ad4"];

const times = ["8:00–8:45", "8:55–9:40", "9:50–10:35", "10:55–11:40", "11:50–12:35", "12:45–13:30"];

const schedule = {
  "Дүйсенбі": [
    ["Қазақ тілі", "Сейітова А.Н.", "214"],
    ["Математика", "Омаров Б.К.", "305"],
    ["Тарих", "Ильясова Г.Т.", "118"],
    ["Ағылшын тілі", "Brown J.", "210"],
    ["Биология", "Қалиева М.С.", "401"],
    ["Дене шынықтыру", "Ермеков Т.А.", "Спортзал"]
  ],
  "Сейсенбі": [
    ["Әдебиет", "Сейітова А.Н.", "214"],
    ["Физика", "Нұрпейісов Д.Р.", "308"],
    ["Информатика", "Жүнісов А.Б.", "102"],
    ["География", "Сабырова Л.Қ.", "216"],
    ["Математика", "Омаров Б.К.", "305"],
    ["Музыка", "Әлімқұлова Н.Е.", "012"]
  ],
  "Сәрсенбі": [
    ["Химия", "Төлегенова А.Ж.", "404"],
    ["Қазақ тілі", "Сейітова А.Н.", "214"],
    ["Ағылшын тілі", "Brown J.", "210"],
    ["Тарих", "Ильясова Г.Т.", "118"],
    ["Дене шынықтыру", "Ермеков Т.А.", "Спортзал"],
    ["Сынып сағаты", "Сейітова А.Н.", "214"]
  ],
  "Бейсенбі": [
    ["Математика", "Омаров Б.К.", "305"],
    ["Физика", "Нұрпейісов Д.Р.", "308"],
    ["Биология", "Қалиева М.С.", "401"],
    ["Информатика", "Жүнісов А.Б.", "102"],
    ["Әдебиет", "Сейітова А.Н.", "214"],
    ["Бейнелеу өнері", "Қонысбай Е.М.", "015"]
  ],
  "Жұма": [
    ["География", "Сабырова Л.Қ.", "216"],
    ["Химия", "Төлегенова А.Ж.", "404"],
    ["Ағылшын тілі", "Brown J.", "210"],
    ["Математика", "Омаров Б.К.", "305"],
    ["Қазақ тілі", "Сейітова А.Н.", "214"],
    ["Технология", "Бекенов С.И.", "011"]
  ]
};

const news = [
  {
    date: "28 қараша 2026",
    title: "«Абай оқулары» байқауында 1-орын",
    text: "8-А сыныбының оқушылары мектепішілік «Абай оқулары» байқауында жүлделі бірінші орынға ие болды. Айлин Нұрғали мен Темірлан Жомарт үздік оқылымдары үшін мақтау қағаздарымен марапатталды."
  },
  {
    date: "20 қараша 2026",
    title: "Ата-аналар жиналысы",
    text: "25 қарашада сағат 18:00-де 214-кабинетте II тоқсан қорытындысы бойынша ата-аналар жиналысы өтеді. Күн тәртібі: үлгерім, тәртіп және Жаңа жылдық кешті дайындау."
  },
  {
    date: "12 қараша 2026",
    title: "Экологиялық акция",
    text: "Сынып оқушылары мектеп ауласын тазалау және ағаш отырғызу акциясына қатысты. 30-дан астам көшет егілді. Келесі сенбіде саябақта еріктілер күні жалғасады."
  },
  {
    date: "3 қараша 2026",
    title: "Робототехника турнирі",
    text: "Арман Қанат пен Ерасыл Төлеу қалалық робототехника турнирінің жартылай финалына өтті. Қолдау көрсеткілері келген ата-аналар 8 желтоқсандағы финалға шақырылады."
  }
];

const studentGrid = document.getElementById("studentGrid");
const studentCount = document.getElementById("studentCount");
const studentEmpty = document.getElementById("studentEmpty");
const studentSearch = document.getElementById("studentSearch");
const dayTabs = document.getElementById("dayTabs");
const scheduleBody = document.getElementById("scheduleBody");
const newsGrid = document.getElementById("newsGrid");
const newsModal = document.getElementById("newsModal");
const nav = document.getElementById("nav");
const navToggle = document.getElementById("navToggle");

function initials(name) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2);
}

function renderStudents(query = "") {
  const q = query.trim().toLowerCase();
  const list = students.filter(([name, role]) =>
    name.toLowerCase().includes(q) || role.toLowerCase().includes(q)
  );

  studentGrid.innerHTML = list.map(([name, role], i) => `
    <article class="student-card">
      <div class="avatar" style="background:${colors[i % colors.length]}">${initials(name)}</div>
      <h3>${name}</h3>
      <p class="muted">${role}</p>
    </article>
  `).join("");

  studentCount.textContent = `${list.length} оқушы`;
  studentEmpty.classList.toggle("hidden", list.length > 0);
}

function renderSchedule(day) {
  [...dayTabs.children].forEach((btn) => btn.classList.toggle("active", btn.dataset.day === day));
  scheduleBody.innerHTML = schedule[day].map((item, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${item[0]}</td>
      <td>${item[1]}</td>
      <td>${item[2]}</td>
      <td>${times[i]}</td>
    </tr>
  `).join("");
}

Object.keys(schedule).forEach((day, i) => {
  const btn = document.createElement("button");
  btn.className = "day-btn" + (i === 0 ? " active" : "");
  btn.type = "button";
  btn.dataset.day = day;
  btn.textContent = day;
  btn.addEventListener("click", () => renderSchedule(day));
  dayTabs.appendChild(btn);
});

news.forEach((item) => {
  const card = document.createElement("article");
  card.className = "news-card";
  card.innerHTML = `<time>${item.date}</time><h3>${item.title}</h3><p class="muted">${item.text.slice(0, 90)}...</p>`;
  card.addEventListener("click", () => {
    document.getElementById("modalDate").textContent = item.date;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalText").textContent = item.text;
    newsModal.classList.remove("hidden");
  });
  newsGrid.appendChild(card);
});

studentSearch.addEventListener("input", (e) => renderStudents(e.target.value));
renderStudents();
renderSchedule("Дүйсенбі");

document.getElementById("modalClose").addEventListener("click", () => newsModal.classList.add("hidden"));
newsModal.addEventListener("click", (e) => {
  if (e.target === newsModal) newsModal.classList.add("hidden");
});

navToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const sections = [...document.querySelectorAll("main section")];
const navLinks = [...nav.querySelectorAll("a")];

window.addEventListener("scroll", () => {
  const current = sections.findLast((section) => window.scrollY >= section.offsetTop - 120) || sections[0];
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current.id}`);
  });
});

const form = document.getElementById("contactForm");
const formError = document.getElementById("formError");
const formOk = document.getElementById("formOk");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  formError.classList.add("hidden");
  formOk.classList.add("hidden");

  const data = Object.fromEntries(new FormData(form));
  if (!data.name || data.name.trim().length < 2) {
    formError.textContent = "Аты-жөніңізді толық жазыңыз.";
    formError.classList.remove("hidden");
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    formError.textContent = "Пошта мекенжайы дұрыс емес.";
    formError.classList.remove("hidden");
    return;
  }
  if (!data.topic) {
    formError.textContent = "Тақырыпты таңдаңыз.";
    formError.classList.remove("hidden");
    return;
  }
  if (!data.message || data.message.trim().length < 10) {
    formError.textContent = "Хабарлама кемінде 10 таңбадан тұруы керек.";
    formError.classList.remove("hidden");
    return;
  }

  form.reset();
  formOk.classList.remove("hidden");
});
