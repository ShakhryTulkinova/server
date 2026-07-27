const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.')); // index.html faylini shu yerdan o'qiydi

// AI video so'rovini qabul qiluvchi yo'nalish
app.post('/generate-video', async (req, res) => {
    const { prompt, apiKey } = req.body;

    if (!prompt || !apiKey) {
        return res.status(400).json({ error: "Prompt yoki API kalit topilmadi!" });
    }

    try {
        const response = await fetch("https://api.replicate.com/v1/predictions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json",
                "Prefer": "wait"
            },
            body: JSON.stringify({
                version: "3f0457e4619daac51203ede747eaecd9e1258673752119ed3983226a090e5f22",
                input: { prompt: prompt }
            })
        });

        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server ishga tushdi: http://localhost:${PORT}`);
});