// Глобальная переменная имени пользователя
let userName = localStorage.getItem('userName');

// 1. Приветствие и запрос имени при входе
if (!userName) {
    let name = prompt('Представьтесь, пожалуйста:');
    if (name && name.trim()) {
        userName = name.trim();
    } else {
        userName = 'Гость';
    }
    localStorage.setItem('userName', userName);
    alert(`Здравствуйте, ${userName}!`);
}

// Отображаем имя в правом верхнем углу
const userNameSpan = document.getElementById('userName');
if (userNameSpan) userNameSpan.textContent = userName;

// 2. Тёмная тема с сохранением в localStorage (КНОПКА)
let theme = localStorage.getItem('theme');
if (theme === 'dark') {
    document.body.classList.add('dark');
}

const themeBtn = document.getElementById('themeToggleBtn');
if (themeBtn) {
    themeBtn.onclick = () => {
        document.body.classList.toggle('dark');
        const isDark = document.body.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    };
}

// 3. Тест из 10 вопросов
const questions = [
    { q: "Королевский лосось?", o: ["Кета", "Чавыча", "Горбуша", "Нерка"], c: 1 },
    { q: "У какого лосося горб?", o: ["Кижуч", "Чавыча", "Горбуша", "Микижа"], c: 2 },
    { q: "Где река Ича?", o: ["Сахалин", "Камчатка", "Курилы", "Приморье"], c: 1 },
    { q: "Принцип Ichariverlodge?", o: ["Поймал-съел", "Поймал-отпустил", "Спорт", "Промысел"], c: 1 },
    { q: "Микижа — родственник?", o: ["Форель", "Щука", "Окунь", "Сом"], c: 0 },
    { q: "Сколько видов лососей?", o: ["5", "7", "9", "12"], c: 2 },
    { q: "Лучший месяц для рыбалки?", o: ["Май", "Июнь", "Сентябрь", "Декабрь"], c: 2 },
    { q: "Лучший подарок на Камчатку?", o: ["Купальник", "Куртка", "Сланцы", "Панама"], c: 1 },
    { q: "Самый крупный лосось?", o: ["Горбуша", "Кета", "Кижуч", "Чавыча"], c: 3 },
    { q: "Что лучше взять с собой?", o: ["Крем", "Дождевик", "Книгу", "Зонт"], c: 1 }
];

function renderTest() {
    const testContainer = document.getElementById('test');
    if (!testContainer) return;
    let html = '';
    questions.forEach((q, i) => {
        html += `<div class="question"><p><strong>${i+1}. ${q.q}</strong></p>`;
        q.o.forEach((opt, oi) => {
            html += `<label><input type="radio" name="q${i}" value="${oi}"> ${opt}</label>`;
        });
        html += `</div>`;
    });
    testContainer.innerHTML = html;
}

// Модальное окно (своя реализация)
function showModal(content) {
    const modal = document.getElementById('modal');
    const modalBody = document.querySelector('.modal-body');
    if (!modal || !modalBody) return;
    modalBody.innerHTML = content;
    modal.style.display = 'block';
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.onclick = () => modal.style.display = 'none';
    }
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = 'none';
    };
}

function checkTest() {
    let score = 0;
    let detailsHtml = `<h3>Результат теста:</h3>`;
    questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        const isCorrect = selected && parseInt(selected.value) === q.c;
        if (isCorrect) score++;
        const userAnswer = selected ? q.o[parseInt(selected.value)] : 'Не выбран';
        const correctAnswer = q.o[q.c];
        detailsHtml += `
            <div style="margin-bottom: 15px; padding-bottom: 10px; border-bottom: 1px solid #ccc;">
                <strong>${i+1}. ${q.q}</strong><br>
                ${isCorrect ? '✅ Верно' : '❌ Неверно'} (Правильно: ${correctAnswer})<br>
                Ваш ответ: ${userAnswer}
            </div>
        `;
    });
    const percent = Math.round((score / questions.length) * 100);
    const fullHtml = `
        <div style="text-align: center; margin-bottom: 20px;">
            <span style="font-size: 24px; font-weight: bold;">${score} из ${questions.length}</span>
            <span style="font-size: 18px; color: #B87C4F;"> (${percent}%)</span>
        </div>
        ${detailsHtml}
    `;
    const testResult = {
        score: score,
        total: questions.length,
        date: new Date().toLocaleString(),
        details: fullHtml
    };
    localStorage.setItem('testResult', JSON.stringify(testResult));
    showModal(fullHtml);
}

