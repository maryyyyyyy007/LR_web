import { api } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';

export class ProductPage {
    constructor(pageRoot, id) {
        this.pageRoot = pageRoot;
        this.id = id;
    }

    async getData() {
        try {
            const data = await api.get(opticsUrls.getOpticById(this.id));
            this.renderData(data);
        } catch (error) {
            this.pageRoot.innerHTML = '<div class="container mt-5"><h1>Товар не найден</h1></div>';
        }
    }

    renderData(item) {
        this.pageRoot.innerHTML = `
            <div class="container mt-4 mb-5">
                <button class="btn btn-outline-secondary mb-4" onclick="navigate('main')">← Назад в каталог</button>
                
                <div class="row bg-white p-4 rounded shadow-sm">
                    <div class="col-md-6 d-flex align-items-center justify-content-center" style="background-color: #f8f9fa; min-height: 400px; border-radius: 10px;">
                        <img src="${item.src}" alt="${item.title}" class="img-fluid" style="max-height: 400px; object-fit: contain;">
                    </div>
                    
                    <div class="col-md-6 d-flex flex-column justify-content-center mt-4 mt-md-0">
                        <h1 class="display-5 fw-bold">${item.title}</h1>
                        <p class="fs-4 text-muted mt-3">${item.text}</p>
                        
                        <div class="mt-4 pt-4 border-top d-flex gap-3">
                            <button class="btn btn-primary btn-lg flex-grow-1" onclick="navigate('edit', ${item.id})">
                                Редактировать
                            </button>
                            <button class="btn btn-danger btn-lg flex-grow-1" id="delete-btn">
                                Удалить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.addDeleteListener();
    }

    addDeleteListener() {
        const deleteBtn = document.getElementById('delete-btn');
        if (!deleteBtn) return;

        deleteBtn.addEventListener('click', async () => {
            const isConfirmed = confirm('Вы уверены, что хотите удалить эту карточку?');
            if (!isConfirmed) return;

            deleteBtn.disabled = true;
            deleteBtn.textContent = 'Удаление...';

            try {
                await api.delete(opticsUrls.removeOpticById(this.id));
                
                // Используем глобальную функцию navigate из main.js
                window.navigate('main'); 
            } catch (error) {
                console.error('Ошибка при удалении:', error);
                alert('Не удалось удалить карточку');
                deleteBtn.disabled = false;
                deleteBtn.textContent = 'Удалить';
            }
        });
    }

    render() {
        this.pageRoot.innerHTML = '<div class="container mt-5"><p>Загрузка...</p></div>';
        this.getData();
    }
}