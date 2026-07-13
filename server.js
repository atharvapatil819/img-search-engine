import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static("public"));


app.get("/api/search", async (req, res) => {
    try {
        const keyword = req.query.query?.trim();
        const page = req.query.page || 1;

        if (!keyword) {
            return res.status(400).json({
                message: "Search keyword is required."
            });
        }

        const url = `https://api.unsplash.com/search/photos?page=${page}&query=${encodeURIComponent(keyword)}&client_id=${process.env.API_KEY}`;

        const response = await fetch(url);
        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        console.error("Server Error:", error);

        res.status(500).json({
            message: "Internal Server Error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});