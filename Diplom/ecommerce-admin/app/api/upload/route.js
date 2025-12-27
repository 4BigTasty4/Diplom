import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import mime from 'mime-types';
import { NextResponse } from 'next/server';
import { isAdminRequest } from "@/app/api/auth/[...nextauth]/route";

const bucketName = 'eldaniz-next-ecommerce';

export async function POST(request) {
  try {
    await isAdminRequest();
    const formData = await request.formData();
    const files = formData.getAll('file');

    if (!process.env.S3_ACCESS_KEY || !process.env.S3_SECRET_ACCESS_KEY || !files.length) {
      return NextResponse.json({ 
        error: 'Upload configuration error',
      }, { status: 500 });
    }
    
    const client = new S3Client({ 
      region: 'eu-north-1',
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY.trim(),
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY.trim(),
      },
    });
    const links = [];
    for (const file of files) {
      const ext = file.name.split('.').pop();
      const newFilename = Date.now() + '.' + ext;
      const buffer = Buffer.from(await file.arrayBuffer());

      await client.send(new PutObjectCommand({
        Bucket: bucketName,
        Key: newFilename,
        Body: buffer,
        ACL: 'public-read',
        ContentType: mime.lookup(file.name) || 'application/octet-stream',    
      }));

      const link = `https://${bucketName}.s3.eu-north-1.amazonaws.com/${newFilename}`;
      links.push(link);
    }
    return NextResponse.json(links);
  } catch (error) {
    console.error('Upload failed:', error);
    return NextResponse.json({ 
      error: 'Upload failed', 
      details: error.message || 'Unknown error',
    }, { status: 500 });
  }
}
