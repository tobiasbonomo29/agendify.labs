/** Envía un formulario a la planilla. Devuelve false si llegó pero no se pudo guardar. */
export async function sendContact(data: Record<string, unknown>): Promise<boolean> {
  const response = await fetch("/api/contacto", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(String(response.status));
  return ((await response.json()) as { saved: boolean }).saved;
}
