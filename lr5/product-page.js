import { ajax } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';

export class ProductPage {
    constructor(pageRoot, id) {
        this.pageRoot = pageRoot;
        this.id = id;
    }

    getData() {
        ajax.get(opticsUrls.getOpticById(this.id), (data, status) => {
            if (status === 200) {
                this.renderData(data);
            } else {
                this.pageRoot.innerHTML = '<div class="container mt-5"><h1>Товар не найден</h1></div>';
            }
        });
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
                        
                        <div class="mt-4 pt-4 border-top">
                            <p class="fs-3 fw-bold text-success mb-4">В наличии</p>
                            <button class="btn btn-primary btn-lg w-100" onclick="navigate('edit', ${item.id})">
                                Редактировать карточку
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    render() {
        this.pageRoot.innerHTML = '<div class="container mt-5"><p>Загрузка...</p></div>';
        this.getData();
    }
}