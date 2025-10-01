const BASE_URL = "http://localhost:3000/"; // Адреса нашого сервера (API)

// Функція для отримання всіх коментарів до певного посту
export async function getCommentsByPostId(postId) {
  const response = await fetch(`${BASE_URL}comments?postId=${postId}`); // Робимо запит на сервер
  if (!response.ok) {
    throw new Error("Failed to fetch comments"); // Якщо щось не так, показуємо помилку
  }
  return await response.json(); // Повертаємо коментарі у вигляді масиву
}

// Функція для отримання постів з сервера (з пагінацією)
export async function getPosts(page = 1, limit = 6) {
  const res = await fetch(`${BASE_URL}posts?_page=${page}&_limit=${limit}`); // Запит на сервер з параметрами сторінки та кількості постів
  const total = res.headers.get('X-Total-Count'); // Отримуємо загальну кількість постів
  const posts = await res.json(); // Отримуємо самі пости
  return { posts, total: Number(total) }; // Повертаємо об'єкт з постами і їх кількістю
}

// Функція для отримання одного посту за його id
export async function getPostById(id) {
  const response = await fetch(`${BASE_URL}posts/${id}`); // Запит на сервер для отримання посту
  if (!response.ok) {
    throw new Error("Failed to fetch posts"); // Якщо щось не так, показуємо помилку
  }
  return await response.json(); // Повертаємо пост
}

// Функція для створення нового коментаря
export async function createComment(postId, text, author) {
  const newComment = {
    method: "POST", // Тип запиту: створення нового ресурсу
    headers: {
      "Content-Type": "application/json", // Ми відправляємо дані у форматі JSON
    },
    // body - тіло запиту, тут ми передаємо дані коментаря
    body: JSON.stringify({
      // id генерується автоматично сервером
      postId: postId, // id посту, до якого додаємо коментар
      author: author, // Ім'я автора коментаря
      email: "", // Можна залишити порожнім
      body: text, // Текст коментаря
    }),
  };
  try {
    const response = await fetch(`${BASE_URL}comments`, newComment); // Відправляємо запит на сервер
    const data = response.json(); // Отримуємо відповідь від сервера
    return data; // Повертаємо дані про новий коментар
  } catch (error) {
    console.error("Error fetching data:", error); // Якщо сталася помилка, показуємо її в консолі
  } finally {
    console.log("Operation final."); // Це повідомлення завжди показується після виконання запиту
  }
}
