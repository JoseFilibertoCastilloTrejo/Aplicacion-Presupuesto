/*  Primer version   

// Definicion del objeto egresos


let egresos = {
    Renta: 900,
    Ropa: 400
};

// Definicion del objeto ingresos

let ingresos = {
    Quincena: 9000,
    Venta: 400
};

// Funcion flecha totalIngresos
// Sin parámetros. Es obligatorio dejar los paréntesis vacíos:

const totalIngresos = () => {
    let totalIngreso = 0;

    for (let ingreso of Object.values(ingresos)) {
        totalIngreso += ingreso;
    }

    return totalIngreso;
};

// Funcion flecha totalEgresos

const totalEgresos = () => {
    let totalEgreso = 0;

    for (let egreso of Object.values(egresos)) {
        totalEgreso += egreso;
    }

    return totalEgreso;
};

// Funcion flecha cargarCabecero

const cargarCabecero = () => {
    let presupuesto = totalIngresos() - totalEgresos();

    let porcentajeEgreso = totalEgresos() / totalIngresos();

    /* si los ingresos son cero, se produciría una división entre cero
    let porcentajeEgreso = totalIngresos() !== 0
    ? totalEgresos() / totalIngresos()
    : 0;
*/
/* 
    console.log(`Presupuesto: ${presupuesto}`);
    console.log(`Porcentaje Egreso : ${porcentajeEgreso}`);
    console.log(`Total Ingresos : ${totalIngresos()}`);
    console.log(`Total Egresos : ${totalEgresos()}`);
};

// Invocacion de la funcion

cargarCabecero(); 

*/

// Segunda version 
// Definicion del objeto egresos

let egresos = {
    Renta: 900,
    Ropa: 400
};

// Definicion del objeto ingresos

let ingresos = {
    Quincena: 9000,
    Venta: 400
};

// Funcion para calcular el total de ingresos

const totalIngresos = () => {
    let totalIngreso = 0;

    for (let ingreso of Object.values(ingresos)) {
        totalIngreso += ingreso;
    }

    return totalIngreso;
};

// Funcion para calcular el total de egresos

const totalEgresos = () => {
    let totalEgreso = 0;

    for (let egreso of Object.values(egresos)) {
        totalEgreso += egreso;
    }

    return totalEgreso;
};

// Funcion para dar formato a la moneda
/*
Instrucción	                Descripción
const formatoMoneda	        Declara el nombre de la función.
(valor)	                    Parámetro que recibe el importe numérico.
=>	                        Identifica que se trata de una función flecha.
return	                    Retorna el valor formateado.
toLocaleString()	        Convierte el número en una cadena de texto con formato regional.
"es-MX"	                    Especifica el idioma español de México.
style: "currency"	        Establece el formato de moneda.
currency: "MXN"	            Identifica la moneda como peso mexicano.
minimumFractionDigits: 2	Establece un mínimo de dos posiciones decimales.
*/

const formatoMoneda = (valor) => {
    return valor.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2
    });
};

// Funcion para dar formato al porcentaje
/*
Instrucción	                Descripción
const formatoPorcentaje	    Declara el nombre de la función.
(valor)	                    Recibe el valor numérico que se desea formatear.
=>	                        Identifica la función flecha.
return	                    Retorna el porcentaje formateado.
"es-MX"	                    Establece la configuración regional.
style: "percent"	        Aplica el formato de porcentaje.
minimumFractionDigits: 2	Establece un mínimo de dos posiciones decimales.
*/

const formatoPorcentaje = (valor) => {
    return valor.toLocaleString("es-MX", {
        style: "percent",
        minimumFractionDigits: 2
    });
};

// Funcion para cargar el cabecero

const cargarCabecero = () => {
    let presupuesto = totalIngresos() - totalEgresos();

    let porcentajeEgreso = totalEgresos() / totalIngresos();

    console.log("Presupuesto: " + formatoMoneda(presupuesto));

    console.log("Porcentaje de Egresos: " + formatoPorcentaje(porcentajeEgreso));

    console.log("Total Ingresos: " + formatoMoneda(totalIngresos()));

    console.log("Total Egresos: " + formatoMoneda(totalEgresos()));
};

// Invocacion de la funcion cargarCabecero

cargarCabecero();
