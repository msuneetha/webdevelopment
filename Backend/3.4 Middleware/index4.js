import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import parser from "body-parser";
var bandName = "";

const __dirname = dirname(fileURLToPath(import.meta.url));

const app = express();
const port = 3000;

app.use(parser.urlencoded({ extended : true}));

//custom middle ware
function logger(req, res, next) {
console.log("printing the input data from the browser");
bandName = req.body['street'] + req.body['pet'];
console.log(`band name is ${bandName}`)
  next();
}

app.use(logger);

app.get('/', (req, res) => {
  //console.log(__dirname);
  res.sendFile(__dirname + "/public/index.html")
})

app.post('/submit', (req, res) => {
res.send( `<h2> ${bandName} </h2>`);
})

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
