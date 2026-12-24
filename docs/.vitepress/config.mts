import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'SarTun',
  description: 'Open-source modern VPN ecosystem — QUIC/TLS 1.3 protocol, self-hosted web control panel, and native clients for Windows, macOS, Android, and iOS.',
  lang: 'en-US',
  cleanUrls: true,
  lastUpdated: true,
  appearance: 'dark',
  sitemap: {
    hostname: 'https://sartun-vpn.github.io',
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0B0F1A' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'SarTun' }],
    ['meta', { property: 'og:title', content: 'SarTun — Open-Source VPN Ecosystem' }],
    ['meta', { property: 'og:description', content: 'QUIC/TLS 1.3 stealth tunnel protocol, self-hosted web control panel, and native clients for Windows, macOS, Android, and iOS.' }],
    ['meta', { property: 'og:url', content: 'https://sartun-vpn.github.io/' }],
    ['meta', { property: 'og:image', content: 'https://sartun-vpn.github.io/og-image.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: 'SarTun — Open-Source VPN Ecosystem' }],
    ['meta', { name: 'twitter:description', content: 'QUIC/TLS 1.3 tunnel protocol, self-hosted control panel, and native cross-platform VPN clients.' }],
    ['meta', { name: 'twitter:image', content: 'https://sartun-vpn.github.io/og-image.png' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'SarTun',
        applicationCategory: 'SecurityApplication',
        operatingSystem: 'Linux, Windows, macOS, Android, iOS',
        url: 'https://sartun-vpn.github.io/',
        description: 'Open-source VPN ecosystem combining the SARTUN QUIC/TLS 1.3 protocol, st-panel self-hosted control panel, and native clients for Windows, macOS, Android, and iOS.',
        license: 'https://opensource.org/licenses/MIT',
        codeRepository: 'https://github.com/sartun-vpn',
      }),
    ],
  ],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'SarTun',
    search: {
      provider: 'local',
    },
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Protocol', link: '/protocol/' },
      { text: 'Panel', link: '/panel/' },
      { text: 'Clients', link: '/clients/' },
      { text: 'Contributing', link: '/contributing/' },
      {
        text: 'Releases',
        items: [
          { text: 'SARTUN Protocol (v0.3.0)', link: 'https://github.com/sartun-vpn/sartun/releases/latest' },
          { text: 'st-panel (26.12.24)', link: 'https://github.com/sartun-vpn/st-panel/releases/latest' },
          { text: 'Windows Client (v2.0.0)', link: 'https://github.com/sartun-vpn/st-client-windows/releases/latest' },
          { text: 'macOS Client (v2.0.0)', link: 'https://github.com/sartun-vpn/st-client-macos/releases/latest' },
          { text: 'Android Client (v2.0.0)', link: 'https://github.com/sartun-vpn/st-client-android/releases/latest' },
          { text: 'iOS Client (v2.0.0)', link: 'https://github.com/sartun-vpn/st-client-ios/releases/latest' },
          { text: 'Shared Core (v2.0.0)', link: 'https://github.com/sartun-vpn/st-client-shared/releases/latest' },
        ],
      },
    ],
    sidebar: [
      {
        text: 'Guide',
        items: [
          { text: 'Getting Started', link: '/guide/getting-started' },
          { text: 'Architecture', link: '/guide/architecture' },
          { text: 'Security Model', link: '/guide/security' },
        ],
      },
      {
        text: 'SARTUN Protocol',
        items: [
          { text: 'Overview', link: '/protocol/' },
          { text: 'Wire Specification (v0.2)', link: '/protocol/specification' },
          { text: 'CLI & Deployment Guide', link: '/protocol/cli-guide' },
          { text: 'Comparison & Roadmap', link: '/protocol/comparison-roadmap' },
        ],
      },
      {
        text: 'Control Panel (st-panel)',
        items: [
          { text: 'Overview', link: '/panel/' },
          { text: 'Installation', link: '/panel/installation' },
          { text: 'Operations & Routing', link: '/panel/operations' },
          { text: 'Go Server Panel', link: '/panel/go-server-panel' },
          { text: 'API & Security Reference', link: '/panel/api-reference' },
        ],
      },
      {
        text: 'Native Clients',
        items: [
          { text: 'Client Matrix', link: '/clients/' },
          { text: 'Windows (WPF)', link: '/clients/windows' },
          { text: 'macOS (Avalonia)', link: '/clients/macos' },
          { text: 'Android (VpnService)', link: '/clients/android' },
          { text: 'iOS (NetworkExtension)', link: '/clients/ios' },
          { text: 'Shared Core (.NET 10)', link: '/clients/shared-core' },
        ],
      },
      {
        text: 'Community',
        items: [
          { text: 'Contributing & Builds', link: '/contributing/' },
        ],
      },
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/sartun-vpn' },
    ],
    editLink: {
      pattern: 'https://github.com/sartun-vpn/sartun-vpn.github.io/edit/main/docs/:path',
      text: 'Edit this page on GitHub',
    },
    footer: {
      message: 'Released under the MIT License (clients & protocol) and Apache-2.0 (st-panel & TrustTunnel engine).',
      copyright: 'Copyright © 2026 SarTun Contributors',
    },
  },
})
