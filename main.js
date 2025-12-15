document.addEventListener("DOMContentLoaded", function () {
  const burgerMenu = document.querySelector(".burger-menu");
  const navigation = document.querySelector(".navigation");
  const overlay = document.querySelector(".overlay");
  const close = document.querySelector(".close");
  const logo = document.querySelector(".logo"); // Добавляем ссылку на логотип

  // При клике на бургер-меню, открываем навигацию и черный фон, показываем крестик
  burgerMenu.addEventListener("click", function () {
    navigation.classList.add("active");
    overlay.classList.add("active");
    close.classList.add("active");
    burgerMenu.style.display = "none"; // Скрываем бургер-меню
    logo.style.display = "none"; // Скрываем логотип
    document.body.classList.add("active"); // Останавливаем скроллинг
  });

  // При клике на крестик, закрываем навигацию и черный фон, скрываем крестик, показываем бургер-меню, показываем логотип
  close.addEventListener("click", function () {
    navigation.classList.remove("active");
    overlay.classList.remove("active");
    close.classList.remove("active");
    burgerMenu.style.display = "block"; // Показываем бургер-меню
    logo.style.display = "flex"; // Показываем логотип
    document.body.classList.remove("active"); // Возобновляем скроллинг
  });
});
//
const video = document.querySelector(".video");
const startButton = document.querySelector(".start");
const stopButton = document.querySelector(".stop");

startButton.addEventListener("click", () => {
  video.play();
  startButton.style.display = "none"; // Скрываем кнопку Start
  stopButton.style.display = "block"; // Отображаем кнопку Stop
});

stopButton.addEventListener("click", () => {
  video.pause();
  video.currentTime = 0;
  stopButton.style.display = "none"; // Скрываем кнопку Stop
  startButton.style.display = "block"; // Отображаем кнопку Start
});
//
document.addEventListener("DOMContentLoaded", function () {
  const showButton = document.querySelector(".more_portfolio");
  const hideButton = document.querySelector(".stop_portfolio");
  const imgPosDivs = document.querySelectorAll(".img_pos:nth-last-child(-n+2)");

  // Начинаем сразу с скрытия двух последних div
  imgPosDivs.forEach((div) => {
    div.style.display = "none";
  });

  // Обработчик события нажатия на кнопку Show more
  showButton.addEventListener("click", function () {
    imgPosDivs.forEach((div) => {
      if (div.style.display === "none") {
        div.style.display = "block";
      }
    });

    // Показываем кнопку "Hide more" и скрываем кнопку "Show more"
    showButton.style.display = "none";
    hideButton.style.display = "block";
  });

  // Обработчик события нажатия на кнопку Hide more
  hideButton.addEventListener("click", function () {
    imgPosDivs.forEach((div) => {
      if (div.style.display === "block") {
        div.style.display = "none";
      }
    });

    // Показываем кнопку "Show more" и скрываем кнопку "Hide more"
    showButton.style.display = "block";
    hideButton.style.display = "none";
  });
});
