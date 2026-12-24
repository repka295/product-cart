import { Modal } from './modal.js';
import { Form } from './form.js';

const form = document.querySelector('#subscribe-form');
const email = document.querySelector('#user-email');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const emailValue = email.value;

    console.log({
        email: emailValue
    });
});

// Создание объектов классов
const registerModal = new Modal('register-modal');
const registerForm = new Form('register-form');

// Открытие модального окна
const registerButton = document.querySelector('#register-button');

registerButton.addEventListener('click', function () {
    registerModal.open();
});

// Регистрация
let user;

registerForm.form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!registerForm.isValid()) {
        alert('Регистрация отклонена');
        return;
    }

    const formValues = registerForm.getValues();

    if (formValues.password !== formValues.repeatPassword) {
        alert('Регистрация отклонена');
        return;
    }

    user = {
        firstName: formValues.firstName,
        lastName: formValues.lastName,
        birthDate: formValues.birthDate,
        login: formValues.login,
        password: formValues.password,
        createdOn: new Date()
    };

    console.log(user);

    registerForm.reset();
    registerModal.close();
});