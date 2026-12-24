// src/data/storage.js
import { AwsClient } from "aws4fetch";

const client = (env) => new AwsClient({
  accessKeyId: env.B2_KEY_ID,
  secretAccessKey: env.B2_APPLICATION_KEY,
  service: "s3",
  region: env.B2_REGION,
  retries: 0
});

function encodeKey(key) {
  if (key.includes('..')) throw new Error('Invalid object key');
  return key.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/');
}

export async function generateUploadUrl(
  env,
  {
    key,
    contentType,
    expiresIn = 900
  }
) {
  if (!key || key.startsWith("/")) {
    throw new Error("A valid object key is required");
  }

  if (!contentType) {
    throw new Error("Content type is required");
  }

  if (
    !Number.isInteger(expiresIn) ||
    expiresIn < 1 ||
    expiresIn > 604800
  ) {
    throw new Error("Invalid URL expiration");
  }

  const endpoint = env.B2_ENDPOINT.replace(/\/$/, "");

  const url = new URL(
    `${endpoint}/${env.B2_BUCKET_NAME}/${encodeKey(key)}`
  );

  url.searchParams.set("X-Amz-Expires", expiresIn);

  const signedRequest = await client(env).sign(
    new Request(url, {
      method: "PUT",
      headers: {
        "Content-Type": contentType
      }
    }),
    {
      aws: {
        signQuery: true,
        allHeaders: false
      }
    }
  );

  return signedRequest.url.toString();
}

export async function generateDownloadUrl(
  env,
  {
    key,
    expiresIn = 3600,
    fileName,
    contentType
  }
) {
  if (!key) throw new Error("A valid object key is required");

  if (
    !Number.isInteger(expiresIn) ||
    expiresIn < 1 ||
    expiresIn > 604800
  ) {
    throw new Error("Invalid URL expiration");
  }

  const endpoint = env.B2_ENDPOINT.replace(/\/$/, "");
  const url = new URL(
    `${endpoint}/${env.B2_BUCKET_NAME}/${encodeKey(key)}`
  );

  url.searchParams.set("X-Amz-Expires", expiresIn);

  // Optional — makes the browser save with the original filename
  // instead of the UUID-prefixed key.
  if (fileName) {
    url.searchParams.set(
      "response-content-disposition",
      `attachment; filename="${fileName.replace(/"/g, "")}"`
    );
  }
  if (contentType) {
    url.searchParams.set("response-content-type", contentType);
  }

  const signedRequest = await client(env).sign(
    new Request(url, { method: "GET" }),
    {
      aws: {
        signQuery: true,
        allHeaders: true
      }
    }
  );

  return signedRequest.url.toString();
}