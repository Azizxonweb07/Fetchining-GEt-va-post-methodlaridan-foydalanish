const text = document.querySelector("#text");
// kutish uchun fucntion asyncxiron uchun
async function getPosts() {
  const request = await fetch("https://jsonplaceholder.typicode.com/posts/");
  // Arrayga aylantrip olamiz
  const data = await request.json();

  // Oldingi malumotni tozlapa olamiz
  text.innerHTML += "";

  //Malumotni har bittasinni  sahifaga chiqarish
  data.forEach((item) => {
    text.innerHTML += `
      <h2>${item.title}</h2>
      <p>${item.body}</p>
    `;
  });
}

getPosts();
