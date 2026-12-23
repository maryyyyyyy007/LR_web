import { api } from './modules/ajax.js';
import { opticsUrls } from './modules/opticsUrls.js';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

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
        // Проверяем, есть ли 3D модель для этого товара
        const has3D = item.model ? true : false;
        
        // Если 3D есть, выводим контейнер для него, иначе — обычную картинку
        const mediaContent = has3D 
            ? `<div id="3d-model-container" style="width: 100%; height: 400px; background-color: #f8f9fa; border-radius: 10px;"></div>`
            : `<img src="${item.src}" alt="${item.title}" class="img-fluid" style="max-height: 400px; object-fit: contain;">`;

        this.pageRoot.innerHTML = `
            <div class="container mt-4 mb-5">
                <button class="btn btn-outline-secondary mb-4" onclick="navigate('main')">← Назад в каталог</button>
                <div class="row bg-white p-4 rounded shadow-sm">
                    
                    <!-- Колонка с картинкой или 3D -->
                    <div class="col-md-6 d-flex align-items-center justify-content-center" style="background-color: #f8f9fa; min-height: 400px; border-radius: 10px;">
                        ${mediaContent}
                    </div>
                    
                    <!-- Текстовая часть -->
                    <div class="col-md-6 d-flex flex-column justify-content-center mt-4 mt-md-0">
                        <h1 class="display-5 fw-bold">${item.title}</h1>
                        <p class="fs-4 text-muted mt-3">${item.text}</p>
                        <div class="mt-4 pt-4 border-top">
                            <button class="btn btn-primary btn-lg w-100 mb-2" onclick="navigate('edit', ${item.id})">
                                Редактировать
                            </button>
                            <button class="btn btn-danger btn-lg w-100" id="delete-btn">
                                Удалить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Запускаем 3D только если модель есть
        if (has3D) {
            this.init3DModel(item.model);
        }
        
        this.addDeleteListener();
    }

    init3DModel(modelPath) {
        const container = document.getElementById('3d-model-container');
        if (!container) return;

        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0xf8f9fa);

        const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
        camera.position.set(0, 1, 4);

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setSize(container.clientWidth, container.clientHeight);
        container.appendChild(renderer.domElement);

        // Свет
        const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
        scene.add(ambientLight);
        const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
        directionalLight.position.set(5, 5, 5);
        scene.add(directionalLight);

        // Загрузка конкретной модели
        const loader = new GLTFLoader();
        loader.load(
            modelPath, 
            (gltf) => {
                const model = gltf.scene;
                const box = new THREE.Box3().setFromObject(model);
                const center = box.getCenter(new THREE.Vector3());
                model.position.sub(center); 
                scene.add(model);

                const controls = new OrbitControls(camera, renderer.domElement);
                controls.enableDamping = true;
                controls.autoRotate = true;
                controls.autoRotateSpeed = 2.0;

                function animate() {
                    requestAnimationFrame(animate);
                    controls.update();
                    renderer.render(scene, camera);
                }
                animate();
            },
            undefined,
            (error) => {
                console.error('Ошибка загрузки 3D модели:', error);
                container.innerHTML = '<p class="text-danger mt-5">Ошибка загрузки 3D модели</p>';
            }
        );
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