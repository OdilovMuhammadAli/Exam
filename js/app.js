import { cars } from "./data.js";

const elContainer = document.getElementById("container");

function getElUi() {
  elContainer.innerHTML = "";

  cars.forEach((car) => {
    const box = document.createElement("div");
    box.className = "car-box p-4 bg-transparent rounded-2";

    box.innerHTML = `
      <img src="">
      <h3 class="car-name text-xl font-bold mb-2"> 
        ${car.name} <span class="text-gray-500"></span>
      </h3>
      <img src="./images/mini-car.png" class="rounded-[7px] w-[300px]"/>
      <p class="text-gray-600 flex items-center">${car.description}</p>
      <p class="text-gray-500 flex items-center"><strong>Country:</strong> ${car.country}</p>
      <p class="text-gray-500 flex items-center"><strong>Turkim:</strong> ${car.category}</p>
      <p class="text-gray-500 flex items-center">
        <strong>Rang:</strong>
        <span class="w-5 h-5 rounded-[10px] ml-2 mr-1" style="background:${car.color}"></span>
        ${car.colorName}
      </p>
      <div class="mt-4 flex space-x-2">
        <button class="btn-edit px-3 py-1 bg-green-400 text-white rounded-[7px]">Edit</button>
        <button class="btn-delete px-3 py-1 bg-red-600 text-white rounded-[7px]">Delete</button>
        <button class="btn-details px-3 py-1 bg-blue-600 text-white rounded-[7px]">Info</button>
      </div>
    `;
    elContainer.appendChild(box);
  });
}

getElUi();
elContainer.addEventListener("click", function (e) {
  const card = e.target.closest(".car-box");
  if (!card) return;

  if (e.target.classList.contains("btn-edit")) {
    const name = card.querySelector(".car-name");
    const oldName = name.textContent;
    const newName = prompt("Yangi nomni kiriting:", oldName);
    if (newName && newName.trim() !== " ") {
      name.textContent = newName.trim();
    }
  }

  if (e.target.classList.contains("btn-delete")) {
    card.remove();
  }
});
const elBtn = document.getElementById("btn");

elBtn.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    document.body.classList.remove("dark");
    localStorage.setItem("mode", "light");
  } else {
    document.body.classList.add("dark");
    localStorage.setItem("mode", "dark");
  }
});
if (localStorage.getItem("mode") === "dark") {
  document.body.classList.add("dark");
} else {
  document.body.classList.remove("dark");
}
window.addEventListener("storage", (e) => {
  if (e.key === "mode" && e.newValue === "dark") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }
});
