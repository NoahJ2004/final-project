
const express = require("express");
const chalk = require("chalk");
const debug = require("debug")("app");
const morgan = require("morgan");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(morgan("tiny"));
app.use(express.static(path.join(__dirname, "/public/")));

app.set("views", "./views");
app.set("view engine", "ejs");

app.get("/", (req, res) => {
    res.render("index");
});

app.get("/house/add", (req, res) => {
    res.redirect("/");
});

app.get("/house/:houseId/delete", (req, res) => {
    res.redirect("/");
});

app.get("/house/:houseId/bids", (req, res) => {
    res.render("bids", { houseId: req.params.houseId });
});

app.get("/house/:houseId/bid/add", (req, res) => {
    res.redirect(`/house/${req.params.houseId}/bids`);
});

app.get("/house/:houseId/bid/:bidId/delete", (req, res) => {
    res.redirect(`/house/${req.params.houseId}/bids`);
});

app.listen(PORT, () => {
    debug(`listening on port ${chalk.blue(PORT)}`);
});
