import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
const html = await readFile("dist/index.html");
const server = createServer((req,res)=>{res.writeHead(200,{"content-type":"text/html; charset=utf-8"});res.end(html)});
server.listen(4173,()=>console.log("Preview: http://localhost:4173"));
