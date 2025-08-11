import { S3Client, PutObjectCommand, DeleteObjectCommand, ListObjectsV2Command } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// R2 configuration from environment variables
const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_BUCKET_NAME = process.env.R2_BUCKET_NAME || "wedding-photos";
const R2_PUBLIC_URL = process.env.R2_PUBLIC_URL || process.env.R2_CUSTOM_DOMAIN;

// Check if R2 is configured
export const isR2Configured = () => {
  return !!(R2_ACCOUNT_ID && R2_ACCESS_KEY_ID && R2_SECRET_ACCESS_KEY);
};

// Initialize S3 client for R2
const getR2Client = () => {
  if (!isR2Configured()) {
    throw new Error("R2 storage is not configured. Please set R2 environment variables.");
  }

  return new S3Client({
    region: "auto",
    endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: R2_ACCESS_KEY_ID!,
      secretAccessKey: R2_SECRET_ACCESS_KEY!,
    },
  });
};

// Upload file to R2
export const uploadToR2 = async (
  file: File | Buffer,
  key: string,
  contentType?: string
): Promise<string> => {
  const client = getR2Client();
  
  // Convert File to Buffer if needed
  let buffer: Buffer;
  if (file instanceof File) {
    const arrayBuffer = await file.arrayBuffer();
    buffer = Buffer.from(arrayBuffer);
    contentType = contentType || file.type;
  } else {
    buffer = file;
  }

  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
    Body: buffer,
    ContentType: contentType || "application/octet-stream",
    // Add cache control for better performance
    CacheControl: "public, max-age=31536000",
  });

  await client.send(command);

  // Return the public URL
  if (R2_PUBLIC_URL) {
    return `${R2_PUBLIC_URL}/${key}`;
  }
  
  // Fallback to R2 public URL pattern
  return `https://${R2_BUCKET_NAME}.${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${key}`;
};

// Delete file from R2
export const deleteFromR2 = async (key: string): Promise<void> => {
  const client = getR2Client();
  
  const command = new DeleteObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
  });

  await client.send(command);
};

// List files in R2 bucket
export const listR2Files = async (prefix?: string): Promise<string[]> => {
  const client = getR2Client();
  
  const command = new ListObjectsV2Command({
    Bucket: R2_BUCKET_NAME,
    Prefix: prefix,
    MaxKeys: 1000,
  });

  const response = await client.send(command);
  
  if (!response.Contents) {
    return [];
  }

  return response.Contents.map(obj => {
    const key = obj.Key!;
    if (R2_PUBLIC_URL) {
      return `${R2_PUBLIC_URL}/${key}`;
    }
    return `https://${R2_BUCKET_NAME}.${R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${key}`;
  });
};

// Generate a unique filename
export const generateUniqueFilename = (originalName: string): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 9);
  const extension = originalName.split('.').pop();
  const nameWithoutExt = originalName.split('.').slice(0, -1).join('.');
  const cleanName = nameWithoutExt.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
  
  return `wedding/${timestamp}-${random}-${cleanName}.${extension}`;
};

// Get presigned upload URL (for direct browser uploads)
export const getPresignedUploadUrl = async (
  key: string,
  contentType: string,
  expiresIn: number = 3600
): Promise<string> => {
  const client = getR2Client();
  
  const command = new PutObjectCommand({
    Bucket: R2_BUCKET_NAME,
    Key: key,
    ContentType: contentType,
  });

  return await getSignedUrl(client, command, { expiresIn });
};

// Extract key from R2 URL
export const extractKeyFromUrl = (url: string): string | null => {
  if (!url) return null;
  
  // Handle various URL formats
  const patterns = [
    new RegExp(`${R2_PUBLIC_URL}/(.+)$`),
    new RegExp(`${R2_BUCKET_NAME}\\..*\\.r2\\.cloudflarestorage\\.com/(.+)$`),
    new RegExp(`/wedding/(.+)$`), // Direct key pattern
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match) {
      return match[1];
    }
  }

  // If URL contains /wedding/, extract everything after it
  const weddingIndex = url.indexOf('/wedding/');
  if (weddingIndex !== -1) {
    return url.substring(weddingIndex + 1);
  }

  return null;
};