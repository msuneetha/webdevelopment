import inquirer from "inquirer";
import fs from 'fs';
import qr from "qr-image";

var result;

inquirer.prompt([{name:'url', message:'what is the url you need QR code for?'},])
.then(answers =>{
    var image = qr.image(answers.url, {type: 'png'});
    image.pipe(fs.createWriteStream('google_svg.png'));
    qr.imageSync(answers.url, {type:'png'});
    console.log('fetched answer successfully', answers.url)
});
console.log('fetched answer successfully outside prompt', result);


// var imageSync = qr.imageSync(result,{type: 'svg'});