import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import parser from "body-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

//this is middleware that parses the Incoming request 
app.use(parser.urlencoded({ extended: true }));




app.get("/", (req, res) => {
  //console.log(__dirname + "/public/index.html");
  res.sendFile(__dirname + "/public/index.html");
});

app.post('/submit', (req, res) => {
//the body parameter comes up after using the body-parser package
  console.log(req.body);
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
