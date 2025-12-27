const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '*.s3.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'eldaniz-next-ecommerce.s3.amazonaws.com',
      },
    ],
  },
};

export default nextConfig;
