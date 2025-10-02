// Когда кнопка нажата
const button = document.getElementById("clickBtn");
const message = document.getElementById("message");

button.addEventListener("click", () => {
  message.textContent = "Ты нажал на кнопку! 🎉";
});
