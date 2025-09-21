const http = require("http");
const server = http.createServer((req, res) =>{
    res.setHeader("Content-Type", "application/json");

    if(req.method === "GET"){
        res.write(JSON.stringify({message: "you made a get request"}))
    }else if(req.method === "POST"){
        let body = "";
        req.on("data", chunk =>{
            body += chunk.toStringe();
        })
        req.on("end", () => {
            const data = JSON.parse(body);
            res.write(JSON.stringify({message: "Data received"}));
            console.log(data);
            res.end();
        })
    }else if(req.method === "PUT"){
        res.write(JSON.stringify({message: "you made a put request"}))
    }else if(req.method === "DELETE"){
        res.write(JSON.stringify({message: "you made a delete request"}))
    }

    res.end();


})

 

server.listen(6000, ()=> {
    console.log("Server listening to port: 6000")
})
