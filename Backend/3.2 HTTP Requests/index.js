import express from 'express';
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log('Server started successfully');
})

app.get('/', (req, res) => {
    res.send("<h1>Hi from express get method</h1>");
})

app.get('/contact', (req, res) => {
    res.send("<h1>this is my contact</h1>");
})

app.get('/about', (req, res) => {
    res.send("<h1>This is about me</h1>");
})