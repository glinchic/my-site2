document.addEventListener("DOMContentLoaded", () => {
  fetch("./data/photos.json")
    .then((response) => response.json())
    .then((data) => {
      const container = document.getElementById("photos-container");

      data.forEach((item) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
          <img src="${item.img}" class="card-img" alt="${item.title}">
          <h5 style="color: #5d4037; font-size: 18px; margin: 10px 0;">${item.title}</h5>
          <p style="font-size: 14px; margin-bottom: 15px;">${item.text}</p>
          
          <div style="margin-top: auto; display: flex; align-items: center; justify-content: center; gap: 10px;">
            <label style="font-size: 14px; font-weight: bold;">Ваша оценка:</label>
            <input type="number" min="0" max="10" value="0" style="width: 60px; padding: 5px; border: 1px solid #ccc; border-radius: 4px; text-align: center;">
          </div>
        `;
        container.appendChild(card);
      });
    })
    .catch((err) => console.error("Ошибка загрузки фото:", err));
});
