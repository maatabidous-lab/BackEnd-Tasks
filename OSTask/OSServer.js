const Os = require('node:os');
const http = require('node:http');
async function OS(req, res) {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }
    const { url, method } = req;
    if (url === '/getOS' && method === 'GET') {
        let DataOfComputer = {
            CompHostName: Os.hostname(),
            CompRealese: Os.release(),
            CompPlateform: Os.platform(),
            CompCpu: Os.cpus()[0].model,
            CompUpTime: Os.uptime(), 
            CompLoadAVG: Os.loadavg(),
            CompTotalRam: Number((Os.totalmem() / 1024 / 1024 / 1024).toFixed(1)),
            CompFreeRam: Number((Os.freemem() / 1024 / 1024 / 1024).toFixed(1)),
            CompUserName: Os.userInfo().username,
            CompArch: Os.arch(),
            CompType: Os.type(),
            CompCpuModel: Os.cpus()[0].model,
        }
        res.write(JSON.stringify(DataOfComputer));
        res.end()
    }
}
const server = http.createServer(OS);
server.listen(3003, () => {
    console.log("welcome localhost 3000");
})
