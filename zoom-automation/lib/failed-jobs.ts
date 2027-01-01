import type { SupabaseClient } from "@supabase/supabase-js";
import type { ZoomOutboxRow } from "./outbox";
import { sendAlertEmail, currentRunUrl } from "./alert-email";

type FailedJob = Pick<ZoomOutboxRow, "id" | "action" | "payload"> & { last_error: string | null };

function describe({ id, action, payload, last_error }: FailedJob): string {
  const when = payload.starts_at
    ? new Date(payload.starts_at).toLocaleString("es-AR", {
        timeZone: payload.timezone ?? "America/Argentina/San_Juan",
        dateStyle: "full",
        timeStyle: "short",
      })
    : "sin fecha";
  return `- Job ${id} (${action}): ${payload.topic ?? "sin título"}, ${when}\n  ${last_error ?? "sin detalle"}`;
}

// Avisa por los jobs de esta corrida que quedaron en `failed` (agotaron los
// reintentos y ya nadie los vuelve a tomar). El umbral lo decide
// complete_zoom_job; acá solo se lee el estado. Devuelve true si hubo alguno,
// para que la corrida quede en rojo. Un mail que no sale no cambia el resultado.
export async function alertFailedJobs(supabase: SupabaseClient, ids: number[]): Promise<boolean> {
  if (ids.length === 0) return false;

  const { data, error } = await supabase
    .from("zoom_outbox")
    .select("id, action, payload, last_error")
    .in("id", ids)
    .eq("status", "failed");
  if (error) throw new Error(`No se pudo leer zoom_outbox: ${error.message}`);

  const failed = (data ?? []) as FailedJob[];
  if (failed.length === 0) return false;

  const runUrl = currentRunUrl();
  try {
    await sendAlertEmail(
      `Zoom (Media Agua): ${failed.length} job(s) quedaron sin aplicar`,
      [
        "Agotaron los reintentos y no se van a volver a intentar solos:",
        "",
        ...failed.map(describe),
        "",
        "Revisar la causa, reencolarlos en zoom_outbox y correr zoom-apply-browser.yml.",
        runUrl ? `\nCorrida: ${runUrl}` : "",
      ].join("\n"),
    );
  } catch (e) {
    console.error("[apply] No se pudo mandar el email de aviso:", e);
  }
  return true;
}
