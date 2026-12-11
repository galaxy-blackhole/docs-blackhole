import { defineConfig } from 'vitepress';

/** Production host: the Vercel project tracks this repository's `main` branch. */
const SITE_URL = 'https://galaxy-blackhole.vercel.app/';

const en = {
  label: 'English',
  lang: 'en',
  title: 'Galaxy Blackhole',
  description:
    'Galaxy Blackhole documentation: the agent harness, the blackhole CLI, the model layer, the plugin system and the desktop app.',
};

const vi = {
  label: 'Tiếng Việt',
  lang: 'vi',
  link: '/vi/',
  title: 'Galaxy Blackhole',
  description:
    'Tài liệu Galaxy Blackhole: harness agent, CLI blackhole, tầng model, hệ thống plugin và ứng dụng desktop.',
  themeConfig: {
    nav: [
      { text: 'Nhập môn', link: '/vi/guide/introduction' },
      { text: 'CLI', link: '/vi/cli/' },
      { text: 'Model', link: '/vi/models/' },
      { text: 'Plugin', link: '/vi/plugins/' },
      { text: 'Cài đặt', link: '/vi/settings/' },
      { text: 'Tham chiếu', link: '/vi/reference/release-policy' },
    ],
      sidebar: {
      '/vi/guide/': [
        {
          text: 'Bắt đầu',
          items: [
            { text: 'Galaxy Blackhole là gì', link: '/vi/guide/introduction' },
            { text: 'Cài đặt', link: '/vi/guide/install' },
            { text: 'Lần chạy đầu tiên', link: '/vi/guide/first-run' },
            { text: 'Kiến trúc', link: '/vi/guide/architecture' },
          ],
        },
        {
          text: 'Hằng ngày',
          items: [
            { text: 'Session và workspace', link: '/vi/guide/sessions' },
            { text: 'Giao diện terminal', link: '/vi/guide/tui' },
            { text: 'Skill và bộ nhớ', link: '/vi/guide/skills-memory' },
            { text: 'Xử lý sự cố', link: '/vi/guide/troubleshooting' },
          ],
        },
      ],
      '/vi/cli/': [
        {
          text: 'Tham chiếu lệnh',
          items: [
            { text: 'Tổng quan', link: '/vi/cli/' },
            { text: 'Lệnh blackhole', link: '/vi/cli/commands' },
            { text: 'Launcher gbh', link: '/vi/cli/launcher' },
            { text: 'Biến môi trường', link: '/vi/cli/environment' },
            { text: 'MCP server', link: '/vi/cli/mcp' },
          ],
        },
      ],
      '/vi/models/': [
        {
          text: 'Model và provider',
          items: [
            { text: 'Model cắm vào hệ thống thế nào', link: '/vi/models/' },
            { text: 'Blackhole Auto', link: '/vi/models/blackhole-auto' },
            { text: 'Thêm provider khác', link: '/vi/models/providers' },
            { text: 'API key', link: '/vi/models/keys' },
          ],
        },
      ],
      '/vi/plugins/': [
        {
          text: 'Plugin',
          items: [
            { text: 'Cách ghép cấu hình', link: '/vi/plugins/' },
            { text: 'Bundle chính thức', link: '/vi/plugins/bundles' },
            { text: 'Bảng công tắc bundle', link: '/vi/plugins/switchboard' },
            { text: 'Cài plugin bên thứ ba', link: '/vi/plugins/discover' },
            { text: 'Viết plugin', link: '/vi/plugins/authoring' },
          ],
        },
      ],
      '/vi/settings/': [
        {
          text: 'Cài đặt',
          items: [
            { text: 'Tổng quan', link: '/vi/settings/' },
            { text: 'Chung', link: '/vi/settings/general' },
            { text: 'Model', link: '/vi/settings/models' },
            { text: 'Plugin', link: '/vi/settings/plugins' },
            { text: 'Preset agent', link: '/vi/settings/presets' },
            { text: 'Thông tin', link: '/vi/settings/about' },
          ],
        },
      ],
      '/vi/reference/': [
        {
          text: 'Tham chiếu',
          items: [
            { text: 'Chính sách release', link: '/vi/reference/release-policy' },
            { text: 'Nhật ký lỗi', link: '/vi/reference/failure-journal' },
            { text: 'Changelog', link: '/vi/reference/changelogs' },
          ],
        },
      ],
    },
    outline: { label: 'Trong trang', level: [2, 3] },
    docFooter: { prev: 'Trước', next: 'Sau' },
    darkModeSwitchLabel: 'Giao diện',
    sidebarMenuLabel: 'Mục lục',
    returnToTopLabel: 'Về đầu trang',
    lastUpdatedText: 'Cập nhật',
  },
};

