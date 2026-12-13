# Aplicación de Presupuesto — HTML y CSS

## 1. Objetivo

Reconstruir desde cero el archivo `index.html` de una aplicación de presupuesto personal utilizando el archivo `estilos.css` proporcionado. En esta etapa se desarrollará únicamente la estructura visual; no se implementarán cálculos ni operaciones de alta o eliminación mediante JavaScript.

## 2. Referencia visual y estructura del proyecto

La siguiente maqueta es el objetivo visual del ejercicio. Observa el cabecero con fondo geométrico y degradado, el formulario horizontal y las dos columnas de movimientos.

![Maqueta de la aplicación de presupuesto](maqueta.png)

La textura suministrada se utiliza como fondo repetido sobre el degradado definido en CSS:

![Textura geométrica](css/fondo.png)

La maqueta tiene 1185 × 752 píxeles; no es necesario fijar esas dimensiones en HTML.

Organiza los archivos de la siguiente manera:

```text
Aplicacion_Presupuesto/
    index.html
    README.md
    maqueta.png
    css/
        estilos.css
        fondo.png
```

Utiliza el CSS adjunto (`estilos(1).css`) con el nombre `estilos.css`. Copia la imagen adjunta `fondo.png` dentro de `css/`, junto a `estilos.css`, porque la ruta `url(fondo.png)` se resuelve desde el archivo CSS. Coloca `maqueta.png` junto al README; es una referencia de diseño, no una imagen que deba insertarse en el HTML.

## 3. Convenciones de desarrollo

- Utiliza cuatro espacios por cada nivel de anidamiento.
- Cierra cada etiqueta contenedora en el mismo nivel de indentación en que se abrió.
- Respeta exactamente los nombres de las clases y los identificadores, incluyendo guiones y guiones bajos.
- Conserva el archivo CSS sin modificaciones durante el ejercicio.
- Los diagramas siguientes representan la jerarquía de elementos; no son código HTML para copiar directamente.

## 4. Crear la estructura básica del HTML

1. Crea el archivo `index.html`.
2. Declara el tipo de documento HTML5 mediante `<!DOCTYPE html>`.
3. Crea la etiqueta `html` con el atributo `lang="en"`, tal como aparece en el original. Para una página en español se recomienda `lang="es"`.
4. Dentro de `head`, define la codificación UTF-8, la configuración viewport (`width=device-width, initial-scale=1.0`) y el título `Aplicacion Presupuesto. JS-I`.
5. Enlaza el archivo CSS mediante una etiqueta `link` con `rel="stylesheet"` y `href="./css/estilos.css"`.
6. Crea la etiqueta `body`, dentro de la cual se desarrollarán las secciones siguientes.

```text
html
    head
        meta (charset)
        meta (viewport)
        title
        link (CSS)
    body
        Cabecero
        Formulario
        Contenedor de ingresos y egresos
        script (Ionicons)
```

## 5. Crear el cabecero

Dentro del cuerpo del documento, crea un `div` con la clase `cabecero`. Dentro de este, crea otro `div` con la clase `presupuesto`. Todos los elementos del resumen deben quedar dentro de `presupuesto`.

### 5.1. Título y presupuesto disponible

- Crea un `div` con la clase `presupuesto_titulo` y el texto `Presupuesto Disponible`.
- A continuación, crea un `div` con la clase `presupuesto_valor` y el texto `2300,00 MXN`.

### 5.2. Resumen de ingresos

- Crea un `div` con las clases `presupuesto_ingreso limpiarEstilos`.
    - Dentro de este, crea un `div` con la clase `presupuesto_ingreso--texto` y el texto `Ingresos`.
    - Crea otro `div` con la clase `derecha`.
        - Agrega un `div` con la clase `presupuesto_ingreso--valor` y el texto `3600,00 MXN`.
        - Agrega un `div` vacío con la clase `presupuesto_ingreso--porcentaje`.

### 5.3. Resumen de egresos

- Crea un `div` con las clases `presupuesto_egreso limpiarEstilos`.
    - Dentro de este, crea un `div` con la clase `presupuesto_egreso--texto` y el texto `Egresos`.
    - Crea otro `div` con las clases `derecha limpiarEstilos`.
        - Agrega un `div` con la clase `presupuesto_egreso--valor` y el texto `1300,00 MXN`.
        - Agrega un `div` con la clase `presupuesto_egreso--porcentaje` y el texto `36.11%`.

### 5.4. Jerarquía esperada

```text
body
    div.cabecero
        div.presupuesto
            div.presupuesto_titulo
            div.presupuesto_valor
            div.presupuesto_ingreso.limpiarEstilos
                div.presupuesto_ingreso--texto
                div.derecha
                    div.presupuesto_ingreso--valor
                    div.presupuesto_ingreso--porcentaje
            div.presupuesto_egreso.limpiarEstilos
                div.presupuesto_egreso--texto
                div.derecha.limpiarEstilos
                    div.presupuesto_egreso--valor
                    div.presupuesto_egreso--porcentaje
```

