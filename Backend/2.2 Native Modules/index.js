const fs = require("fs");
// fs.writeFile("message.txt", "this is my first write file", (err) => {
//     if (err) 
//         console.log("error in creating file");
//     console.log("file saved successfully");
// })

fs.readFile("message.txt", 'utf8',(err, data) => {
    if (err) 
        console.log("error in reading the file");
    console.log("successfully read the data\n", data);
})