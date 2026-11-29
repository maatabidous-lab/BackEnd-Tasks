'use strict'
const status = document.getElementById('status');
const hostname = document.getElementById('hostname');
const username = document.getElementById('username');
const platform = document.getElementById('platform');
const arch = document.getElementById('arch');
const release = document.getElementById('release');
const type = document.getElementById('type');
const cpus = document.getElementById('cpus');
const cpuModel = document.getElementById('cpuModel');
const uptime = document.getElementById('uptime');
const loadAvg = document.getElementById('loadAvg');
const memPercent = document.getElementById('memPercent');
const memBar = document.getElementById('memBar');
const memDetail = document.getElementById('memDetail');
const timestamp = document.getElementById('timestamp');
async function Comp_Data() {
    let GetData = await fetch('http://localhost:3003/getOS');
    let Reasponse = await GetData.json();
    let RAM_equation = ((Reasponse.CompTotalRam - Reasponse.CompFreeRam) / Reasponse.CompTotalRam) * 100;
    hostname.innerHTML = Reasponse.CompHostName;
    username.innerHTML = Reasponse.CompUserName;
    platform.innerHTML = Reasponse.CompPlateform;
    arch.innerHTML = Reasponse.CompArch;
    release.innerHTML = Reasponse.CompRealese;
    cpus.innerHTML = Reasponse.CompCpu;
    cpuModel.innerHTML = Reasponse.CompCpuModel;
    uptime.innerHTML = ` ${Math.round(Reasponse.CompUpTime / 3600)} hours `;
    loadAvg.innerHTML = Reasponse.CompLoadAVG;
    memPercent.innerHTML = `${Number(RAM_equation.toFixed(1))} %`;
    memDetail.innerHTML =   `Used ${(Reasponse.CompTotalRam - Reasponse.CompFreeRam).toFixed(1)} GB / 
    ${Reasponse.CompTotalRam} GB • Free ${Reasponse.CompFreeRam} GB`;
    timestamp.innerHTML = new Date().toLocaleTimeString('ar-EG');
    if (Number(RAM_equation.toFixed(1)) <= 50) {
        memBar.classList.add('fill')
        memBar.style.width = `${Number(RAM_equation.toFixed(1))}%`;
    } else if (Number(RAM_equation.toFixed(1)) > 50 && Number(RAM_equation.toFixed(1)) <= 75) {
        memBar.classList.add('fill' , 'warn')
        memBar.style.width = `${Number(RAM_equation.toFixed(1))}%`;
    } else {
        memBar.classList.add('fill' , 'danger')
        memBar.style = `${Number(RAM_equation.toFixed(1))}%`;
    }
}
Comp_Data()









