
const { Pool } = require("pg");
const crypto = require("crypto");

const pool =
  globalThis.__featureRequestPool ||
  new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
    max: 3,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 10000,
  });

globalThis.__featureRequestPool = pool;

const MAX_REQUESTS = 5;
const RATE_WINDOW_HOURS = 1;

function hash(value) {
  return crypto
    .createHmac("sha256", process.env.RATE_LIMIT_SECRET)
    .update(value)
    .digest("hex");
}

function getValue(body, camel, snake) {
  return body[camel] ?? body[snake] ?? "";
}

function send(res, status, data) {
  return res.status(status).json(data);
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return send(res, 405, {
      success: false,
      message: "Method not allowed.",
    });
  }

  if (!process.env.DATABASE_URL || !process.env.RATE_LIMIT_SECRET) {
    console.error("Feature request configuration is missing.");
    return send(res, 500, {
      success: false,
      message: "Server configuration error.",
    });
  }

  try {
    const body =
      typeof req.body === "string"
        ? JSON.parse(req.body)
        : req.body || {};

    const fullName = String(
      getValue(body, "fullName", "full_name")
    ).trim();

    const email = String(body.email || "").trim().toLowerCase();

    const role = String(body.role || "").trim();

    const businessName = String(
      getValue(body, "businessName", "business_name")
    ).trim();

    const website = String(
      getValue(body, "websiteUrl", "website_url") ||
      body.website ||
      ""
    ).trim();

    const businessType = String(
      getValue(body, "businessType", "business_type")
    ).trim();

    const requestedFeatures =
      getValue(body, "requestedFeatures", "requested_features");

    const usageType = String(
      getValue(body, "usageType", "usage_type")
    ).trim();

    const featureDescription = String(
      getValue(body, "featureDescription", "feature_description")
    ).trim();

    const additionalSuggestions = String(
      getValue(
        body,
        "additionalSuggestions",
        "additional_suggestions"
      )
    ).trim();

    const consent = body.consent;

    // Validate required fields.
    if (
      !fullName ||
      !email ||
      !role ||
      !businessType ||
      !usageType ||
      !featureDescription ||
      !Array.isArray(requestedFeatures) ||
      requestedFeatures.length === 0 ||
      consent !== true
    ) {
      return send(res, 400, {
        success: false,
        message: "Please complete all required fields.",
      });
    }

    if (
      fullName.length > 100 ||
      email.length > 254 ||
      role.length > 60 ||
      businessName.length > 120 ||
      website.length > 2048 ||
      businessType.length > 60 ||
      usageType.length > 80 ||
      requestedFeatures.length > 30 ||
      featureDescription.length > 10000 ||
      additionalSuggestions.length > 5000
    ) {
      return send(res, 400, {
        success: false,
        message: "One or more fields exceed the allowed length.",
      });
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      return send(res, 400, {
        success: false,
        message: "Please enter a valid email address.",
      });
    }

    if (website) {
      try {
        const parsedUrl = new URL(website);

        if (!["http:", "https:"].includes(parsedUrl.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        return send(res, 400, {
          success: false,
          message: "Please enter a valid website URL.",
        });
      }
    }

    const cleanFeatures = requestedFeatures
      .map((feature) => String(feature).trim())
      .filter(Boolean);

    if (
      cleanFeatures.length === 0 ||
      cleanFeatures.some((feature) => feature.length > 100)
    ) {
      return send(res, 400, {
        success: false,
        message: "Please check your selected features.",
      });
    }

    // Hash the visitor IP instead of storing it.
    const forwardedFor = req.headers["x-forwarded-for"];

    const clientIp = (
      typeof forwardedFor === "string"
        ? forwardedFor.split(",")[0]
        : "unknown"
    ).trim();

    const clientHash = hash(clientIp);

    // Rate limiting: maximum 5 submissions per hour.
    const rateLimitResult = await pool.query(
      `
      INSERT INTO public.feature_request_rate_limits
        (client_hash, window_start, count)
      VALUES ($1, NOW(), 1)
      ON CONFLICT (client_hash)
      DO UPDATE SET
        count = CASE
          WHEN public.feature_request_rate_limits.window_start
            < NOW() - ($2 * INTERVAL '1 hour')
          THEN 1
          ELSE public.feature_request_rate_limits.count + 1
        END,
        window_start = CASE
          WHEN public.feature_request_rate_limits.window_start
            < NOW() - ($2 * INTERVAL '1 hour')
          THEN NOW()
          ELSE public.feature_request_rate_limits.window_start
        END
      RETURNING count
      `,
      [clientHash, RATE_WINDOW_HOURS]
    );

    if (rateLimitResult.rows[0].count > MAX_REQUESTS) {
      return send(res, 429, {
        success: false,
        message: "Too many requests. Please try again later.",
      });
    }

    // Create a request fingerprint.
    const requestData = JSON.stringify({
      fullName,
      email,
      requestedFeatures: cleanFeatures,
      featureDescription,
    });

    const requestHash = hash(requestData);

    // Save the feature request.
    const result = await pool.query(
      `
      INSERT INTO public.feature_requests (
        id,
        full_name,
        email,
        role,
        business_name,
        website,
        business_type,
        requested_features,
        usage_type,
        feature_description,
        additional_suggestions,
        consent,
        request_hash
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7,
        $8, $9, $10, $11, $12, $13
      )
      RETURNING id, created_at
      `,
      [
        crypto.randomUUID(),
        fullName,
        email,
        role,
        businessName || null,
        website || null,
        businessType,
        cleanFeatures,
        usageType,
        featureDescription,
        additionalSuggestions || null,
        true,
        requestHash,
      ]
    );

    console.log("Feature request saved:", result.rows[0].id);

    return send(res, 201, {
      success: true,
      message: "Your feature request has been submitted successfully.",
    });
  } catch (error) {
    // Keep sensitive database details out of the browser response.
    console.error("Feature request storage failed:", {
      message: error.message,
      code: error.code,
    });

    return send(res, 500, {
      success: false,
      message: "We could not save your request. Please try again later.",
    });
  }
};
