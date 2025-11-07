import { platform, release, arch, cpus, freemem, totalmem, uptime } from 'os';

console.log("Información del sistema operativo");
console.log("__________________________________")
console.log("Nombre del sistema operativo: ", platform())
console.log("Versiónn del sistema operativo: ", release())
console.log("Arquitectura del sistem: ", arch());
console.log("CPUs: ", cpus())
console.log("Memoria libre", freemem() / 1024 / 1024);
console.log("Memoria total, ", (totalmem() / 1024 / 1024).toFixed(2), "MB");
console.log("Uptime: ", (uptime() / 60 / 60 / 24).toFixed(2), " days")