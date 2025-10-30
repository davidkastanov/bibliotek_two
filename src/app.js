// import { Chart } from 'chart.js';

// import {
//   Chart,
//   LineController,
//   LineElement,
//   PointElement,
//   LinearScale,
//   Title,
//   CategoryScale,
//   Legend,
//   Tooltip
// } from 'chart.js';

// // Реєструємо компоненти
// Chart.register(
//   LineController,
//   LineElement,
//   PointElement,
//   LinearScale,
//   Title,
//   CategoryScale,
//   Legend,
//   Tooltip
// );

// const data = {
// labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
// datasets: [{
// label: 'Temperature',
// data: [12, 14, 16, 18, 20, 22, 24],
// fill: false,
// borderColor: 'rgb(75, 192, 192)',
// tension: 0.1
// }]
// };

// const config = {
// type: 'line',
// data: data,
// options: {}
// };

// const myChart = new Chart(
// document.getElementById('myChart'),
// config
// );

import * as basicLightbox from 'basiclightbox';
import 'basiclightbox/dist/basicLightbox.min.css';

const instance = basicLightbox.create(`
    <form class="modal__form">
            <h2 class="modal__title">Залиште свої дані, ми вам передзвонимо</h2>
            <label for="name" class="modal__signature">Ім'я</label>
            <div  class="modal__wraper">
                <input type="text" id="name" class="modal__input" required>
            <svg class="modal__icon" >
                <use href="./img/symbol-defs.svg#icon-modal-person"></use>
            </svg>
        </div >
            <label for="phone" class="modal__signature">Телефон</label>
           <div  class="modal__wraper">
             <input type="tel" id="phone" class="modal__input" required pattern="^\+?3?8?(0\d{9})$" placeholder="+380XXXXXXXXX">
            <svg class="modal__icon">
                <use href="./img/symbol-defs.svg#icon-modal-phone"></use>
            </svg>
        </div >
            <label for="mail" class="modal__signature">Пошта</label>
            <div  class="modal__wraper">
            <input type="email" name="" id="mail" class="modal__input" required>
            <svg class="modal__icon">
                <use href="./img/symbol-defs.svg#icon-modal-envelope"></use>
            </svg>
        </div>           
        <label for="com" class="modal__signature">Коментар</label>
            <textarea name="" id="com" class="modal__com" placeholder="Введіть текст"></textarea>
            <label class="modal__chek">
                <input type="checkbox" class="chek__input" required> 
                <span class="chek__span">Погоджуюся з розсилкою та приймаю</span> 
                <a href="#" class="check__link"> Умови договору</a>
            </label>
            <button type="submit" class="modal__btn">Відправити</button>
           </form> 
`)


const btn = document.querySelector(".btn").addEventListener("click", () => {
instance.show();
})
