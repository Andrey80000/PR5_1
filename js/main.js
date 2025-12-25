const modalAuth = document.querySelector('.modal-auth');
const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCloseAuth = document.querySelector('.close-auth');
const buttonLogin = document.querySelector('.button-login');
const userName = document.querySelector('.user-name');
const loginInput = document.querySelector('#login');

modalAuth.addEventListener('submit', function(event) {
    event.preventDefault();
});

buttonAuth.addEventListener('click', function() {
    modalAuth.classList.add('is-open');
    Auth();
});

buttonOut.addEventListener('click', function() {
    localStorage.removeItem('userLogin');
    loginInput.value = "";
    Auth();
})

const Auth = () => {
    const check = () => {
        const login = localStorage.getItem('userLogin');
        if (login) {
            userName.style.display = 'block';
            buttonAuth.style.display = 'none';
            buttonOut.style.display = 'block';
            userName.textContent = login;
        } else {
            userName.style.display = 'none';
            buttonAuth.style.display = 'block';
            buttonOut.style.display = 'none';
            userName.textContent = "";
        }
    }

    check();

    buttonCloseAuth.onclick = () => {
        modalAuth.classList.remove('is-open');
    }

    buttonLogin.onclick = () => {
        if (loginInput.value) {
            localStorage.setItem('userLogin', loginInput.value);
            loginInput.removeAttribute('style');
            modalAuth.classList.remove('is-open');
            check();
        } else {
            loginInput.style.borderColor = 'red';
        }
    }
}

Auth();