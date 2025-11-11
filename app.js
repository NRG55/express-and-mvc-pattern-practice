const express = require('express');
const path = require('node:path');
const app = express();
// const authorRouter = require('./routes/authorRouter');
// const bookRouter = require('./routes/bookRouter');
// const indexRouter = require('./routes/indexRouter');

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

const links = [
    { href: "/", text: "Home" },
    { href: "about", text: "About" }
];

const users = ["Rose", "Cake", "Biff"];

app.get("/", (req, res) => {
    res.render("index", { links: links, users: users });
});

app.get("/about", (req, res) => {
    res.render("about", { links: links });
});

// app.use("/author", authorRouter);
// app.use("/books", bookRouter);
// app.use("/", indexRouter);

const PORT = 3000;

app.listen(PORT, (error) => {    
    if (error) {
        throw error;
    };

    console.log(`My first Express app - listening on port ${PORT}`);
});

app.use((err, req, res, next) => {
    console.error(err);
    // We can now specify the `err.statusCode` that exists in our custom error class and if it does not exist it's probably an internal server error
    res.status(err.statusCode || 500).send(err.message);
});