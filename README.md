# Chandan Transform API 

This is a simple Node.js Express API that takes a sentence and returns:
- total word count
- unique words in lowercase
- reversed sentence

## How to Run the Project

1. Install Node.js.
2. Open the project folder in VS Code.
3. Open the terminal and run:
   npm install
4. Start the server:
   npm run dev
5. Server will run on:
   http://localhost:3000

## How to Test in Postman

1. Open Postman.
2. Select POST request.
3. Enter this URL:
   http://localhost:3000/api/transform
4. Go to Body → raw → JSON.
5. Enter this input:

{
  "sentence": "I love working with JavaScript and Node.js"
}

6. Click Send.
7. You will get a JSON output like this:

{
  "word_count": 7,
  "unique_words": [
    "i",
    "love",
    "working",
    "with",
    "javascript",
    "and",
    "node.js"
  ],
  "reversed_sentence": "Node.js and JavaScript with working love I"
}

## Project Files

- app.js
- package.json
- README.md

## Developer Details

**Name:** Sai Chandan  
**Email:** [saichandhanyadav2002@gmail.com](mailto:saichandhanyadav2002@gmail.com)  
**GitHub:** [github.com/Saichandanyadav](https://github.com/Saichandanyadav)  
**LinkedIn:** [linkedin.com/in/saichandanyadav](https://www.linkedin.com/in/saichandanyadav/)
