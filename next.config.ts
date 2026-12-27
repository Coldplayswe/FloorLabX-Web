import type { NextConfig } from 'next';

const origin = 'https://app.floorlabx.com';
const config: NextConfig = {
  async rewrites() {
    return [
      ...['login','dashboard','admin'].map(path => ({
        source: '/' + path, destination: origin + '/portal',
      })),
      { source: '/egenvurdering', destination: origin + '/egenvurdering' },
      { source: '/flx/_next/static/:path*', destination: origin + '/_next/static/:path*' },
      { source: '/api/exercises/extract', destination: origin + '/api/exercises/extract' },
    ];
  },
  async headers() {
    return ['login','dashboard','admin','egenvurdering'].map(path=>({
      source: '/'+path,
      headers: [{key:'X-Robots-Tag',value:'noindex'}, {key:'Referrer-Policy',value:'no-referrer'}],
    }));
  },
};
export default config;
