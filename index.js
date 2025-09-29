import http from "http";
import { readFile } from "fs/promises";
const server = http.createServer(async (req, res) => {
    if (req.url == "/home" && req.method == "GET") {
        const content = await readFile("pages/home.html", "utf-8")
        res.writeHead(200, { "content-type": "text/html" })
        res.end(content)
    } else if (req.url == "/contacts" && req.method == "GET") {
        const content = await readFile("pages/contacts.html", "utf-8")
        res.writeHead(200, { "content-type": "text/html" })
        res.end(content)
    } else if (req.url == "/help" && req.method == "GET") {
        const content = await readFile("pages/help.html", "utf-8")
        res.writeHead(200, { "content-type": "text/html" })
        res.end(content)
    }
    else {
        res.writeHead(404, { "content-type": "text/html" })
        res.write("<h1>error 404 page not found</h1>")
        res.write("<h2>try the following options</h2>")
        res.end("<p>http://localhost:8080/home</br>  http://localhost:8080/contacts</br>  http://localhost:8080/help</p>")
    }
})
server.listen(8080)
console.log("server started at http://localhost:8080");

