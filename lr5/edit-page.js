import { ajax } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';

export class EditPage {
    constructor(pageRoot, id, navigateCallback) {
        this.pageRoot = pageRoot;
        this.id = id;
        this.navigate = navigateCallback;
    }

    getData() {
        if (this.id) {
            ajax.get(opticsUrls.getOpticById(this.id), (data, status) => {
                if (status === 200) {
                    this.renderForm(data);
                } else {
                    this.renderForm(null);
                }
            });
        } else {
            this.renderForm(null);
        }
    }

    renderForm(item) {
        const srcVal = item ? item.src : '';
        const titleVal = item ? item.title : '';
        const textVal = item ? item.text : '';

        this.pageRoot.innerHTML = `
            <div class="container mt-4 mb-5">
                <button class="btn btn-outline-secondary mb-4" onclick="navigate('main')">← Назад в каталог</button>
                
                <div class="card shadow-sm p-4 w-50 mx-auto">
                    <h2 class="mb-4 text-center">${item ? 'Редактирование карточки' : 'Новая карточка'}</h2>
                    
                    <form id="edit-form">
                        <div class="mb-3">
                            <label class="form-label fw-bold">URL картинки</label>
                            <input type="text" class="form-control" name="src" value="${srcVal}" placeholder="Вставьте ссылку или ./1.jpg">
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label fw-bold">Название</label>
                            <input type="text" class="form-control" name="title" value="${titleVal}" placeholder="Например: Очки солнцезащитные">
                        </div>
                        
                        <div class="mb-4">
                            <label class="form-label fw-bold">Описание</label>
                            <textarea class="form-control" name="text" rows="4" placeholder="Описание товара...">${textVal}</textarea>
                        </div>
                        
                        <!-- Кнопка Сохранить ОТСУТСТВУЕТ (по заданию 5-й лабы) -->
                        <div class="alert alert-info text-center mb-0">
                            Сохранение будет реализовано в ЛР №6
                        </div>
                    </form>
                </div>
            </div>
        `;
    }

    render() {
        this.pageRoot.innerHTML = '<div class="container mt-5"><p>Загрузка формы...</p></div>';
        this.getData();
    }
}