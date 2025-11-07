const path = require('node:path');
const fs = require('node:fs/promises')
const pc = require('picocolors')

const folder = process.argv[2] ?? '.';

async function ls (folder) {
    let files;
    try {
        files = await fs.readdir(folder)
    } catch (error) {
        console.error(pc.red("No se pudo leer el directorio "), folder)
        process.exit(1);
    }
    
    const filePromises = (await files).map(async file => {
        const filePath = path.join(folder, file)
        let stats 
        try {
            stats = await fs.stat(filePath) // información del archivo
        } catch (error) {
            console.error("No se pude leer el archivo ", filePath)
            process.exit(1)
        }
        
        const isDirectory = stats.isDirectory()
        const fileType = isDirectory ? 'd' : 'f'
        const fileSize = stats.size.toString()
        const fileModified = stats.mtime.toLocaleDateString()

        return `${fileType} ${file.padEnd(20)} ${fileSize.padStart(10)} ${fileModified}`
    })
    
    const filesInfo = await Promise.all(filePromises)
    filesInfo.forEach(fileInfo => {
        console.log(fileInfo)
    });
}
ls(folder)

