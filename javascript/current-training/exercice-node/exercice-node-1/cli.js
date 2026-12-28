import { argv } from 'node:process';
import { readFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const args = process.argv.slice(2);
 parseArg(args);

const uppercase = args.includes('--uppercase');


function parseArg(args) {
    

    const uppercase = args.includes('--uppercase');

    const fileArgs = args.filter(arg => arg !== '--uppercase');
    

    const [filePath] = fileArgs; 
    console.log(filePath);
    console.log(uppercase);

    
}







// try {
    
// let content = await readFile('data.txt', 'utf8');
//           if( uppercase){
//             content = content.toUpperCase();
//           }
//             console.log(content);

// } catch (error) { 
//     if (error.code === 'ENOENT') {
//         console.error("fichier introuvable");
//     }
//         else { console.error(error.message);

//         }

//    process.exitCode = 1; 
// }






// const [first = 'inconnu'] = ['lina'];

// console.log(uppercase);

// console.log(`bonjour ${first}`); 