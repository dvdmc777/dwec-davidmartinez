# Tarea 8 · Formulario de inscripción

**Autor:** David Martínez Castro · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

> **Plantilla de la tarea 8.** Cómo usarla:

El ejercicio 8, se puede ver mediante live server de visual studio o abriendo index.html.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Ha fallado el nombre, dice que solo se pueden introducir letras, espacios y guiones. Al quitar el required se puede enviar al formulario, que luego validamos con js, es importante validar en servidor por que la validación del navegador se puede cambiar, por ejemplo quitando un required.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

Viajan los parametros del formulario, no viaja email2, porque no tiene el atributo name. La contraseña no debe mandarse con GET por que no esta oculta en la URL.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Errores de nombre, dos de correo y uno de fecha. Salen por poner un número en el nombre, un correo sin @, un correo diferente en email2 y una fecha inferior a la especificada como mínimo.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">


## Reflexión

Permite validar de forma mas extensa que en html, pudiendo por ejemplo comparar los dos emails, tambien personalizar los mensajes de error y quitar errores automaticamente. 
No se debe validar solo en el navegador porque las validaciones pueden alterarse fácilmente, por lo que es una cuestión de seguridad.
Si el manejador del submit es una flecha, this no hace referencia al formulario por el funcionamiento de las funciones con flecha.
## Fuentes

- [Chatgpt.com](https://chatgpt.com)

## Uso de IA

He utilizado ChatGPT como herramienta de IA para resolver dudas, entender los ejercicios y recibir ayuda con el código JavaScript. Después revisé las respuestas, adapté el código a mi formulario y repasé cómo funciona cada parte para comprenderla mejor.
