const statusText = document.getElementById("statusText");
const toggleBtn = document.getElementById("toggleBtn");
const container = document.querySelector(".container");

let isOn = false;

toggleBtn.addEventListener("click", () => {
  if (isOn) {
    statusText.textContent = "OFF";
    container.classList.remove("on");
    container.classList.add("off");
    isOn = false;
  } else {
    statusText.textContent = "ON";
    container.classList.remove("off");
    container.classList.add("on");
    isOn = true;
  }
});
