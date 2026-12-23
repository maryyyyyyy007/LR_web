import { api } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';

export class EditPage {
    constructor(pageRoot, id, navigateCallback) {
        this.pageRoot = pageRoot;
        this.id = id;
        this.navigate = navigateCallback;
    }

    async getData() {
        if (this.id) {
            try {
                const data = await api.get(opticsUrls.getOpticById(this.id));
                this.renderForm(data);
            } catch (error) {
                this.renderForm(null);
            }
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
                            <input type="text" class="form-control" name="src" value="${srcVal}" placeholder="Вставьте ссылку или ./1.jpg" required>
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label fw-bold">Название</label>
                            <input type="text" class="form-control" name="title" value="${titleVal}" placeholder="Например: Очки солнцезащитные" required>
                        </div>
                        
                        <div class="mb-4">
                            <label class="form-label fw-bold">Описание</label>
                            <textarea class="form-control" name="text" rows="4" placeholder="Описание товара..." required>${textVal}</textarea>
                        </div>
                        
                        <!-- Кнопка Сохранить -->
                        <button type="submit" class="btn btn-success w-100" id="save-btn">
                            Сохранить
                        </button>
                    </form>
                </div>
            </div>
        `;

        this.addFormListener();
    }

    addFormListener() {
        const form = document.getElementById('edit-form');
        if (!form) return;

        form.addEventListener('submit', async (e) => {
            e.preventDefault(); // Отменяем перезагрузку страницы по умолчанию

            // Собираем данные из полей
            const formData = new FormData(form);
            const data = {
                src: formData.get('src'),
                title: formData.get('title'),
                text: formData.get('text')
            };

            const saveBtn = document.getElementById('save-btn');
            saveBtn.disabled = true; // Блокируем кнопку, чтобы не нажали дважды
            saveBtn.textContent = 'Сохранение...';

            try {
                if (this.id) {
                    // Если есть ID - обновляем (PATCH)
                    await api.patch(opticsUrls.updateOpticById(this.id), data);
                } else {
                    // Если нет ID - создаем новую (POST)
                    await api.post(opticsUrls.createOptic(), data);
                }

                // После успешного сохранения возвращаемся на главную
                this.navigate('main');
            } catch (error) {
                console.error('Ошибка при сохранении:', error);
                alert('Не удалось сохранить данные. Проверьте консоль.');
                saveBtn.disabled = false;
                saveBtn.textContent = 'Сохранить';
            }
        });
    }

    render() {
        this.pageRoot.innerHTML = '<div class="container mt-5"><p>Загрузка формы...</p></div>';
        this.getData();
    }
}