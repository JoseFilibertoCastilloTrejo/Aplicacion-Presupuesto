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

## 10. Validación final

Abre `index.html` en el navegador, preferentemente mediante Live Server en VS Code si lo tienes instalado.

- [ ] El CSS se carga correctamente.
- [ ] Se observa el degradado rojo a morado con la textura geométrica.
- [ ] Los importes y porcentajes coinciden con la maqueta y muestran MXN donde corresponde.
- [ ] El título, presupuesto disponible y resúmenes aparecen dentro del cabecero.
- [ ] El selector muestra `+` y `-`, con `+` seleccionado inicialmente.
- [ ] El primer input muestra `Agregar Descripción`.
- [ ] El segundo input muestra `Valor` y admite decimales.
- [ ] El botón muestra el icono circular de confirmación.
- [ ] Salario y Venta Coche aparecen en la columna de ingresos.
- [ ] Renta departamento y Ropa aparecen en la columna de egresos.
- [ ] Los porcentajes aparecen junto a los egresos.
- [ ] Al pasar el cursor sobre un registro aparece su botón de eliminación.
- [ ] Las etiquetas están correctamente cerradas y anidadas.

## 11. Observaciones y alcance

La maqueta y el HTML adjunto contienen importes diferentes. Para este ejercicio se adoptan los datos de la maqueta como referencia visual, manteniendo la estructura, clases e identificadores del HTML y CSS originales.

| Concepto | HTML adjunto | Maqueta (objetivo) |
| --- | --- | --- |
| Disponible | +2,100.00 | 2300,00 MXN |
| Ingresos | +4,000.00 | 3600,00 MXN |
| Egresos | -1,900.00 | 1300,00 MXN |
| Porcentaje general | 47.5% | 36.11% |
| Salario | +2,200.00 | + 2100,00 MXN |
| Venta coche | +1,500.00 | + 1500,00 MXN |
| Renta departamento | -500.00 (21%) | - 900,00 MXN (69.23%) |
| Ropa | -400.00 (9%) | - 400,00 MXN (30.77%) |

Los valores de la maqueta son coherentes: 2100 + 1500 = 3600; 900 + 400 = 1300; 3600 − 1300 = 2300. El porcentaje general es 1300 / 3600 × 100; los porcentajes individuales son 900 / 1300 × 100 y 400 / 1300 × 100. En esta etapa se escriben como texto estático, sin programar los cálculos.

La maqueta muestra el campo descripción enfocado y el botón de eliminación de Venta coche visible al pasar el cursor. Son estados visuales definidos por `:focus` y `:hover` en el CSS, no elementos adicionales. La tipografía y las dimensiones aparentes pueden variar según la fuente disponible y el zoom del navegador. No se ha comprobado una coincidencia píxel a píxel.

El botón de confirmación no tiene un atributo `type` explícito en el original, por lo que dentro del formulario actúa como botón de envío. En una etapa posterior se podrá controlar el evento `submit` con JavaScript o utilizar `type="button"` según el diseño funcional.

El CSS utiliza anchos fijos y no incluye reglas responsivas específicas. La adaptación a pantallas pequeñas queda fuera de esta etapa.

**Resultado esperado:** una página HTML que reproduce la estructura visual del proyecto original y utiliza el CSS proporcionado, lista para incorporar la lógica de presupuesto en una etapa posterior.
