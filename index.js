const express = require('express');
const app = express();

app.get('/', (req, res) => {
 res.send('Hello from the backend!');
});

const port = 3000;
app.listen(port, () => {
 console.log(`Backend listening at htp://localhost:${port}`);
});
