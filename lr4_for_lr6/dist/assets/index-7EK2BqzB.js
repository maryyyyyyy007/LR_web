(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function e(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function r(s){if(s.ep)return;s.ep=!0;const n=e(s);fetch(s.href,n)}})();class h{async get(t){try{const e=await fetch(t);if(!e.ok)throw new Error(`Ошибка HTTP: ${e.status}`);return await e.json()}catch(e){throw console.error("Ошибка GET:",e),e}}async post(t,e){try{const r=await fetch(t,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!r.ok)throw new Error(`Ошибка HTTP: ${r.status}`);return await r.json()}catch(r){throw console.error("Ошибка POST:",r),r}}async patch(t,e){try{const r=await fetch(t,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify(e)});if(!r.ok)throw new Error(`Ошибка HTTP: ${r.status}`);return await r.json()}catch(r){throw console.error("Ошибка PATCH:",r),r}}async delete(t){try{const e=await fetch(t,{method:"DELETE"});if(!e.ok)throw new Error(`Ошибка HTTP: ${e.status}`);return e.status===204?null:await e.json()}catch(e){throw console.error("Ошибка DELETE:",e),e}}}const o=new h;class p{constructor(){this.baseUrl="http://localhost:3000"}getOptics(){return`${this.baseUrl}/optics`}getOpticById(t){return`${this.baseUrl}/optics/${t}`}createOptic(){return`${this.baseUrl}/optics`}updateOpticById(t){return`${this.baseUrl}/optics/${t}`}removeOpticById(t){return`${this.baseUrl}/optics/${t}`}}const a=new p;class m{constructor(t){this.parent=t}getHTML(t){return`
                <div class="card h-100 shadow-sm m-3" style="width: 300px;">
                    <div style="height: 220px; background-color: #f8f9fa; display: flex; align-items: center; justify-content: center;">
                        <!-- Берем картинку из API (src) -->
                        <img src="${t.src}" alt="${t.title}" style="max-height: 100%; max-width: 100%; object-fit: contain;">
                    </div>
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">${t.title}</h5>
                        <!-- Используем text вместо short, обрезаем до 50 символов -->
                        <p class="card-text text-muted small mb-0" style="height: 40px; overflow: hidden;">${t.text.substring(0,50)}...</p>
                        <div class="mt-auto">
                            <!-- Цены пока нет, можем написать что-то нейтральное или убрать -->
                            <p class="fw-bold fs-5 mb-2 mt-2">В наличии</p>
                            <button class="btn btn-primary w-100" id="click-card-${t.id}" data-id="${t.id}">
                                Подробнее
                            </button>
                        </div>
                    </div>
                </div>
            `}addListeners(t,e){document.getElementById(`click-card-${t.id}`).addEventListener("click",()=>e(t.id))}render(t,e){const r=this.getHTML(t);this.parent.insertAdjacentHTML("beforeend",r),this.addListeners(t,e)}}class f{constructor(t,e){this.pageRoot=t,this.clickCard=e}getHTML(){return'<div id="cards-container" class="d-flex flex-wrap justify-content-start mt-4"></div>'}async getData(t=""){const e=t?`${a.getOptics()}?title=${t}`:a.getOptics();try{const r=await o.get(e);this.renderData(r)}catch{console.error("Ошибка загрузки данных")}}renderData(t){const e=document.getElementById("cards-container");if(e.innerHTML="",t.length===0){e.innerHTML='<p class="text-muted mt-4">Ничего не найдено</p>';return}t.forEach(r=>{new m(e).render(r,this.clickCard)})}render(){this.pageRoot.innerHTML=this.getHTML();const t=document.getElementById("search-input");t&&t.addEventListener("input",e=>{this.getData(e.target.value)}),this.getData()}}class g{constructor(t,e){this.pageRoot=t,this.id=e}async getData(){try{const t=await o.get(a.getOpticById(this.id));this.renderData(t)}catch{this.pageRoot.innerHTML='<div class="container mt-5"><h1>Товар не найден</h1></div>'}}renderData(t){this.pageRoot.innerHTML=`
            <div class="container mt-4 mb-5">
                <button class="btn btn-outline-secondary mb-4" onclick="navigate('main')">← Назад в каталог</button>
                
                <div class="row bg-white p-4 rounded shadow-sm">
                    <div class="col-md-6 d-flex align-items-center justify-content-center" style="background-color: #f8f9fa; min-height: 400px; border-radius: 10px;">
                        <img src="${t.src}" alt="${t.title}" class="img-fluid" style="max-height: 400px; object-fit: contain;">
                    </div>
                    
                    <div class="col-md-6 d-flex flex-column justify-content-center mt-4 mt-md-0">
                        <h1 class="display-5 fw-bold">${t.title}</h1>
                        <p class="fs-4 text-muted mt-3">${t.text}</p>
                        
                        <div class="mt-4 pt-4 border-top d-flex gap-3">
                            <button class="btn btn-primary btn-lg flex-grow-1" onclick="navigate('edit', ${t.id})">
                                Редактировать
                            </button>
                            <button class="btn btn-danger btn-lg flex-grow-1" id="delete-btn">
                                Удалить
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `,this.addDeleteListener()}addDeleteListener(){const t=document.getElementById("delete-btn");t&&t.addEventListener("click",async()=>{if(confirm("Вы уверены, что хотите удалить эту карточку?")){t.disabled=!0,t.textContent="Удаление...";try{await o.delete(a.removeOpticById(this.id)),window.navigate("main")}catch(r){console.error("Ошибка при удалении:",r),alert("Не удалось удалить карточку"),t.disabled=!1,t.textContent="Удалить"}}})}render(){this.pageRoot.innerHTML='<div class="container mt-5"><p>Загрузка...</p></div>',this.getData()}}class b{constructor(t,e,r){this.pageRoot=t,this.id=e,this.navigate=r}async getData(){if(this.id)try{const t=await o.get(a.getOpticById(this.id));this.renderForm(t)}catch{this.renderForm(null)}else this.renderForm(null)}renderForm(t){const e=t?t.src:"",r=t?t.title:"",s=t?t.text:"";this.pageRoot.innerHTML=`
            <div class="container mt-4 mb-5">
                <button class="btn btn-outline-secondary mb-4" onclick="navigate('main')">← Назад в каталог</button>
                
                <div class="card shadow-sm p-4 w-50 mx-auto">
                    <h2 class="mb-4 text-center">${t?"Редактирование карточки":"Новая карточка"}</h2>
                    
                    <form id="edit-form">
                        <div class="mb-3">
                            <label class="form-label fw-bold">URL картинки</label>
                            <input type="text" class="form-control" name="src" value="${e}" placeholder="Вставьте ссылку или ./1.jpg" required>
                        </div>
                        
                        <div class="mb-3">
                            <label class="form-label fw-bold">Название</label>
                            <input type="text" class="form-control" name="title" value="${r}" placeholder="Например: Очки солнцезащитные" required>
                        </div>
                        
                        <div class="mb-4">
                            <label class="form-label fw-bold">Описание</label>
                            <textarea class="form-control" name="text" rows="4" placeholder="Описание товара..." required>${s}</textarea>
                        </div>
                        
                        <!-- Кнопка Сохранить -->
                        <button type="submit" class="btn btn-success w-100" id="save-btn">
                            Сохранить
                        </button>
                    </form>
                </div>
            </div>
        `,this.addFormListener()}addFormListener(){const t=document.getElementById("edit-form");t&&t.addEventListener("submit",async e=>{e.preventDefault();const r=new FormData(t),s={src:r.get("src"),title:r.get("title"),text:r.get("text")},n=document.getElementById("save-btn");n.disabled=!0,n.textContent="Сохранение...";try{this.id?await o.patch(a.updateOpticById(this.id),s):await o.post(a.createOptic(),s),this.navigate("main")}catch(c){console.error("Ошибка при сохранении:",c),alert("Не удалось сохранить данные. Проверьте консоль."),n.disabled=!1,n.textContent="Сохранить"}})}render(){this.pageRoot.innerHTML='<div class="container mt-5"><p>Загрузка формы...</p></div>',this.getData()}}const d=document.getElementById("app");function u(i){new g(d,i).render()}function l(i,t=null){d.innerHTML="",i==="main"?new f(d,u).render():i==="product"&&t?u(t):i==="edit"&&new b(d,t,()=>l("main")).render()}window.navigate=l;l("main");document.getElementById("add-btn").addEventListener("click",()=>{l("edit")});
