const app = document.getElementById("app");

async function loadPage(section) {
    let url = "";
    
    switch (section) {
        case "home":
            app.innerHTML = "<h1>Bem-vindo ao meu portfólio!</h1>";
            break;
        
        case "cursos":
            url = "api/cursos.php";
            app.innerHTML = "<h2>Carregando cursos...</h2>";
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    let html = "<h2>Cursos</h2><ul>";
                    data.forEach(c => html += `<li>${c.nome} — ${c.instituicao} (${c.ano})</li>`);
                    html += "</ul>";
                    app.innerHTML = html;
                });
            break;

        case "proficiencias":
            url = "api/proficiencias.php";
            app.innerHTML = "<h2>Carregando proeficiências...</h2>";
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    let html = "<h2>Proeficiências</h2><ul>";
                    data.forEach(p => html += `<li>${p.nome} — nível: ${p.nivel}</li>`);
                    html += "</ul>";
                    app.innerHTML = html;
                });
            break;

        case "projetos":
            url = "api/projetos.php";
            app.innerHTML = "<h2>Carregando projetos...</h2>";
            fetch(url)
                .then(res => res.json())
                .then(data => {
                    let html = "<h2>Projetos</h2><ul>";
                    data.forEach(pr => html += `<li><strong>${pr.titulo}</strong>: ${pr.descricao}</li>`);
                    html += "</ul>";
                    app.innerHTML = html;
                });
            break;
    }
}

document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        loadPage(btn.dataset.section);
    });
});

const btn = document.getElementById("theme-toggle");

// Carregar preferência salva
let theme = localStorage.getItem("theme") || "light";
document.documentElement.setAttribute("data-theme", theme);
btn.textContent = theme === "dark" ? "☀️" : "🌙";

// Alternar tema
btn.addEventListener("click", () => {
    let current = document.documentElement.getAttribute("data-theme");
    let next = current === "light" ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);

    btn.textContent = next === "dark" ? "☀️" : "🌙";
});

// Seleciona o header
const header = document.querySelector("header");

// Detecta scroll
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {       // se rolou mais de 50px
        header.classList.add("shrink");
    } else {
        header.classList.remove("shrink");
    }
});

// Carregar HOME ao abrir
loadPage("home");
