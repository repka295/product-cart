const form = document.querySelector('#subscribe-form');
const email = document.querySelector('#user-email');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const emailValue = email.value;

    console.log({
        email: emailValue
    });
})
const registerButton = document.querySelector('#register-button');
const modal = document.querySelector('.modal');
const closeButton = document.querySelector('.close-button');

registerButton.addEventListener('click', function () {
    modal.classList.add('modal-showed');
});
closeButton.addEventListener('click', function () {
    modal.classList.remove('modal-showed');
});
const registerForm = document.querySelector('#register-form');
const firstName = document.querySelector('#first-name');
const lastName = document.querySelector('#last-name');
const birthDate = document.querySelector('#birth-date');
const login = document.querySelector('#login');
const password = document.querySelector('#password');
const repeatPassword = document.querySelector('#repeat-password');
let user;
registerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    if (!registerForm.checkValidity()) {
        alert('Регистрация отклонена');
        return;
    }

    const firstNameValue = firstName.value;
    const lastNameValue = lastName.value;
    const birthDateValue = birthDate.value;
    const loginValue = login.value;
    const passwordValue = password.value;
    const repeatPasswordValue = repeatPassword.value;


  if (passwordValue !== repeatPasswordValue) {
    alert('Регистрация отклонена');
    return;
}

user = {
    firstName: firstNameValue,
    lastName: lastNameValue,
    birthDate: birthDateValue,
    login: loginValue,
    password: passwordValue,
    createdOn: new Date()
};
console.log(user);
modal.classList.remove('modal-showed');
});