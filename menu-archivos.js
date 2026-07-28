const fs = require('fs/promises');
const path = require('path');
const readline = require('readline/promises');
const { stdin: input, stdout: output } = require('process');

async function iniciarMenu() {
  const rl = readline.createInterface({ input, output });
  let salir = false;

  while (!salir) {
    console.log('\n=================================');
    console.log('      MENÚ DE GESTIÓN DE ARCHIVOS');
    console.log('=================================');
    console.log('1. Crear un archivo nuevo');
    console.log('2. Leer un archivo');
    console.log('3. Añadir contenido a un archivo');
    console.log('4. Eliminar un archivo');
    console.log('5. Salir');

    const opcion = await rl.question('\nElige una opción (1-5): ');

    switch (opcion.trim()) {
      case '1': {
        const nombre = await rl.question('Nombre del archivo (ej: nota.txt): ');
        const contenido = await rl.question('Escribe el contenido inicial: ');
        const ruta = path.join(__dirname, nombre);
        
        await fs.writeFile(ruta, contenido + '\n', 'utf-8');
        console.log(`✅ Archivo "${nombre}" creado con éxito.`);
        break;
      }

      case '2': {
        const nombre = await rl.question('Nombre del archivo a leer: ');
        const ruta = path.join(__dirname, nombre);
        
        try {
          const datos = await fs.readFile(ruta, 'utf-8');
          console.log('\n--- Contenido del archivo ---');
          console.log(datos);
        } catch (error) {
          console.log('❌ Error: El archivo no existe o no se pudo leer.');
        }
        break;
      }

      case '3': {
        const nombre = await rl.question('Nombre del archivo a modificar: ');
        const contenido = await rl.question('Texto que deseas añadir: ');
        const ruta = path.join(__dirname, nombre);
        
        try {
          await fs.appendFile(ruta, contenido + '\n', 'utf-8');
          console.log('✅ Contenido añadido correctamente.');
        } catch (error) {
          console.log('❌ Error: No se pudo modificar el archivo.');
        }
        break;
      }

      case '4': {
        const nombre = await rl.question('Nombre del archivo a eliminar: ');
        const ruta = path.join(__dirname, nombre);
        
        try {
          await fs.unlink(ruta);
          console.log(`🗑️ Archivo "${nombre}" eliminado correctamente.`);
        } catch (error) {
          console.log('❌ Error: No se pudo eliminar el archivo.');
        }
        break;
      }

      case '5': {
        console.log('\nSaliendo del sistema. ¡Hasta luego!');
        salir = true;
        break;
      }

      default:
        console.log('⚠️ Opción no válida. Intenta de nuevo.');
    }
  }

  rl.close();
}

iniciarMenu();