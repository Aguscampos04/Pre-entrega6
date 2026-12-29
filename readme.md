## Cómo ejecutar el proyecto
1. Clonar el repositorio o descargar los archivos.
2. Abrir el archivo `index.html` en el navegador (Chrome, Edge, Firefox).
3. Presionar `F12` (o clic derecho > *Inspeccionar*) y seleccionar la pestaña **Consola**.
4. El simulador iniciará automáticamente mediante ventanas de diálogo (`prompt` / `alert`).

## Verificación de criterios de la rúbrica

### 1. Métodos de búsqueda y filtrado (`filter`, `find`, `some`)
* **Filtrar por categoría (opción 3):**
  * Ingresar `Audio`.
  * *Resultado esperado:* Muestra Auriculares, Parlante y Micrófono. En consola se imprime la lista filtrada.
* **Búsqueda por nombre (opción 2):**
  * Ingresar `teclado`.
  * *Resultado esperado:* Encuentra el Teclado y lo lista.
* **Validación de existencia (`some`):**
  * En la opción 3, ingresar una categoría inexistente como `Muebles`.
  * *Resultado esperado:* La consola advierte que la categoría no existe.

### 2. Transformación de colecciones (`map`)
* **Listado de productos y resumen de compra:**
  * Al ingresar a la opción 8 (Ver carrito) o finalizar la compra (opción 0), se utiliza `map` para formatear los textos y construir el resumen.

### 3. Acumulación / Cálculos (`reduce`)
* **Cálculo de total en carrito:**
  * Seleccionar opción 6 y agregar el producto ID `1` ($15.000).
  * Seleccionar opción 6 y agregar el producto ID `2` ($30.000).
  * Seleccionar opción 8 (Ver carrito).
  * *Resultado esperado:* Total acumulado: `$45000`.

### 4. Manejo de stock e instancias de clase
* Intentar agregar el producto con ID `5` (Parlante, stock inicial 0).
* *Resultado esperado:* El método `vender()` devuelve `false` e informa que no hay stock disponible.
