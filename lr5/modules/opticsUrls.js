class OpticsUrls {
    constructor() {
        this.baseUrl = 'http://localhost:3000';
    }
    getOptics() { return `${this.baseUrl}/optics`; }
    getOpticById(id) { return `${this.baseUrl}/optics/${id}`; }
    createOptic() { return `${this.baseUrl}/optics`; }
}
export const opticsUrls = new OpticsUrls();
