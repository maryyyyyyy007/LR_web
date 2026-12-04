export class ProductComponent {
    constructor(parent) {
        this.parent = parent;
    }

    getHTML(data) {
        return (
            `
                <div class="card mb-3 shadow-sm" style="max-width: 760px;">
                    <div class="row g-0">
                        <div class="col-md-5 d-flex align-items-center justify-content-center bg-light">
                            <img src="${data.src}" class="img-fluid p-3" alt="${data.title}" style="max-height: 300px;">
                        </div>
                        <div class="col-md-7">
                            <div class="card-body">
                                <h5 class="card-title">${data.title}</h5>
                                <p class="card-text text-muted">${data.short}</p>
                                <p class="fw-bold fs-4">${data.price} ₽</p>
                            </div>
                        </div>
                    </div>

                    <div class="card-body pt-0">
                        <div class="accordion" id="productAccordion-${data.id}">

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="headingDesc-${data.id}">
                                    <button class="accordion-button" type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#collapseDesc-${data.id}"
                                            aria-expanded="true"
                                            aria-controls="collapseDesc-${data.id}">
                                        Описание
                                    </button>
                                </h2>
                                <div id="collapseDesc-${data.id}" class="accordion-collapse collapse show"
                                     aria-labelledby="headingDesc-${data.id}"
                                     data-bs-parent="#productAccordion-${data.id}">
                                    <div class="accordion-body">
                                        ${data.description}
                                    </div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="headingSpecs-${data.id}">
                                    <button class="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#collapseSpecs-${data.id}"
                                            aria-expanded="false"
                                            aria-controls="collapseSpecs-${data.id}">
                                        Характеристики
                                    </button>
                                </h2>
                                <div id="collapseSpecs-${data.id}" class="accordion-collapse collapse"
                                     aria-labelledby="headingSpecs-${data.id}"
                                     data-bs-parent="#productAccordion-${data.id}">
                                    <div class="accordion-body">
                                        ${data.specs}
                                    </div>
                                </div>
                            </div>

                            <div class="accordion-item">
                                <h2 class="accordion-header" id="headingDelivery-${data.id}">
                                    <button class="accordion-button collapsed" type="button"
                                            data-bs-toggle="collapse"
                                            data-bs-target="#collapseDelivery-${data.id}"
                                            aria-expanded="false"
                                            aria-controls="collapseDelivery-${data.id}">
                                        Доставка и гарантия
                                    </button>
                                </h2>
                                <div id="collapseDelivery-${data.id}" class="accordion-collapse collapse"
                                     aria-labelledby="headingDelivery-${data.id}"
                                     data-bs-parent="#productAccordion-${data.id}">
                                    <div class="accordion-body">
                                        ${data.delivery}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            `
        );
    }

    render(data) {
        const html = this.getHTML(data);
        this.parent.insertAdjacentHTML('beforeend', html);
    }
}