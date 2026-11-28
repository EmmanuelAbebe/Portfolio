import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const send = vi.fn();
vi.mock("resend", () => ({
  Resend: class {
    emails = { send };
  },
}));

const { POST } = await import("@/app/api/contact/route");

function post(body: unknown) {
  return POST(
    new NextRequest("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": "1.2.3.4" },
      body: JSON.stringify(body),
    })
  );
}

const ENV = {
  RESEND_API_KEY: "re_test",
  CONTACT_TO_EMAIL: "to@example.com",
  CONTACT_FROM_EMAIL: "from@example.com",
  TURNSTILE_SECRET_KEY: "secret",
};

describe("POST /api/contact", () => {
  beforeEach(() => {
    for (const [k, v] of Object.entries(ENV)) vi.stubEnv(k, v);
    vi.stubEnv("UPSTASH_REDIS_REST_URL", "");
    vi.stubEnv("UPSTASH_REDIS_REST_TOKEN", "");
    send.mockReset().mockResolvedValue({ error: null });
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("returns server_misconfigured when env vars are missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    const res = await post({});
    expect(res.status).toBe(500);
    expect(await res.json()).toMatchObject({ error: "server_misconfigured" });
  });

  it("fakes success for honeypot submissions without sending", async () => {
    const res = await post({ company: "spam inc" });
    expect(res.status).toBe(200);
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects missing fields", async () => {
    const res = await post({ name: "Ada" });
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ error: "missing_fields" });
  });

  it("verifies the captcha, then sends with replyTo for emails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ success: true }))
    );
    const res = await post({
      name: "Ada",
      contact: "ada@example.com",
      message: "Hello there, let's talk.",
      turnstileToken: "tok",
    });
    expect(res.status).toBe(200);
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ to: ENV.CONTACT_TO_EMAIL, replyTo: "ada@example.com" })
    );
  });

  it("returns 403 when the captcha fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(Response.json({ success: false }))
    );
    const res = await post({
      name: "Ada",
      contact: "ada@example.com",
      message: "Hello there, let's talk.",
      turnstileToken: "bad",
    });
    expect(res.status).toBe(403);
    expect(send).not.toHaveBeenCalled();
  });
});
