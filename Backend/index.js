const express = require("express");
const cors = require("cors");
const twilio = require("twilio");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Restrict CORS when ALLOWED_ORIGIN is configured (comma-separated URLs)
const allowedOrigins = process.env.ALLOWED_ORIGIN
  ? process.env.ALLOWED_ORIGIN.split(",").map((origin) => origin.trim()).filter(Boolean)
  : null;

app.use(
  cors(
    allowedOrigins && allowedOrigins.length > 0
      ? { origin: allowedOrigins }
      : undefined
  )
);
app.use(express.json({ limit: "16kb" }));

const PHONE_REGEX = /^\+?[0-9\s\-()]{7,20}$/;

function getTwilioClient() {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN } = process.env;
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN) {
    return null;
  }
  return twilio(TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN);
}

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

app.post("/send-sms", async (req, res) => {
  const rawName = typeof req.body?.name === "string" ? req.body.name.trim() : "";
  const rawBrand = typeof req.body?.brand === "string" ? req.body.brand.trim() : "";
  const rawPhone = typeof req.body?.phone === "string" ? req.body.phone.trim() : "";
  const rawPrice = typeof req.body?.price === "string" ? req.body.price.trim() : "";

  if (!rawName || !rawPhone || !rawPrice) {
    return res.status(400).json({
      success: false,
      error: "Name, phone number, and price range are required.",
    });
  }

  if (
    rawName.length > 100 ||
    rawBrand.length > 100 ||
    rawPrice.length > 60 ||
    !PHONE_REGEX.test(rawPhone)
  ) {
    return res.status(400).json({
      success: false,
      error: "Please provide valid contact details.",
    });
  }

  const client = getTwilioClient();
  const fromNumber = process.env.TWILIO_PHONE;
  const recipients = [
    process.env.MY_PHONE1,
    process.env.MY_PHONE2,
    process.env.MY_PHONE3,
    process.env.MY_PHONE4,
  ].filter(Boolean);

  if (!client || !fromNumber || recipients.length === 0) {
    console.error("Missing Twilio configuration environment variables.");
    return res.status(500).json({
      success: false,
      error: "Messaging service is not configured.",
    });
  }

  const brand = rawBrand || "Any";
  const fullMessage = `New Contact Submission:\n\nName: ${rawName}\nBrand: ${brand}\nPhone: ${rawPhone}\nPrice Range: ${rawPrice}`;

  try {
    const results = await Promise.all(
      recipients.map((number) =>
        client.messages.create({
          body: fullMessage,
          from: fromNumber,
          to: number,
        })
      )
    );

    console.log(
      "SMS sent:",
      results.map((r) => r.sid)
    );
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error("Failed to send SMS:", error.message);
    return res.status(500).json({
      success: false,
      error: "Failed to send SMS. Please try again later.",
    });
  }
});

if (require.main === module) {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
