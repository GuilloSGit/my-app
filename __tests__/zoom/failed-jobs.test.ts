// @vitest-environment node
import { describe, it, expect, vi, beforeEach } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import { alertFailedJobs } from "../../zoom-automation/lib/failed-jobs";
import { sendAlertEmail } from "../../zoom-automation/lib/alert-email";

vi.mock("../../zoom-automation/lib/alert-email", () => ({
  sendAlertEmail: vi.fn(),
  currentRunUrl: () => null,
}));

function fakeSupabase(result: { data: unknown; error: { message: string } | null }) {
  const eq = vi.fn().mockResolvedValue(result);
  const client = { from: () => ({ select: () => ({ in: () => ({ eq }) }) }) };
  return { client: client as unknown as SupabaseClient, eq };
}

const job = {
  id: 124,
  action: "create",
  payload: { topic: "Reunión de prueba", starts_at: "2027-01-07T23:00:00Z" },
  last_error: "Sesión vencida",
};

describe("alertFailedJobs", () => {
  beforeEach(() => {
    vi.mocked(sendAlertEmail).mockReset();
  });

  it("manda un mail con el detalle de los jobs en failed", async () => {
    const { client, eq } = fakeSupabase({ data: [job], error: null });
    expect(await alertFailedJobs(client, [124])).toBe(true);
    expect(eq).toHaveBeenCalledWith("status", "failed");
    const body = vi.mocked(sendAlertEmail).mock.calls[0][1];
    expect(body).toContain("Job 124 (create): Reunión de prueba");
    expect(body).toContain("Sesión vencida");
  });

  it("no avisa si los jobs todavía tienen reintentos", async () => {
    const { client } = fakeSupabase({ data: [], error: null });
    expect(await alertFailedJobs(client, [124])).toBe(false);
    expect(sendAlertEmail).not.toHaveBeenCalled();
  });

  it("sigue marcando la corrida aunque el mail no salga", async () => {
    vi.mocked(sendAlertEmail).mockRejectedValue(new Error("Resend 500"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { client } = fakeSupabase({ data: [job], error: null });
    expect(await alertFailedJobs(client, [124])).toBe(true);
  });
});
