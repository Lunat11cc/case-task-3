// Массив путей к изображениям, которые используются в слайдере
const images = [
    "img/1.webp",
    "img/2.jpg",
    "img/3.jpeg",
    "img/4.jpg",
    "img/5.png"
];

// Индекс текущего изображения
let index = 0;

// Текущее изображение
const slide = document.getElementById("slide");
// Текстовый элемент, который показывает номер текущего слайда
const counter = document.getElementById("counter");

// Обработчик кнопки "Вперед"
document.getElementById("next").addEventListener("click", () => {
    index++;
    if (index >= images.length) index = 0; 
    updateSlider();
});

// Обработчик кнопки "Назад"
document.getElementById("prev").addEventListener("click", () => {
    index--;
    if (index < 0) index = images.length - 1; 
    updateSlider();
});

// Функция обновления слайдера
function updateSlider() {
    slide.src = images[index];
    counter.textContent = `Изображение ${index + 1} из ${images.length}`;
}