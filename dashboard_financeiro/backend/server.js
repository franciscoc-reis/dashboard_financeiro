
const app = require("./src/app");

const PORT = 3000;

app.listen(PORT, () => {

    console.log("--------------------------------");
    console.log("DASHBOARD FINANCEIRO");
    console.log("--------------------------------");

    console.log(`Servidor iniciado na porta ${PORT}`);

    console.log(`Aplicação: http://localhost:${PORT}`);

    console.log(`API: http://localhost:${PORT}/api/health`);

});
