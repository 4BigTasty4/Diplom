const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "eldaniz-next-ecommerce.s3.eu-north-1.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
