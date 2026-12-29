const RESEND_API_URL = "https://api.resend.com/emails";

export interface SendLicenseEmailInput {
  to: string;
  licenseKey: string;
  tier: "solo" | "team";
}

export interface SendLicenseEmailResult {
  sent: boolean;
  skipped?: boolean;
  id?: string;
  error?: string;
}

export async function sendLicenseEmail(
  input: SendLicenseEmailInput,
  fetchImpl: typeof fetch = fetch
): Promise<SendLicenseEmailResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, skipped: true };
  }

  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Frame Foundry <hello@framefoundrypc.com>";
  const tierLabel = input.tier === "team" ? "Pro Team (10 seats)" : "Pro Solo";

  const text = [
    `Thanks for purchasing Frame Foundry ${tierLabel}!`,
    "",
    `Your license key: ${input.licenseKey}`,
    "",
    "Quick setup:",
    `1. Add to .env.local: FRAMEFOUNDRY_LICENSE_KEY="${input.licenseKey}"`,
    "2. Point components.json @framefoundry to https://framefoundrypc.com/r/{name}.json",
    "3. Run: npx shadcn@latest add @framefoundry/saas-full-launch-trailer",
    "",
    "Verify & generate configs anytime at https://framefoundrypc.com/license",
    "Questions? Reply to hello@framefoundrypc.com"
  ].join("\n");

  const html = `
    <div style="background:#09090B;color:#FAFAFA;font-family:Inter,system-ui,sans-serif;padding:32px;border-radius:12px;">
      <h1 style="margin:0 0 8px;font-size:22px;">Welcome to Frame Foundry ${tierLabel}</h1>
      <p style="color:#A1A1AA;font-size:14px;margin:0 0 20px;">Your lifetime license key is ready to use with shadcn CLI 3.0 and MCP.</p>
      <div style="background:#111114;border:1px solid #27272A;border-radius:8px;padding:14px 16px;font-family:monospace;font-size:13px;color:#F59E0B;">
        ${input.licenseKey}
      </div>
      <p style="color:#D4D4D8;font-size:13px;margin:20px 0 8px;">Add this to <code>.env.local</code>:</p>
      <pre style="background:#111114;border:1px solid #27272A;border-radius:8px;padding:12px;font-size:12px;color:#10B981;overflow:auto;">FRAMEFOUNDRY_LICENSE_KEY="${input.licenseKey}"</pre>
      <p style="color:#A1A1AA;font-size:13px;margin:20px 0 0;">
        Open the <a href="https://framefoundrypc.com/license" style="color:#F59E0B;">License Portal</a> for your copy-paste <code>components.json</code> and MCP config.
      </p>
      <p style="color:#71717A;font-size:12px;margin:16px 0 0;">Frame Foundry · Pacific Front Desk LLC · hello@framefoundrypc.com</p>
    </div>
  `;

  try {
    const response = await fetchImpl(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        reply_to: "hello@framefoundrypc.com",
        subject: `Your Frame Foundry ${tierLabel} License Key`,
        text,
        html
      })
    });

    const data = (await response.json().catch(() => ({}))) as {
      id?: string;
      message?: string;
    };

    if (!response.ok) {
      return {
        sent: false,
        error: data.message || `Resend returned HTTP ${response.status}`
      };
    }

    return { sent: true, id: data.id };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : "Failed to send email via Resend."
    };
  }
}
