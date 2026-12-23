import { MainPage } from './main-page.js';
import { ProductPage } from './product-page.js';
import { EditPage } from './edit-page.js';

const app = document.getElementById('app');

// Обработчик клика по карточке (переход на страницу товара)
function clickCard(id) {
    const productPage = new ProductPage(app, id);
    productPage.render();
}

// Переключение страниц
function navigate(page, id = null) {
    // ОЧИЩАЕМ КОНТЕЙНЕР ПЕРЕД ПЕРЕРИСОВКОЙ (чтобы страницы не наслаивались)
    app.innerHTML = ''; 

    if (page === 'main') {
        const mainPage = new MainPage(app, clickCard);
        mainPage.render();
    } else if (page === 'product' && id) {
        clickCard(id);
    } else if (page === 'edit') {
        const editPage = new EditPage(app, id, () => navigate('main'));
        editPage.render();
    }
}

// Делаем функцию навигации глобальной для доступа из HTML
window.navigate = navigate;

// Инициализация главной страницы
navigate('main');

// Обработчик кнопки "Добавить"
document.getElementById('add-btn').addEventListener('click', () => {
    navigate('edit'); // Без ID = добавление
});
import { euclid, isEqualObj, sumOfSquares, checkAllInStock } from './modules/opticsLogic.js';

