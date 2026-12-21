export function initHome(navigate) {
    const loginBtn = document.getElementById('loginBtn');
    const registerBtn = document.getElementById('registerBtn');
    const startBtn = document.getElementById('startBtn');

    loginBtn.addEventListener('click', () => {
        navigate('login');
    });

    registerBtn.addEventListener('click', () => {
        navigate('register');
    });

    startBtn.addEventListener('click', () => {
        navigate('register');
    });
}