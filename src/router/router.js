import { initHome } from "../pages/home/home.js";
import { initLogin, initRegister } from "../pages/auth/auth.js";

const app = document.getElementById('app');

const routes = {
    home: {
        html: '/src/pages/home/home.html',
        css: '/src/pages/home/home.css',
        init: initHome
    },

    login: {
        html: '/src/pages/auth/login.html',
        css: '/src/pages/auth/auth.css',
        init: initLogin
    },

    register: {
        html: "/src/pages/auth/register.html",
        css: '/src/pages/auth/auth.css',
        init: initRegister
    }
};

export async function navigate(page) {
    const route = routes[page];

    if (!route) {
        console.error(`No se pudo cargar la página: ${page}`);
        return;
    }

    const response = await fetch(route.html);

    if (!response.ok) {
        console.error(`Error al cargar la página: ${page}`);
        return;
    }

    const html = await response.text();
    
    app.innerHTML = html;

    document.getElementById("page-styles").href = route.css;

    route.init(navigate);
}