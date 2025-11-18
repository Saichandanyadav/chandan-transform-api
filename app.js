const express = require("express")
const app = express()

app.use(express.json())

app.post("/api/transform", (req, res) => {
    const text = req.body.sentence
    const parts = text.split(" ")
    const count = parts.length

    let lowerWords = []
    for (let i = 0; i < parts.length; i++) {
        lowerWords.push(parts[i].toLowerCase())
    }

    let unique = []
    for (let i = 0; i < lowerWords.length; i++) {
        if (!unique.includes(lowerWords[i])) {
            unique.push(lowerWords[i])
        }
    }

    let reversed = ""
    for (let i = parts.length - 1; i >= 0; i--) {
        reversed += parts[i]
        if (i !== 0) {
            reversed += " "
        }
    }

    res.json({
        word_count: count,
        unique_words: unique,
        reversed_sentence: reversed
    })
})

const port = 3000

app.listen(port, () => {
    console.log("Server is running on localhost:" + port)
})
