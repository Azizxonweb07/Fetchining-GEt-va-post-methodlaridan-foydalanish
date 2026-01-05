const postsContainer = document.getElementById("posts");
const form = document.getElementById("postForm");
const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");

let posts = [];

// 1️⃣ GET posts
async function loadPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    posts = await res.json();
    renderPosts();
  } catch (err) {
    console.error("Xatolik yuz berdi:", err);
  }
}

// 2️⃣ Render posts
function renderPosts() {
  postsContainer.innerHTML = "";

  posts.slice(0, 10).forEach((post) => {
    // faqat birinchi 10 ta post
    const div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML = `
      <h2>${post.title}</h2>
      <p>${post.body}</p>
    `;
    postsContainer.appendChild(div);
  });
}

// 3️⃣ POST yangi post
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  
  if (bodyInput.value.length < 10) {
    alert("Belgilar soni kam");
    return;
  }

  const newPostData = {
    title: titleInput.value,
    body: bodyInput.value,
  };

  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });

    const newPost = await res.json();

    posts.unshift(newPost); // list boshiga qo‘shamiz
    renderPosts();

    // inputlarni tozalash
    titleInput.value = "";
    bodyInput.value = "";
  } catch (err) {
    console.error("Post qo‘shishda xatolik:", err);
  }
});

// 4️⃣ Dastur ishga tushishi bilan posts load qilamiz
loadPosts();
