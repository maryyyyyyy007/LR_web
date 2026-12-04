export class ProductCard {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return (
            `
                <div class="card h-100 shadow-sm m-3" style="width: 300px;">
                    <div style="height: 220px; background-color: #f8f9fa; display: flex; align-items: center; justify-content: center;">
                        <!-- Берем картинку из API (src) -->
                        <img src="${data.src}" alt="${data.title}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${data.title}</h5>
                        <!-- Используем text вместо short, обрезаем до 50 символов -->
                        <p class="card-text text-muted small mb-0" style="height: 40px; overflow: hidden;">${data.text.substring(0, 50)}...</p>
                        <div class="mt-auto">
                            <!-- Цены пока нет, можем написать что-то нейтральное или убрать -->
                            <p class="fw-bold fs-5 mb-2 mt-2">В наличии</p>
                            <button class="btn btn-primary w-100" id="click-card-${data.id}" data-id="${data.id}">
                                Подробнее
                            </button>
                        </div>
                    </div>
                </div>
            `
        );
    }

    addListeners(data, listener) {
        document
            .getElementById(`click-card-${data.id}`)
            .addEventListener("click", () => listener(data.id)); // Передаем ID при клике
    }

    render(data, listener) {
        const html = this.getHTML(data);
        this.parent.insertAdjacentHTML('beforeend', html);
        this.addListeners(data, listener);
    }
}