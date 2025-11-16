//+996
const phoneInput = document.querySelector('#phone_input');
const phoneButton = document.querySelector('#phone_button');
const phoneSpan = document.querySelector('#phone_result');

const reqExp = /^\+996[-\s]?\d{3}[-\s]?\d{2}[-\s]?\d{2}[-\s]?\d{2}$/;

phoneButton.addEventListener('click', () => {
    if (reqExp.test(phoneInput.value)) {
        phoneSpan.innerHTML = 'Этот номер существует';
        phoneSpan.style.color = 'green';
    } else {
        phoneSpan.innerHTML = 'Этот номер не существует';
        phoneSpan.style.color = 'red';
    }
});

//+7
const phoneInputRu = document.querySelector('#phone_input_ru');
const phoneButtonRu = document.querySelector('#phone_button_ru');
const phoneSpanRu = document.querySelector('#phone_result_ru');

const reqExpRu = /^\+7[-\s]?\d{3}[-\s]?\d{3}[-\s]?\d{2}[-\s]?\d{2}$/;

phoneButtonRu.addEventListener('click', () => {
    if (reqExpRu.test(phoneInputRu.value)) {
        phoneSpanRu.innerHTML = 'Этот номер существует';
        phoneSpanRu.style.color = 'green';
    } else {
        phoneSpanRu.innerHTML = 'Этот номер не существует';
        phoneSpanRu.style.color = 'red';
    }
});


//TAB SLIDER
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItems = document.querySelectorAll('.tab_content_item');
const tabsItemsParents =  document.querySelector('.tab_content_items');


const hightTabsContentCards = () =>{
    tabsContentCards.forEach((tabsContentCard)=>{
        tabsContentCard.style.display = 'none'
    })
    tabsItems.forEach((tabItem)=>{
        tabItem.classList.remove('tab_content_item_active')
    })
}

const showTabsContentCards = (indexElement = 0)=>{
    tabsContentCards[indexElement].style.display = 'block';
    tabsItems[indexElement].classList.add('tab_content_item_active')
}

hightTabsContentCards();
showTabsContentCards();


tabsItemsParents.onclick = (event) => {
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex)=>{
            if(event.target === tabItem){
                hightTabsContentCards()
                showTabsContentCards(tabItemIndex)
            }
        })
    }
}

let curretIndex = 0; // Первая вкладка
let intervalId; //Переменная для хранения интервала

//Ф-ция для автоматического переключения

const startAuthoSlider = ()=>{
    intervalId = setInterval(()=>{
        hightTabsContentCards();
        showTabsContentCards(curretIndex);
        curretIndex = (curretIndex +1) % tabsItems.length;
    }, 2000); // 2сек
}
//Запуск автослайдера
startAuthoSlider();

//Остановка слайдера при клике на вкладку

tabsItemsParents.onclick = (event) => {
    clearInterval(intervalId);
    if (event.target.classList.contains('tab_content_item')){
        tabsItems.forEach((tabItem, tabItemIndex) =>{
            if(event.target === tabItem){
                hightTabsContentCards();
                showTabsContentCards(tabItemIndex);
                curretIndex = tabItemIndex;
                startAuthoSlider();
            }
        })
    }
}

// Получаем input элементы
// курс валют
const rates = {
    usd: 84,   // 1 USD = 84 сом
    eur: 90    // 1 EUR = 90 сом
};

const somInput = document.getElementById('som');
const usdInput = document.getElementById('usd');
const eurInput = document.getElementById('eur');

function convertFromSom() {
    const som = parseFloat(somInput.value);
    if (isNaN(som)) {
        usdInput.value = '';
        eurInput.value = '';
        return;
    }
    usdInput.value = (som / rates.usd).toFixed(2);
    eurInput.value = (som / rates.eur).toFixed(2);
}

function convertFromUsd() {
    const usd = parseFloat(usdInput.value);
    if (isNaN(usd)) {
        somInput.value = '';
        eurInput.value = '';
        return;
    }
    const som = usd * rates.usd;
    somInput.value = som.toFixed(2);
    eurInput.value = (som / rates.eur).toFixed(2);
}

function convertFromEur() {
    const eur = parseFloat(eurInput.value);
    if (isNaN(eur)) {
        somInput.value = '';
        usdInput.value = '';
        return;
    }
    const som = eur * rates.eur;
    somInput.value = som.toFixed(2);
    usdInput.value = (som / rates.usd).toFixed(2);
}

// события на ввод
somInput.addEventListener('input', convertFromSom);
usdInput.addEventListener('input', convertFromUsd);
eurInput.addEventListener('input', convertFromEur);



//Card Swicher

const cards = document.querySelectorAll('.card_switcher .card');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

let currentIndex = 0;

function showCard(index) {
    cards.forEach((card, i) => {
        card.classList.remove('card_active');
    });
    cards[index].classList.add('card_active');
}

btnPrev.addEventListener('click', () => {
    currentIndex = currentIndex > 0 ? currentIndex - 1 : cards.length - 1;
    showCard(currentIndex);
});

btnNext.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cards.length;
    showCard(currentIndex);
});

// Показываем первую карточку при загрузке
showCard(currentIndex);
