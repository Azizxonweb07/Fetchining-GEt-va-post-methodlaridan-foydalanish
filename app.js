const form = document.querySelector("#form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const text = document.querySelector("#text");

function auth() {
  let isLoggedIn = false;

  return {
    login(name, email, password) {
      isLoggedIn = !!(name && email && password);
      return isLoggedIn;
    },
  };
}

const user = auth();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const isLogin = user.login(
    nameInput.value,
    emailInput.value,
    passwordInput.value
  );

  if (!isLogin) {
    text.textContent = "❌ Ma’lumotlar to‘liq emas";
    return;
  }

  // 👉 ADMIN (SERVER)GA YUBORISH
  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    body: JSON.stringify({
      name: nameInput.value,
      email: emailInput.value,
      password: passwordInput.value, // serverga boradi
      role: "user",
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((res) => res.json())
    .then((data) => {
      // 👉 FAQAT MUVAFFAQIYATDAN KEYIN CHIQARILADI
      text.innerHTML = `
        <p>✅ Ma’lumotlar adminnga yuborildi</p>
        <p>👤 Ism: ${nameInput.value}</p>
        <p>📧 Email: ${emailInput.value}</p>
        <p>📧 Password: ${passwordInput.value}</p>
        <p>🆔 User ID: ${data.id}</p>
      `;
    })
    .catch(() => {
      text.textContent = "❌ Serverda xatolik";
    });
});



// function auth() {
//   let userData = null; // closure ichida saqlanadi

//   return {
//     login(name, email) {
//       userData = { name, email }; // password saqlamaymiz
//       return "User kirdi";
//     },
//     getUser() {
//       return userData; // faqat shu funksiya orqali ko‘rish mumkin
//     },
//   };
// }

// const user = auth();

// user.login("Azizbek", "a@mail.com");
// console.log(user.getUser()); 
// // { name: "Azizbek", email: "a@mail.com" }

