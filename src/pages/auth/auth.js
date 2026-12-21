export function initLogin(navigate) {

    document.getElementById("goRegister")
        .addEventListener("click", () => {
            navigate('register');
        });

    document.getElementById("goHome")
        .addEventListener("click", () => {
            navigate('home');
    });

    document.getElementById("loginForm")
        .addEventListener("submit", (event) => {
            event.preventDefault();
            // Handle login logic here
            alert("Aquí conectaremos la autenticación.");
        });
}

export function initRegister(navigate) {

    document.getElementById("goLogin")
        .addEventListener("click", () => {
            navigate('login');
    });

    document.getElementById("goHome")
        .addEventListener("click", () => {
            navigate('home');
    });

    document.getElementById("registerForm")
        .addEventListener("submit", (event) => {
            event.preventDefault();
            // Handle registration logic here
            alert("Aquí conectaremos la autenticación.");
        });}