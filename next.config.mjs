/** @type {import('next').NextConfig} */
export default {
  outputFileTracingIncludes: { '/api/baixar/[id]': ['./arquivos/**'] },
  images: { unoptimized: true },
};
