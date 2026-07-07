import { JWT } from "npm:google-auth-library@9";

const SCOPES = ["https://www.googleapis.com/auth/firebase.messaging"];

Deno.serve(async (req) => {
 try {
   const payload = await req.json();
   const record = payload.record;
   if (!record?.to_token) return new Response("missing to_token", { status: 400 });

   const sa = JSON.parse(Deno.env.get("FCM_SERVICE_ACCOUNT")!);
   const jwt = new JWT({ email: sa.client_email, key: sa.private_key, scopes: SCOPES });
   const { access_token } = await jwt.authorize();

   const amount = Number(record.amount).toLocaleString("vi-VN");

   // ===== TODO 1: điền URL endpoint FCM HTTP v1 =====
   const res = await fetch(
     `https://fcm.googleapis.com/v1/projects/${sa.project_id}/messages:send`,
     {
       method: "POST",
       headers: {
         Authorization: `Bearer ${access_token}`,
         "Content-Type": "application/json",
       },
       // ===== TODO 2: điền body 'message' gồm token + notification =====
       body: JSON.stringify({
         message: {
            token: record.to_token,
            notification: {
              title: "Biến động số dư",
              body: `+${amount}đ từ ${record.from_name}`
            },
            android: {
              notification: {
                color: "#FF9800"
              }
            }
         },
       }),
     },
   );

   const text = await res.text();
   console.log("FCM response:", res.status, text);
   return new Response(JSON.stringify({ fcmStatus: res.status }),
     { headers: { "Content-Type": "application/json" } }
   );
 } catch (e) {
   console.error(e);
   return new Response(String(e), { status: 500 });
 }
});