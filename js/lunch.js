// Главный скрипт страницы «Собрать ланч»: связывает остальные файлы
import { loadDishes } from './dishes.js';
import { displayDishes } from './display.js';
import { initOrder } from './order.js';
import { initFilters } from './filters.js';
import { showNotice } from './notify.js';

async function start() {
    try {
        const dishes = await loadDishes(); // ждём блюда с сервера
        displayDishes(dishes); // выводим карточки
        initOrder(dishes);     // включаем выбор блюд и подсчёт стоимости
        initFilters();         // включаем фильтры
    } catch (error) {
        // Нет интернета или сервер не отвечает
        showNotice(`Не удалось загрузить меню. ${error.message}`);
    }
}

start();
