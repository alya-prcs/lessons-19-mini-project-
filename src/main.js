import { getPosts } from "./api.js"; // Імпортуємо функцію для отримання постів з сервера

const postsContainer = document.getElementById("app"); // Знаходимо контейнер для постів
let currentPage = 1; // Зберігаємо поточну сторінку
const POSTS_PER_PAGE = 6; // Скільки постів показувати на одній сторінці
let totalPosts = 0; // Загальна кількість постів

// Функція для відображення постів на сторінці
function renderPosts(posts) {
  postsContainer.innerHTML = posts
    .map(
      (post) => `
    <div class="col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h2 class="card-title h5">${post.title}</h2>
          <p class="card-text">${
            post.body ? post.body.slice(0, 100) : ""
          }...</p>
          <a href="post.html?id=${
            post.id
          }" class="btn btn-primary">Read more</a>
        </div>
      </div>
    </div>
  `
    )
    .join(""); // Об'єднуємо всі HTML-картки в один рядок
}

// Головна функція, яка запускає додаток
async function startApp() {
  // Отримуємо пости та їхню загальну кількість
  const { posts, total } = await getPosts(currentPage, POSTS_PER_PAGE);
  totalPosts = total; // Зберігаємо загальну кількість постів
  renderPosts(posts); // Відображаємо пости
  renderPagination(totalPosts); // Відображаємо пагінацію (перемикач сторінок)
}

startApp(); // Запускаємо додаток

// Функція для зміни сторінки
async function changePage(page) {
  currentPage = page; // Змінюємо поточну сторінку
  const { posts, total } = await getPosts(currentPage, POSTS_PER_PAGE);
  totalPosts = total;
  renderPosts(posts); // Оновлюємо пости
  renderPagination(totalPosts); // Оновлюємо пагінацію
}

// Функція для створення пагінації (кнопок переходу між сторінками)
function renderPagination(totalResults) {
  const paginationContainer = document.getElementById("pagination"); // Знаходимо контейнер для пагінації
  paginationContainer.innerHTML = ""; // Очищаємо контейнер
  const limit = POSTS_PER_PAGE;
  const totalPages = Math.ceil(totalResults / limit); // Розраховуємо загальну кількість сторінок

  // Створюємо кнопку "Попередня"
  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Попередня";
  prevBtn.className = "btn btn-outline-primary mx-1";
  prevBtn.disabled = currentPage === 1; // Вимикаємо, якщо це перша сторінка
  prevBtn.onclick = () => changePage(currentPage - 1);
  paginationContainer.appendChild(prevBtn);

  // Завжди показуємо кнопку першої сторінки
  addPageButton(1);

  // Якщо поточна сторінка далеко від початку, показуємо "..."
  if (currentPage > 3) {
    addDots();
  }

  // Показуємо кнопки сторінок навколо поточної
  const startPage = Math.max(2, currentPage - 1);
  const endPage = Math.min(totalPages - 1, currentPage + 1);

  for (let i = startPage; i <= endPage; i++) {
    addPageButton(i);
  }

  // Якщо поточна сторінка далеко від кінця, показуємо "..."
  if (currentPage < totalPages - 2) {
    addDots();
  }

  // Завжди показуємо кнопку останньої сторінки (якщо сторінок більше однієї)
  if (totalPages > 1) {
    addPageButton(totalPages);
  }

  // Створюємо кнопку "Наступна"
  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Наступна";
  nextBtn.className = "btn btn-outline-primary mx-1";
  nextBtn.disabled = currentPage === totalPages; // Вимикаємо, якщо це остання сторінка
  nextBtn.onclick = () => changePage(currentPage + 1);
  paginationContainer.appendChild(nextBtn);

  // Допоміжна функція для створення кнопки сторінки
  function addPageButton(page) {
    const btn = document.createElement("button");
    btn.textContent = page;
    btn.className =
      "btn mx-1 " +
      (page === currentPage ? "btn-primary" : "btn-outline-primary");
    btn.disabled = page === currentPage; // Вимикаємо кнопку поточної сторінки
    btn.onclick = () => changePage(page);
    paginationContainer.appendChild(btn);
  }

  // Допоміжна функція для створення "..."
  function addDots() {
    const span = document.createElement("span");
    span.textContent = "...";
    span.className = "mx-1";
    paginationContainer.appendChild(span);
  }
}
