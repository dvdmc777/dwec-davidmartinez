# Tarea 9 · Laboratorio de eventos

**Autor:** David Martínez Castro · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Es el ejercicio 9, se puede ver mediante live server de visual studio o abriendo index.html.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Onclick es una propiedad HTML y al volver a definirla sobreescribe a la anterior. addEventListener en cambio añade las funciones sin reescribir nada ejecutandolas en orden.

e.key hace referencia al carácter resultante de pulsar la tecla y e.code a la tecla física.

Cancela el comportamiento por defecto del keydown, que sería escribir el carácter ,si se cumplen las condiciones.



### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

La captura registra el evento de arriba hacia abajo en la jerarquía del HTML y el burbujeo desde el target hacia fuera.

Target es donde se hizo click y currentTarget es la caja cuyo manejador se esta ejecutando en el momento.

El manejador de ideas registra el click que sube por burbujeo desde el span o el li y el e.target.closest("li") dice que li en concreto ha sido pulsado.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

^ y $ marcan el principio y el final que tiene que cumplir el patron.

El DNI tiene que tener 9 números y una letra mayúscula al final.

Si quitas la g, solo se ocultaría el primer número y el contador contaría uno, la g hace que busque todas las coincidencias.

El código postal tiene que tener 5 números.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">


document.cookie contiene: "nombre=David; tema=oscuro", el atributo max-age determina cuantos segundos se guarda la cookie, path donde se usa la cookie y SameSite=Lax que no se envñia en peticiones desde otros sitios.

Para borrar una cookie se vuelve a declarar poniendo su max-age igual a 0.

## Reflexión


La delegación existe gracias al burbujeo ya que permite que no tengamos que poner muchos manejadores a distintas etiquetas, porque con uno de los padres se pueden atender los eventos de los hijos. 

Porque el usuario puede alterar el código o la petición, por lo que siempre hay que validar en servidor.

En una cookie guardaría preferencias no sensibles, no guardaría contraseña, tarjetas o datos personales.

## Fuentes

- [ChatGPT](https://chatgpt.com)

- [Claude](https://claude.ai)

## Uso de IA

He usado tanto claude como chatgpt para consultar dudas sobre los ejercicios, especialmente para entender los conceptos de captura y burbujeo y el uso de los eventos keydown keyup. También he usado claude.ai para revisar que no habían errores en los ejercicios.