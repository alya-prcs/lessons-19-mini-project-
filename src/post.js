import { getPostById, getCommentsByPostId, createComment } from "./api.js"; // Імпортуємо функції для роботи з постами та коментарями

const postsContainer = document.getElementById("app"); // Знаходимо контейнер для посту та коментарів
const commentForm = document.getElementById("commentForm"); // Знаходимо форму для додавання коментаря
const authorInput = document.getElementById("authorInput"); // Поле для імені автора
const commentInput = document.getElementById("commentInput"); // Поле для тексту коментаря

// Обробка події надсилання форми коментаря
commentForm.addEventListener("submit", async (e) => {
  e.preventDefault(); // Зупиняємо стандартну поведінку форми (щоб сторінка не перезавантажувалась)
  // Перевіряємо, чи заповнені поля
  if (commentInput.value.trim() && authorInput.value.trim()) {
    // Додаємо коментар через API
    await createComment(postId, commentInput.value, authorInput.value );
    // Очищаємо поля після додавання
    commentInput.value = "";
    authorInput.value = "";
    startApp(); // Оновлюємо сторінку, щоб показати новий коментар
  }
});

// Функція для відображення посту та його коментарів
function renderPosts(post, comments) {
  postsContainer.innerHTML = `
    <div class="card mb-4">
      <div class="card-header">
        Post #${post.id}
      </div>
      <div class="card-body">
        <h2 class="card-title">${post.title}</h2>
        <p class="card-text">${post.body}</p>
      </div>
    </div>
    <div class="card">
      <div class="card-body">
        <h3 class="card-title">Коментарі:</h3>
        <ul class="list-group list-group-flush">
          ${comments.map(c => `<li class="list-group-item"><b>${c.author || "Анонім"}:</b> ${c.body}</li>`).join("")}
        </ul>
      </div>
    </div>
  `;
}

// Отримуємо id посту з адреси сторінки
const urlParams = new URLSearchParams(window.location.search);
const postId = urlParams.get("id");

// Головна функція для завантаження посту та коментарів
async function startApp() {
  const post = await getPostById(postId); // Отримуємо пост по id
  const comments = await getCommentsByPostId(postId); // Отримуємо коментарі до посту
  renderPosts(post, comments); // Відображаємо пост і коментарі
}

startApp(); // Запускаємо додаток