export default defineConfig({
  cleanUrls: true,
  lastUpdated: true,
  // The repository README documents the docs site itself; it is not a published page.
  srcExclude: ['README.md'],
  locales: { root: en, vi },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#0b0a14' }],
  ],
  sitemap: { hostname: SITE_URL },
  transformHead({ pageData }) {
    // Every page exists in both locales, so advertise the pair explicitly.
    const relative = pageData.relativePath.replace(/(?:index)?\.md$/, '');
    const shared = relative.replace(/^vi\//, '');
    const english = new URL(shared, SITE_URL).href;
    const vietnamese = new URL(`vi/${shared}`, SITE_URL).href;
    return [
      ['link', { rel: 'alternate', hreflang: 'en', href: english }],
      ['link', { rel: 'alternate', hreflang: 'vi', href: vietnamese }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: english }],
    ];
  },
  themeConfig: {
    logo: '/logo.svg',
    editLink: {
      pattern: 'https://github.com/galaxy-blackhole/docs-blackhole/edit/main/:path',
      text: 'Edit this page on GitHub',
    },
    nav: [
      { text: 'Guide', link: '/guide/introduction' },
      { text: 'CLI', link: '/cli/' },
      { text: 'Models', link: '/models/' },
      { text: 'Plugins', link: '/plugins/' },
      { text: 'Settings', link: '/settings/' },
      { text: 'Reference', link: '/reference/release-policy' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Getting started',
          items: [
            { text: 'What Galaxy Blackhole is', link: '/guide/introduction' },
            { text: 'Install', link: '/guide/install' },
            { text: 'First run', link: '/guide/first-run' },
            { text: 'Architecture', link: '/guide/architecture' },
          ],
        },
        {
          text: 'Every day',
          items: [
            { text: 'Sessions and workspaces', link: '/guide/sessions' },
            { text: 'Terminal UI', link: '/guide/tui' },
            { text: 'Skills and memory', link: '/guide/skills-memory' },
            { text: 'Troubleshooting', link: '/guide/troubleshooting' },
          ],
        },
      ],
      '/cli/': [
        {
          text: 'Command reference',
          items: [
            { text: 'Overview', link: '/cli/' },
            { text: 'blackhole commands', link: '/cli/commands' },
            { text: 'gbh launcher', link: '/cli/launcher' },
            { text: 'Environment variables', link: '/cli/environment' },
            { text: 'MCP servers', link: '/cli/mcp' },
          ],
        },
      ],
      '/models/': [
        {
          text: 'Models and providers',
          items: [
            { text: 'How models plug in', link: '/models/' },
            { text: 'Blackhole Auto', link: '/models/blackhole-auto' },
            { text: 'Add another provider', link: '/models/providers' },
            { text: 'API keys', link: '/models/keys' },
          ],
        },
      ],
      '/plugins/': [
        {
          text: 'Plugins',
          items: [
            { text: 'How composition works', link: '/plugins/' },
            { text: 'Official bundles', link: '/plugins/bundles' },
            { text: 'The bundle switchboard', link: '/plugins/switchboard' },
            { text: 'Install third-party plugins', link: '/plugins/discover' },
            { text: 'Write a plugin', link: '/plugins/authoring' },
          ],
        },
      ],
      '/settings/': [
        {
          text: 'Settings',
          items: [
            { text: 'Overview', link: '/settings/' },
            { text: 'General', link: '/settings/general' },
            { text: 'Models', link: '/settings/models' },
            { text: 'Plugins', link: '/settings/plugins' },
            { text: 'Agent presets', link: '/settings/presets' },
            { text: 'About', link: '/settings/about' },
          ],
        },
      ],
      '/reference/': [
        {
          text: 'Reference',
          items: [
            { text: 'Release policy', link: '/reference/release-policy' },
            { text: 'Failure journal', link: '/reference/failure-journal' },
            { text: 'Changelogs', link: '/reference/changelogs' },
          ],
        },
      ],
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/galaxy-blackhole' }],
    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 Galaxy Blackhole',
    },
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    docFooter: { prev: 'Previous', next: 'Next' },
  },
});