function showSavedResults() {
    const saved = localStorage.getItem('testResult');
    if (!saved) {
        alert('Вы ещё не проходили тест. Перейдите на главную страницу и ответьте на вопросы.');
        return;
    }
    const result = JSON.parse(saved);
    showModal(result.details);
}

// Обработчики
const submitBtn = document.getElementById('submitTest');
if (submitBtn) submitBtn.onclick = checkTest;

const userInfoDiv = document.getElementById('userInfo');
if (userInfoDiv) userInfoDiv.onclick = showSavedResults;

// Форма обратной связи
const userForm = document.getElementById('userForm');
if (userForm) {
    userForm.onsubmit = (e) => {
        e.preventDefault();
        let newName = document.getElementById('nameInput').value.trim();
        if (newName) {
            userName = newName;
            localStorage.setItem('userName', userName);
            if (userNameSpan) userNameSpan.textContent = userName;
            alert(`Спасибо, ${userName}! Заявка принята.`);
        } else {
            alert('Пожалуйста, представьтесь!');
        }
        e.target.reset();
    };
}

// Слайдшоу
let slideIndex = 0;
const slider = document.querySelector('.slider');
const slides = slider ? document.querySelectorAll('.slider img') : [];
const total = slides.length;

function updateSlider() {
    if (!slider) return;
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === slideIndex);
    });
}

function makeDots() {
    const dotsContainer = document.querySelector('.dots');
    if (!dotsContainer) return;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < total; i++) {
        let dot = document.createElement('span');
        dot.className = 'dot';
        dot.onclick = (function(idx) {
            return function() {
                slideIndex = idx;
                updateSlider();
            };
        })(i);
        dotsContainer.appendChild(dot);
    }
}

if (total > 0) {
    makeDots();
    updateSlider();
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    if (prevBtn) prevBtn.onclick = () => { slideIndex = (slideIndex - 1 + total) % total; updateSlider(); };
    if (nextBtn) nextBtn.onclick = () => { slideIndex = (slideIndex + 1) % total; updateSlider(); };
    setInterval(() => { slideIndex = (slideIndex + 1) % total; updateSlider(); }, 4000);
}

// Товары
const products = [
    { name: "Спиннинг Shimano", price: "12 500 ₽", img: "https://avatars.mds.yandex.net/get-mpic/5177817/img_id1218431893211417474.png/orig", desc: "Карбон" },
    { name: "Катушка Daiwa", price: "8 900 ₽", img: "https://avatars.mds.yandex.net/i?id=98e8fcc121d8e731aa8bb7caafbecf750487a197-10932829-images-thumbs&n=13", desc: "5 подшипников" },
    { name: "Набор блесен", price: "3 200 ₽", img: "https://avatars.mds.yandex.net/i?id=46ae947a2af02f62bd30c8fa511227c8_l-12319715-images-thumbs&n=13", desc: "10 шт" },
    { name: "Костюм непромокаемый", price: "15 000 ₽", img: "https://avatars.mds.yandex.net/i?id=7d3b1f506b54c7945d7a15aced2575d0_l-5208867-images-thumbs&n=13", desc: "Размер S-XXL" }
];
const productsContainer = document.getElementById('products');
if (productsContainer) {
    productsContainer.innerHTML = products.map(p => `
        <div class="product-card">
            <img src="${p.img}" alt="${p.name}">
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <div class="price">${p.price}</div>
            <button class="btn" onclick="alert('Товар добавлен в корзину (демо-режим)')">Купить</button>
        </div>
    `).join('');
}

// FAQ
document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    const span = q.querySelector('span');
    if (a && span) {
        a.style.display = 'none';
        span.textContent = '+';
        q.onclick = () => {
            const isOpen = a.style.display !== 'none';
            a.style.display = isOpen ? 'none' : 'block';
            span.textContent = isOpen ? '+' : '−';
        };
    }
});

// Кнопки презентации и галереи
const openPdfBtn = document.getElementById('openPdf');
if (openPdfBtn) openPdfBtn.onclick = (e) => { e.preventDefault(); alert('PDF презентация тура Ichariverlodge (демо)'); };
const openGalleryBtn = document.getElementById('openGallery');
if (openGalleryBtn) openGalleryBtn.onclick = (e) => { e.preventDefault(); alert('Галерея рыбалки на Камчатке (демо)'); };

// Кнопка "Наверх"
const toTopBtn = document.getElementById('toTop');
if (toTopBtn) {
    toTopBtn.onclick = (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.onscroll = () => {
        toTopBtn.classList.toggle('visible', window.scrollY > 500);
    };
}

// Плавный скролл по якорям
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId && targetId !== '#') {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// Запуск отрисовки теста
renderTest();