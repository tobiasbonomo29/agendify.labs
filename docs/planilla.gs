/**
 * Recibe los contactos de la web y los guarda en esta planilla.
 * Los pasos para instalarlo están en el README, en "Contactos".
 *
 * Pide permiso solo para esta planilla, no para el resto de tu Drive.
 * @OnlyCurrentDoc
 */

/** Mail que recibe el aviso de cada contacto nuevo. */
const AVISOS = "agendifylabs@gmail.com";

const COLUMNAS = [
  ["nombre", "Nombre"],
  ["whatsapp", "WhatsApp"],
  ["etapa", "Etapa"],
  ["cuando", "Cuándo quiere arrancar"],
  ["app", "Nombre de la app"],
  ["tipo", "Tipo"],
  ["funciones", "Funciones"],
  ["color", "Color"],
  ["demo", "Demo"],
];

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const datos = JSON.parse(e.postData.contents);
    const clave = PropertiesService.getScriptProperties().getProperty("CLAVE");
    if (!clave || datos.secret !== clave) return responder(false);

    lock.waitLock(10000);
    const hoja = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(["Fecha", ...COLUMNAS.map(([, titulo]) => titulo), "Estado"]);
      hoja.setFrozenRows(1);
    }
    hoja.appendRow([new Date(), ...COLUMNAS.map(([campo]) => texto(datos[campo])), "Nuevo"]);
    SpreadsheetApp.flush();
    lock.releaseLock();

    avisar(datos);
    return responder(true);
  } catch (error) {
    console.error(error);
    return responder(false);
  }
}

/** Evita que un texto que empieza con =, +, - o @ se ejecute como fórmula. */
function texto(valor) {
  const limpio = String(valor || "").slice(0, 500);
  return /^[=+\-@]/.test(limpio) ? "'" + limpio : limpio;
}

/** Manda el aviso por mail. Si falla, el contacto ya quedó guardado. */
function avisar(datos) {
  try {
    MailApp.sendEmail(
      AVISOS,
      "Nuevo contacto: " + datos.nombre,
      COLUMNAS.map(([campo, titulo]) => titulo + ": " + (datos[campo] || "-")).join("\n"),
    );
  } catch (error) {
    console.error(error);
  }
}

function responder(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Ejecutala una vez desde el editor: pide los permisos, genera la clave y agrega una fila de prueba.
 * La clave queda en Configuración del proyecto > Propiedades de la secuencia de comandos.
 */
function probar() {
  const propiedades = PropertiesService.getScriptProperties();
  if (!propiedades.getProperty("CLAVE")) {
    propiedades.setProperty("CLAVE", (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, ""));
  }
  const respuesta = doPost({
    postData: {
      contents: JSON.stringify({
        secret: propiedades.getProperty("CLAVE"),
        nombre: "Prueba",
        app: "Mi app",
      }),
    },
  });
  console.log(respuesta.getContent());
}
