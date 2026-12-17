# Tarea 10 · Cafetería con patrones

**Autor:** David Martínez Castro · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Es la práctica del Tema 10 se puede ver abriendo index.html o mediante Live Server en visual studio code.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Sale Uncaught ReferenceError: crearbebida is not defined, no funciona porque se carga app.js como module así que el resto de archivos no estan en ámbito global, y la consola trabaja en ese ámbito. Para poder hacerlo habría que importar bebidas.js.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Cuesta 2€, 1, de base, 0,5 de las letras de mi nombre y otros 0,5 por el extra.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Se enteran los cuatro, pintarPedido vuelve a dibujar la lista actualizando las bebidas que hay y el total,
pintarContador cambia el contador, anotar añade una nueva línea de registro y firmar escribe la firma con el número de bebidas.

## Uso de IA

Gemini: preguntar por uso de split y cómo funcionan las llamadas a los observadores.
Claude: le he pedido que me diga si tiene fallos el ejercicio y que me explique las preguntas del readme.