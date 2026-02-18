import {
  API_KEY,
  API_URL,
  AVATAR_ID,
  IS_SANDBOX,
  hasLiveAvatarApiKey,
} from "../secrets";

export async function POST() {
  let session_token = "";
  let session_id = "";
  if (!hasLiveAvatarApiKey) {
    return new Response(
      JSON.stringify({
        error: "Missing LIVEAVATAR_API_KEY in apps/demo/.env.local",
      }),
      { status: 500 },
    );
  }

  try {
    const res = await fetch(`${API_URL}/v1/sessions/token`, {
      method: "POST",
      headers: {
        "X-API-KEY": API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        mode: "LITE",
        avatar_id: AVATAR_ID,
        is_sandbox: IS_SANDBOX,
      }),
    });
    if (!res.ok) {
      const resp = await res.json().catch(() => null);
      if (resp?.error || resp?.data) {
        const errorMessage =
          resp?.data?.[0]?.message ??
          resp?.error ??
          "Failed to retrieve session token";
        return new Response(JSON.stringify({ error: errorMessage }), {
          status: res.status,
        });
      }

      return new Response(
        JSON.stringify({ error: "Failed to retrieve session token" }),
        {
          status: res.status,
        },
      );
    }
    const data = await res.json();
    console.log(data);

    session_token = data.data.session_token;
    session_id = data.data.session_id;
  } catch (error: unknown) {
    return new Response(JSON.stringify({ error: (error as Error).message }), {
      status: 500,
    });
  }

  if (!session_token) {
    return new Response(
      JSON.stringify({ error: "Failed to retrieve session token" }),
      {
        status: 500,
      },
    );
  }
  return new Response(JSON.stringify({ session_token, session_id }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
