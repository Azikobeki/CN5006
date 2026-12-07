
const express = require("express");
const cors = require("cors");
const Books = require("./BooksSchema");
const connectDB = require("./MongoDBConnect");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.send("Online Library API is running!");
});

app.get("/about", async (req, res) => {
    try {
        const count = await Books.countDocuments();
        res.send(`Online Library API. Total books: ${count}`);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/allbooks", async (req, res) => {
    try {
        const books = await Books.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/getbook/:id", async (req, res) => {
    try {
        const book = await Books.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.json(book);

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

app.post("/addbooks", async (req, res) => {
    try {
        const newBook = new Books(req.body);
        await newBook.save();

        res.status(200).json({
            books: "Book added successfully"
        });

    } catch (error) {
        res.status(400).json({
            error: "Adding new book failed",
            details: error.message
        });
    }
});

app.post("/updatebook/:id", async (req, res) => {
    try {
        const update = {
            booktitle: req.body.booktitle,
            PubYear: req.body.PubYear,
            author: req.body.author,
            Topic: req.body.Topic,
            formate: req.body.formate
        };

        const updatedBook = await Books.findByIdAndUpdate(
            req.params.id,
            { $set: update },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book: updatedBook
        });

    } catch (error) {
        res.status(500).json({
            error: "Failed to update book",
            details: error.message
        });
    }
});

app.post("/deleteBook/:id", async (req, res) => {
    try {
        const deletedBook = await Books.findByIdAndDelete(req.params.id);

        if (!deletedBook) {
            return res.status(404).json({
                error: "Book not found"
            });
        }

        res.status(200).send("Book Deleted");

    } catch (error) {
        res.status(500).json({
            error: "Failed to delete book",
            details: error.message
        });
    }
});

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
