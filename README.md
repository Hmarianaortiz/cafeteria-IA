# MyCafeteria

**MyCafeteria** (Cafetería BUAP) es un proyecto web desarrollado y probado con agentes de IA en OpenCode.

## Descripción

Aplicación web que gestiona el sistema de pedidos en línea para la cafetería universitaria, permitiendo ver opciones disponibles, realizar pedidos y confirmarlos de manera sencilla.

## Árbol de carpetas

```
cafeteria-IA/
├── docs/                  # Documentación del proyecto
├── prompts/               # Prompts utilizados con los agentes de IA
├── database/              # Scripts y esquema de la base de datos (MySQL)
├── src/
│   ├── frontend/          # HTML5, CSS3 y JavaScript puro
│   ├── backend/           # Python con Flask
│   └── assets/
│       └── img/           # Imágenes locales del proyecto
├── tests/                 # Pruebas con Pytest
├── .gitignore
└── README.md
```

## Características principales

- Registro e inicio de sesión (cliente y administrador).
- Menú con filtros por categoría.
- Carrito de compras y confirmación sencilla de pedido.
- Seguimiento de órdenes activas e historial por fecha.
- Panel administrativo (CRUD de menú con subida de imágenes y gestión de órdenes).

## Stack Tecnológico

- **Frontend:** HTML5, CSS3 y JavaScript puro.
- **Backend:** Python con Flask.
- **Base de datos:** MySQL.
- **Tests:** Pytest.
