// Загрузка блюд с сервера.
// Раньше (ЛР 4–6) здесь лежал массив блюд, теперь данные приходят из API
// в том же формате: id, keyword, name, price, category, count, image, kind.
import { API_URL } from './config.js';

// async — функция ждёт ответ сервера и возвращает массив блюд
export async function loadDishes() {
    const response = await fetch(`${API_URL}/dishes`); // GET-запрос

    // Сервер ответил ошибкой (например, 500) — сообщаем об этом
    if (!response.ok) {
        throw new Error(`Сервер ответил с ошибкой ${response.status}`);
    }

    const dishes = await response.json(); // превращаем JSON-текст в массив объектов

    // Один сервер называет главные блюда 'main', другой — 'main-course'.
    // Приводим к одному названию, которое используется на странице
    return dishes.map((dish) => ({
        ...dish,
        category: dish.category === 'main' ? 'main-course' : dish.category
    }));
}
