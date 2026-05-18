# Proyecto Final - Cliente CLI de Fake Store API

Aplicación de consola en Node.js que consume la API pública de Fake Store para listar, consultar, crear y eliminar productos usando métodos HTTP.

## Tecnologías

- Node.js (ES Modules)
- Fetch nativo de Node
- Fake Store API: https://fakestoreapi.com/

## Requisitos

- Node.js 18 o superior
- npm

## Instalación

1. Entrar a la carpeta del proyecto:

```bash
cd proyecto-final
```

2. Instalar dependencias (siempre recomendado):

```bash
npm install
```

## Ejecución

El comando base es:

```bash
npm start <METODO> <RUTA> [parametros]
```

### Métodos soportados

- GET
- POST
- DELETE

## Endpoints y ejemplos

### 1) Obtener todos los productos

```bash
npm start GET /products
```

### 2) Obtener un producto por ID

```bash
npm start GET /products/1
```

### 3) Crear un producto

Formato:

```bash
npm start POST products <title> <price> <category>
```

Ejemplo:

```bash
npm start POST products "Remera-negra" 29.99 men's-clothing
```

### 4) Eliminar un producto por ID

Formato:

```bash
npm start DELETE products/<productId>
```

Ejemplo:

```bash
npm start DELETE products/1
```

## Estructura del proyecto

- index.js: lógica principal y llamadas HTTP
- package.json: configuración del proyecto y scripts

## Script disponible

```bash
npm start
```

Equivale a ejecutar:

```bash
node index.js
```

## Notas

- El método HTTP se normaliza a mayúsculas internamente, por lo que también podés escribirlo en minúsculas.
- Este proyecto usa una API de prueba, por lo que los cambios (POST/DELETE) no representan una base de datos real en producción.
