
// 1. Selecionar o elemento que apresenta a data
const currentDate = document.getElementById("current-date");

// 2. Obter a data atual
const today = new Date();

// 3. Formatar a data para português brasileiro
const formattedDate = today.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric"
});

// 4. Exibir a data no dashboard
currentDate.textContent = formattedDate;


// ==================================
// NAVEGAÇÃO DO MENU
// ==================================

const navigationLinks = document.querySelectorAll(".nav-link");

const pageTitle = document.getElementById("page-title");

navigationLinks.forEach(link => {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        // Remover a seleção anterior
        navigationLinks.forEach(item => {
            item.classList.remove("active");
        });

        // Selecionar o item clicado
        this.classList.add("active");

        // Atualizar o título
        const selectedPage = this.dataset.page;

        pageTitle.textContent = selectedPage;

        // Informar que o módulo ainda será desenvolvido
        if (selectedPage !== "Dashboard") {
            alert(
                "O módulo " + selectedPage +
                " será desenvolvido nas próximas etapas!"
            );
        }

    });

});

const viewAllButton = document.getElementById("view-all");

viewAllButton.addEventListener("click", function() {

    alert("O histórico completo será implementado no módulo de transações.");

});


console.log("Meu Controle Financeiro iniciado com sucesso!");
