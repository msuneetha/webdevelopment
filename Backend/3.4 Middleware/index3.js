import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";
import parser from "body-parser";

const __dirname = dirname(fileURLToPath(import.meta.url));


const app = express();
const port = 3000;

app.use(parser.urlencoded({ extended:true }));

function logger(req, res, next) {
  console.log("Hello i am in custom middleware"+ req.url);
  console.log("Hello i am in custom middleware method"+ req.method);
  next();
}

app.use(logger);

app.get("/", (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});



app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
