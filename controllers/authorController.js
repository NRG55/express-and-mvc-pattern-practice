const db = require("../db");

async function getAuthorById(req, res) {
    const { authorId } = req.params;

    try {
        const author = await db.getAuthorById(Number(authorId));

        if (!author) {
            // res.status(404).send("Author not found");
            // return;

            throw new CustomNotFoundError("Author not found");
        };

        res.send(`Author name: ${author.name}`);
    } catch (error) {
        console.error("Error retrieving author:", error);
        res.status(500).send("Internal Server Error");
    };    
};

module.exports = { getAuthorById };