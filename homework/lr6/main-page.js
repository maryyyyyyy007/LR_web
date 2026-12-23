import { euclid, isEqualObj, sumOfSquares, flatten, merge } from './modules/opticsLogic.js';
import { api } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';
import { ProductCard } from './product-card.js';

export class MainPage {
    constructor(pageRoot, clickCardCallback) {
        this.pageRoot = pageRoot;
        this.clickCard = clickCardCallback;
    }

    getHTML() {
        return `<div id="cards-container" class="d-flex flex-wrap justify-content-start mt-4"></div>`;
    }

    async getData(query = '') {
        const url = query ? `${opticsUrls.getOptics()}?title=${query}` : opticsUrls.getOptics();
        try {
            const data = await api.get(url);
            this.renderData(data);
        } catch (error) {
            console.error('Ошибка загрузки данных');
        }
    }

    renderData(items) {
        const container = document.getElementById('cards-container');
        container.innerHTML = '';
        if (items.length === 0) {
            container.innerHTML = '<p class="text-muted mt-4 w-100 text-center">Ничего не найдено</p>';
            return;
        }
        items.forEach((item) => {
            const productCard = new ProductCard(container);
            productCard.render(item, this.clickCard);
        });
    }

    render() {
        this.pageRoot.innerHTML = this.getHTML();
        
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.getData(e.target.value);
            });
        }

        const testBtn = document.getElementById('test-logic-btn');
        if (testBtn) {
            const newTestBtn = testBtn.cloneNode(true);
            testBtn.parentNode.replaceChild(newTestBtn, testBtn);

            newTestBtn.addEventListener('click', async () => {
                console.log('--- ДОМАШНЕЕ ЗАДАНИЕ ---');
                
                // 1. Задание 2.1 (Фамилия Я): НОД
                console.log('1. НОД(12, 18, 24) =', euclid(12, 18, 24)); 

                // 2. Задание 1.7 (Имя М): Сравнение объектов
                try {
                    const realItems = await api.get(opticsUrls.getOptics());
                    if (realItems.length >= 2) {
                        console.log('2. Ray-Ban и Gucci идентичны?', isEqualObj(realItems[0], realItems[1])); 
                    }
                } catch (e) {}

                // 3. Задание 1.3 (Имя М): Сумма квадратов
                console.log('3. Сумма квадратов [1,2,3,4] =', sumOfSquares([1, 2, 3, 4]));

                // 4. Задание 3.3 (3 уровень): Flatten (сложный массив)
                const nestedArray = [1, 2, [3, 4], [5, [6, 7]]];
                console.log('4. Flatten [1, 2, [3, 4], [5, [6, 7]]] =', flatten(nestedArray));

                // 5. Задание 3.1 (3 уровень): Merge (объединение объектов)
                const baseOptic = { type: 'Очки', brand: 'Ray-Ban', price: 5000 };
                const extraOptic = { brand: 'Gucci', color: 'Black' };
                console.log('5. Merge объектов:', merge(baseOptic, extraOptic)); 
                
                alert('Проверка выполнена успешно! Откройте консоль (F12).');
            });
        }

        this.getData();
    }
}