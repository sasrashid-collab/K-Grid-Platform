const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// وەرگرتنی چاتی پارێزراو
app.post('/api/chat', (req, res) => {
    const { encryptedPayload } = req.body;
    console.log("🔒 سێرڤەر پەیامێکی شیفرەکراوی وەرگرت:", encryptedPayload);

    res.json({
        success: true,
        reply: "سیستەمی K-Grid پەیامە شیفرەکراوەکەتی بە سەرکەوتوویی لە کلاود تۆمار کرد."
    });
});

app.listen(PORT, () => {
    console.log(`🚀 سێرڤەری K-Grid لەسەر پۆرتوڵی http://localhost:${PORT} کارا بوو`);
});