
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors({
    origin: "http://localhost:3000"
}));

app.use(express.json());

app.use(express.static(
    path.join(__dirname, "../../frontend")
));

app.get("/", (req, res) => {
    res.sendFile(
        path.join(__dirname, "../../frontend/index.html")
    );
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Dashboard financeiro funfando!",
        status: "online"
    });
});

module.exports = app;
