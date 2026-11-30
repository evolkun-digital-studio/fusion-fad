import "server-only";

import { S3Client } from "@aws-sdk/client-s3";

let client: S3Client | null = null;

export function getR2() {
  const accountId = process.env.R2_ACCOUNT_ID;
  const accessKeyId = process.env.R2_ACCESS_KEY_ID;
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
  if (!accountId || !accessKeyId || !secretAccessKey) throw new Error("Cloudflare R2 is not configured.");

  client ??= new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId, secretAccessKey },
  });
  return client;
}

export function r2Bucket() {
  if (!process.env.R2_BUCKET) throw new Error("R2_BUCKET is not configured.");
  return process.env.R2_BUCKET;
}

export function publicR2Url(key: string) {
  const base = process.env.R2_PUBLIC_BASE_URL?.replace(/\/$/, "");
  if (!base) throw new Error("R2_PUBLIC_BASE_URL is not configured.");
  return `${base}/${key.split("/").map(encodeURIComponent).join("/")}`;
}

