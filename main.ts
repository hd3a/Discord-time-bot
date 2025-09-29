import { serve } from "https://deno.land/std@0.203.0/http/server.ts";

const DISCORD_TOKEN = Deno.env.get("DISCORD_TOKEN")!;
const CLIENT_ID = Deno.env.get("CLIENT_ID")!;

// Discord Interaction Types
const PING = 1;
const APPLICATION_COMMAND = 2;
const CHANNEL_MESSAGE_WITH_SOURCE = 4;

serve(async (req) => {
  const body = await req.json();

  // PING確認
  if (body.type === PING) {
    return new Response(JSON.stringify({ type: 1 }), { headers: { "Content-Type": "application/json" } });
  }

  // /time コマンド
  if (body.type === APPLICATION_COMMAND && body.data.name === "time") {
    const now = new Date();
    const message = `${now.getHours()}時です`;

    return new Response(JSON.stringify({
      type: CHANNEL_MESSAGE_WITH_SOURCE,
      data: { content: message }
    }), { headers: { "Content-Type": "application/json" } });
  }

  return new Response("ok");
});