Cierra `presupuesto` y `cabecero` antes de comenzar el formulario.

## 6. Crear el formulario de captura

Crea una etiqueta `form` con el identificador `forma`. Dentro de ella, crea un `div` con la clase `agregar` y, dentro de este, otro `div` con la clase `agregar_contenedor`.

Dentro de `agregar_contenedor`, agrega los cuatro controles siguientes en el orden indicado.

### 6.1. Selector de tipo de movimiento

Crea una etiqueta `select` con la clase `agregar_tipo` y el identificador `tipo`. Dentro del selector crea dos etiquetas `option`:

| Texto visible | Atributo `value` | Selección inicial |
| --- | --- | --- |
| + | ingreso | `selected` |
| - | egreso | No |

### 6.2. Primer input: descripción

Crea un `input` con los siguientes atributos:

| Atributo | Valor |
| --- | --- |
| `type` | `text` |
| `class` | `agregar_descripcion` |
| `id` | `descripcion` |
| `placeholder` | `Agregar Descripción` |

### 6.3. Segundo input: valor

Crea un `input` con los siguientes atributos:

| Atributo | Valor |
| --- | --- |
| `type` | `number` |
| `class` | `agregar_valor` |
| `placeholder` | `Valor` |
| `step` | `any` |

`placeholder` muestra un texto de orientación, no un valor numérico inicial. `step="any"` permite números enteros y decimales.

### 6.4. Botón de confirmación

Crea una etiqueta `button` con la clase `agregar_btn`. Dentro del botón crea una etiqueta `ion-icon` con el atributo `name="checkmark-circle-outline"`.

```html
<button class="agregar_btn">
    <ion-icon name="checkmark-circle-outline"></ion-icon>
</button>
```

### 6.5. Jerarquía esperada

```text
form#forma
    div.agregar
        div.agregar_contenedor
            select#tipo.agregar_tipo
                option (ingreso)
                option (egreso)
            input#descripcion.agregar_descripcion
            input.agregar_valor
            button.agregar_btn
                ion-icon
```

Cierra ambos `div` y después el formulario. El original contiene un selector, dos inputs y un botón. No agregues un tercer input si el objetivo es reproducirlo fielmente.

## 7. Crear el contenedor de movimientos

Después del formulario crea un `div` con las clases `contenedor limpiarEstilos`. Dentro de este se crearán dos columnas hermanas: ingresos y egresos.

### 7.1. Columna de ingresos

- Crea un `div` con la clase `ingreso`.
    - Crea un encabezado `h2` con la clase `ingreso_titulo` y el texto `Ingresos`.
    - Crea un `div` con el identificador `lista-ingresos`.
        - Dentro de este crea un bloque por cada registro de la tabla siguiente.

| Descripción | Importe |
| --- | --- |
| Salario | + 2100,00 MXN |
| Venta coche | + 1500,00 MXN |

Para cada registro:

- Crea un `div` con las clases `elemento limpiarEstilos`.
    - Crea un `div` con la clase `elemento_descripcion` y el texto correspondiente.
    - Crea un `div` con las clases `derecha limpiarEstilos`.
        - Crea un `div` con la clase `elemento_valor` y el importe correspondiente.
        - Crea un `div` con la clase `elemento_eliminar`.
            - Crea un `button` con la clase `elemento_eliminar--btn`.
                - Dentro del botón crea un `ion-icon` con `name="close-circle-outline"`.

Repite la estructura para Venta Coche sin cerrar `lista-ingresos` antes de terminar ambos registros.

```text
div.ingreso
    h2.ingreso_titulo
    div#lista-ingresos
        div.elemento.limpiarEstilos (Salario)
            div.elemento_descripcion
            div.derecha.limpiarEstilos
                div.elemento_valor
                div.elemento_eliminar
                    button.elemento_eliminar--btn
                        ion-icon
        div.elemento.limpiarEstilos (Venta Coche)
            [Repetir la misma estructura interna]
```

### 7.2. Columna de egresos

- Crea un `div` con la clase `egreso`, al mismo nivel que `ingreso`.
    - Crea un encabezado `h2` con la clase `egreso_titulo` y el texto `Egresos`.
    - Crea un `div` con el identificador `lista-egresos`.
        - Dentro de este crea un bloque por cada registro de la tabla siguiente.

| Descripción | Importe | Porcentaje |
| --- | --- | --- |
| Renta departamento | - 900,00 MXN | 69.23% |
| Ropa | - 400,00 MXN | 30.77% |

Para cada registro utiliza la misma estructura que en los ingresos, pero agrega un `div` con la clase `elemento_porcentaje` después de `elemento_valor` y antes de `elemento_eliminar`.

```text
div.egreso
    h2.egreso_titulo
    div#lista-egresos
        div.elemento.limpiarEstilos (Renta departamento)
            div.elemento_descripcion
            div.derecha.limpiarEstilos
                div.elemento_valor
                div.elemento_porcentaje
                div.elemento_eliminar
                    button.elemento_eliminar--btn
                        ion-icon
        div.elemento.limpiarEstilos (Ropa)
            [Repetir la misma estructura interna]
```

