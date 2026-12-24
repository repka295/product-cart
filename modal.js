export class Modal {
    constructor(modalId) {
        this.modal = document.getElementById(modalId);

        this.listenCloseButton();
    }

    open() {
        this.modal.classList.add('modal-showed');
    }

    close() {
        this.modal.classList.remove('modal-showed');
    }

    isOpen() {
        return this.modal.classList.contains('modal-showed');
    }

    listenCloseButton() {
        const closeButton = this.modal.querySelector('.close-button');

        closeButton.addEventListener('click', () => {
            this.close();
        });
    }
}