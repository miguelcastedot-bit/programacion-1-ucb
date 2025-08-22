


function ContarVocales(palabra){
    palabra.split('').forEach(element => {
        console.log(element);
    });
}
function ContarVocales(palabra){
    var contarVocales = 0;
    palabra.split('').forEach(element => {
        if(element == 'a' || element == 'A'){
           contarVocales++;
        }
        if(element == 'e' || element == 'E'){
           contarVocales++;
        }
      
        if(element == 'i' || element == 'I'){
           contarVocales++;
        }
        if(element == 'o' || element == 'O'){
           contarVocales++;
        }
        if(element == 'u' || element == 'U'){
           contarVocales++;
        }
      
    });
    console.log(contarVocales); 
    return contarVocales;
}
/*
var palabra = "hola mundo";
ContarVocales (palabra);
*/

function ContarPalabras(texto){
       var contar = 0;
       text.split(' ').forEach(element => {
          contar++;
      });
      console.log(contar);
      return contar;
}
/*
var texto = "Presta atencion Miguel";
ContarPalabras(texto);
 */  
function ContarCaracteres(texto){
var resultado = 0;
texto.split('').forEach(element => {
});
console.log(resultado);
}
var texto = "hola mundo";
ContarCaracteres(texto);
console.log("Hello world!");
return hello world