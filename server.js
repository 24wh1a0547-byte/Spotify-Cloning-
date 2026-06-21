const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.static("frontend"));

app.listen(PORT, () => {
    console.log(
        "App is running on http://127.0.0.1:" + PORT
    );
});