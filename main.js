const app = document.getElementById('typewriter'); //seleccion de la clase por id

const typewriter = new Typewriter(app,{
    loop:true, //ejecucion infinita
    delay:70 //demora en s
});

typewriter
    .typeString('Una humilde veterinaria :)')
    .pauseFor(200) //antes de empezar habra una pequena pausa (ms)
    .start(); //iniciar