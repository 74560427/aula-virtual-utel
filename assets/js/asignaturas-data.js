/* ==========================================
   BASE DE DATOS CENTRAL DE ASIGNATURAS
   Para agregar una nueva materia, copia uno de
   los bloques y pégalo al final de la lista.
   ========================================== */

const ASIGNATURAS = [
    {
        id: "ingenieria-de-metodos",
        nombre: "Ingeniería de métodos",
        estado: "Asignatura Activa",
        icono: "fa-flask",
        descripcion: "Accede a las 11 grabaciones en vivo, talleres de mentes curiosas y sesiones de apoyo académico.",
        sesiones: 11,
        rutaOpenClass: "pages/asignaturas/ingenieria-de-metodos/listaopenclass.html"
    },
    {
        id: "sistemas-de-manufactura",
        nombre: "Sistemas de manufactura",
        estado: "Asignatura Activa",
        icono: "fa-industry",
        descripcion: "Grabaciones en vivo sobre procesos industriales, automatización, celdas de trabajo y apoyo académico.",
        sesiones: 24,
        rutaOpenClass: "pages/asignaturas/sistemas-de-manufactura/listaopenclass.html"
    },
    {
        id: "calculo-diferencial-e-integral",
        nombre: "Cálculo diferencial e integral",
        estado: "Asignatura Activa",
        icono: "fa-square-root-variable",
        descripcion: "Grabaciones sobre límites, derivadas, integrales, aplicaciones y sesiones de resolución guiada.",
        sesiones: 0,
        rutaOpenClass: "pages/asignaturas/calculo-diferencial-e-integral/listaopenclass.html"
    },
    {
        id: "planeacion-y-control-de-la-produccion",
        nombre: "Planeación y control de la producción",
        estado: "Asignatura Activa",
        icono: "fa-calendar-check",
        descripcion: "Grabaciones de pronósticos, MPS, MRP, programación maestra, inventarios y control de operaciones.",
        sesiones: 34,
        rutaOpenClass: "pages/asignaturas/planeacion-y-control-de-la-produccion/listaopenclass.html"
    }
];