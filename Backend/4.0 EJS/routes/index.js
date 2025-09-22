import express from "express";
import { dirname } from "path";
import { fileURLToPath } from "url";

const app = express();
const port = '3000';
const __dirname = dirname(fileURLToPath(import.meta.url));

var prevFolder= dirname(__dirname).split('/').pop();

app.set('views', prevFolder +'/views');

app.get('/', (req, res) => {
    const d = new Date();
    let day = d.getDay();

    let type = "a weekday";
    let adv = "Its time to work hard!!" 

    if(day ===0 || day === 6) {
     type = "a weekend";
     adv = "Its time to have fun!!"  
    }

    res.render('index.ejs', {
        dayType : type , 
        advice: adv,
    });
})

app.listen(port, ()=> {
    console.log("App server started successfully");
})