import { ProductCardComponent } from "./product-card.js";
import { ProductPage } from "./product-page.js";

export class MainPage {
    constructor(parent) {
        this.parent = parent;
    }

    get pageRoot() {
        return document.getElementById('main-page');
    }

    getData() {
        return [
            {
                id: 1,
                src: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&q=80",
                title: "Aviator Classic",
                short: "Металлическая оправа, поляризационные линзы.",
                price: 8500,
                description: "Легендарная модель авиаторов с тонкой металлической оправой. Подходит для повседневной носки и вождения.",
                specs: "Оправа: металл; Линзы: поляризационные, UV400; Цвет: золото/зелёный; Вес: 28 г.",
                delivery: "Доставка 1–3 дня по России. Гарантия 1 год. Бесплатная примерка при получении."
            },
            {
                id: 2,
                src: "https://images.unsplash.com/photo-1577803645773-f96470509666?w=400&q=80",
                title: "Wayfarer Black",
                short: "Классическая пластиковая оправа.",
                price: 6700,
                description: "Классические Wayfarer в чёрном пластике — универсальная модель для любого образа.",
                specs: "Оправа: ацетат; Линзы: солнцезащитные, UV400; Цвет: чёрный; Вес: 32 г.",
                delivery: "Доставка 1–3 дня по России. Гарантия 1 год. Возврат в течение 14 дней."
            },
            {
                id: 3,
                src: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&q=80",
                title: "Round Retro",
                short: "Круглые линзы, металл, стиль ретро.",
                price: 5400,
                description: "Круглая металлическая оправа в стиле ретро. Лёгкая и стильная модель.",
                specs: "Оправа: металл; Линзы: солнцезащитные, UV400; Цвет: серебро; Вес: 24 г.",
                delivery: "Доставка 1–3 дня по России. Гарантия 1 год."
            },
            {
                id: 4,
                src: "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=400&q=80",
                title: "Sport Shield",
                short: "Спортивные очки с антибликом.",
                price: 9900,
                description: "Спортивная модель с широкими линзами и антибликовым покрытием. Для бега и велосипеда.",
                specs: "Оправа: TR90; Линзы: зеркальные, антиблик, UV400; Цвет: чёрный/оранжевый; Вес: 26 г.",
                delivery: "Доставка 1–3 дня. Гарантия 1 год. Чехол и салфетка в комплекте."
            },
            {
                id: 5,
                src: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?w=400&q=80",
                title: "Cat Eye Gold",
                short: "Женская оправа «кошачий глаз».",
                price: 7200,
                description: "Элегантная оправа «кошачий глаз» с золотистой фурнитурой.",
                specs: "Оправа: ацетат + металл; Линзы: солнцезащитные, UV400; Цвет: чёрный/золото; Вес: 27 г.",
                delivery: "Доставка 1–3 дня. Гарантия 1 год. Подарочная упаковка."
            },
            {
                id: 6,
                // Проверенная ссылка с Unsplash на медицинские очки
                src: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?w=400&q=80",
                title: "Optical Clear",
                short: "Очки для зрения с прозрачными линзами.",
                price: 4300,
                description: "Оправа для коррекции зрения с прозрачными линзами. Линзы подбираются по рецепту.",
                specs: "Оправа: пластик; Линзы: прозрачные (под рецепт); Цвет: прозрачный; Вес: 22 г.",
                delivery: "Доставка 1–3 дня. Гарантия 1 год. Установка линз по рецепту — бесплатно."
            }
        ];
    }

    getHTML() {
        return (
            `
                <h2 class="mb-4">Каталог очков</h2>
                <div id="main-page" class="d-flex flex-wrap gap-3 justify-content-start"></div>
            `
        );
    }

    clickCard(e) {
        const cardId = e.target.dataset.id;
        const productPage = new ProductPage(this.parent, cardId);
        productPage.render();
    }

    render() {
        this.parent.innerHTML = '';
        const html = this.getHTML();
        this.parent.insertAdjacentHTML('beforeend', html);

        const data = this.getData();
        data.forEach((item) => {
            const productCard = new ProductCardComponent(this.pageRoot);
            productCard.render(item, this.clickCard.bind(this));
        });
    }
}