const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

app.get("/health", (req, res) => {
    res.status(200).json({
        service: "nova-dashboard",
        status: "healthy",
        version: "1.0.0"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`NOVA running on port ${PORT}`);
});