Cierra `lista-egresos`, `egreso` y finalmente el contenedor general.

## 8. Incorporar Ionicons

Antes de la etiqueta de cierre `</body>`, agrega el siguiente script:

```html
<script type="module" src="https://unpkg.com/ionicons@5.4.0/dist/ionicons/ionicons.esm.js"></script>
```

La biblioteca requiere conexión a Internet para cargarse desde esa dirección. Finalmente, cierra `body` y `html`.

## 9. Relación entre HTML y CSS

| Clase CSS | Efecto esperado |
| --- | --- |
| `cabecero` | Fondo degradado y área superior del presupuesto. |
| `presupuesto` | Centrado del resumen mediante posicionamiento absoluto. |
| `presupuesto_ingreso` | Fondo turquesa. |
| `presupuesto_egreso` | Fondo rojo. |
| `derecha` | Alineación mediante `float: right`. |
| `limpiarEstilos` | Limpieza de elementos flotantes mediante `::after`. |
| `agregar_contenedor` | Centrado de los controles del formulario. |
| `ingreso` / `egreso` | Distribución de las dos columnas. |
| `elemento` | Separación y fondos alternados de los registros. |
| `elemento_porcentaje` | Presentación del porcentaje de cada egreso. |
| `elemento_eliminar--btn` | Botón oculto inicialmente, visible al pasar el cursor sobre el registro. |

 


# Proyecto final — Semana 2

## Avance 2 | Programación con JavaScript I

### 1. Objetivo

Crear las funciones que cargarán dinámicamente los datos en el HTML, calcularán los ingresos y egresos y darán formato a los valores numéricos. Este avance comprende hasta el tema 4.

### 2. Función `cargarCabecero`

- Definirla como función flecha.

- Declarar `presupuesto` y asignarle `totalIngresos() - totalEgresos()`.

- Declarar `porcentajeEgreso` y asignarle `totalEgresos() / totalIngresos()`.

### 3. Función `totalIngresos`

- Definirla como función flecha.

- Declarar la variable acumuladora `totalIngreso` e inicializarla en 0.

- Recorrer los valores de `ingresos` mediante un ciclo `for...of`, declarando la variable `ingreso`.

- Sumar cada valor al acumulador `totalIngreso`.

- Retornar `totalIngreso` al finalizar el ciclo.

### 4. Función `totalEgresos`

- Definirla como función flecha.

- Declarar la variable acumuladora `totalEgreso` e inicializarla en 0.

- Recorrer los valores de `egresos` mediante un ciclo y sumar cada `egreso` al acumulador.

- Retornar `totalEgreso` al finalizar el ciclo.

### 5. Validación de los cálculos

Utilizar los siguientes datos de prueba:

```javascript

let egresos = {

    Renta: 900,

    Ropa: 400

};

let ingresos = {

    Quincena: 9000,

    Venta: 400

};

```

Agregar las siguientes instrucciones dentro de `cargarCabecero`:

```javascript

console.log(presupuesto);

console.log(porcentajeEgreso);

console.log(totalIngresos());

console.log(totalEgresos());

```

Resultado esperado (calculado a partir de los datos de prueba):

```text

8100

0.13829787234042552

9400

1300

```

### 6. Función `formatoMoneda`

- Definirla como función flecha.

- Recibir el valor numérico que se desea formatear.

- Utilizar `toLocaleString()` indicando el idioma y un objeto de configuración.

- Establecer `style: "currency"`, `currency: "MXN"` y `minimumFractionDigits: 2`.

### 7. Función `formatoPorcentaje`

- Definirla como función flecha.

- Recibir el valor numérico que se desea formatear.

- Utilizar `toLocaleString()` indicando el idioma y un objeto de configuración.

- Establecer `style: "percent"` y `minimumFractionDigits: 2`.

### 8. Validación del formato

Aplicar las funciones de formato a las salidas de la consola. Ejemplo de resultado esperado con la configuración regional `es-MX`:

```text

Presupuesto: $8,100.00

Porcentaje de Egresos: 13.83%

Total Ingresos: $9,400.00

Total Egresos: $1,300.00

```

### 9. Recomendaciones

- Reforzar el uso de funciones flecha antes de continuar con el proyecto.

- Asegurarse de comprender su sintaxis y aplicación.

### 10. Notas técnicas sobre las instrucciones originales

- Los datos de prueba son objetos, no arreglos. Para recorrer sus valores con `for...of`, se puede utilizar `Object.values()`.

- Se unificó el nombre del acumulador de ingresos como `totalIngreso` para mantener consistencia con las instrucciones del ciclo y el retorno.

- El segundo argumento de `toLocaleString()` es un objeto de configuración, no un arreglo.

Realiza esto en el archivo APP.JS siguiendo las instrucciones y ejemplos proporcionados en este documento.  