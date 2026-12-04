import { ajax } from './modules/ajax.js';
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

    getData(query = '') {
        // Формируем URL с query-параметром, если есть поиск
        const url = query ? `${opticsUrls.getOptics()}?title=${query}` : opticsUrls.getOptics();
        
        // Используем старый добрый XMLHttpRequest через обертку ajax
        ajax.get(url, (data, status) => {
            if (status === 200) {
                this.renderData(data);
            } else {
                console.error('Ошибка загрузки данных');
            }
        });
    }

    renderData(items) {
        const container = document.getElementById('cards-container');
        container.innerHTML = ''; // Очищаем перед новой отрисовкой

        if (items.length === 0) {
            container.innerHTML = '<p class="text-muted mt-4">Ничего не найдено</p>';
            return;
        }

        items.forEach((item) => {
            const productCard = new ProductCard(container);
            productCard.render(item, this.clickCard);
        });
    }

    render() {
        this.pageRoot.innerHTML = this.getHTML();
        
        // Добавляем обработчик для поиска
        const searchInput = document.getElementById('search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.getData(e.target.value);
            });
        }

        // Загружаем все данные при старте
        this.getData();
    }
}