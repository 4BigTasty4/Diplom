export function getBaseUrl(request) {
  if (process.env.PUBLIC_URL) {
    return process.env.PUBLIC_URL;
  }
  
  if (process.env.NEXT_PUBLIC_APP_URL) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }
  
  if (process.env.NEXT_PUBLIC_URL) {
    return process.env.NEXT_PUBLIC_URL;
  }
  
  const host = request?.headers?.get('host');
  const protocol = request?.headers?.get('x-forwarded-proto') || 'http';
  
  if (host) {
    return `${protocol}://${host}`;
  }
  
  return 'http://localhost:3001';
}

export function getFullUrl(baseUrl, path) {
  if (baseUrl.startsWith('http://') || baseUrl.startsWith('https://')) {
    return `${baseUrl}${path}`;
  }
  return `http://${baseUrl}${path}`;
}

