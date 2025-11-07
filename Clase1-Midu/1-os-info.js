const os1 = require('os');
const os2 = require('node:os'); // recomendada

console.log("Información del sistema operativo");
console.log("__________________________________")
console.log("Nombre del sistema operativo: ", os1.platform())
console.log("Versiónn del sistema operativo: ", os1.release())
console.log("Arquitectura del sistem: ", os1.arch());
console.log("CPUs: ", os1.cpus())
console.log("Memoria libre", os1.freemem() / 1024 / 1024);
console.log("Memoria total, ", os1.totalmem() / 1024 / 1024);
console.log("Uptime: ", os2.uptime() / 60 / 60 / 24)