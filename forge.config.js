const { FusesPlugin } = require('@electron-forge/plugin-fuses');
const { FuseV1Options, FuseVersion } = require('@electron/fuses');

module.exports = {
  packagerConfig: {
    asar: true,
    download: {
      mirrorOptions: {
        mirror: 'https://npmmirror.com/mirrors/electron/',
      },
    },
  },
  rebuildConfig: {},
  makers: [
    // --- 新增的 DMG Maker ---
    {
      name: '@electron-forge/maker-dmg',
      config: {
        // DMG 窗口的背景图片 (可选)
        // background: './assets/dmg-background.png', // 你需要自己创建这张图片
        // DMG 卷的图标 (可选)
        // icon: './assets/app-icon.icns', // 你需要自己创建这个 .icns 图标文件
        // DMG 窗口的尺寸 (可选)
        // window: {
        //   size: {
        //     width: 600,
        //     height: 400
        //   }
        // },
        // DMG 的内容布局
        // contents: (opts) => [
        //   {
        //     x: 450,
        //     y: 250,
        //     type: 'link', // 创建一个指向 Applications 文件夹的快捷方式
        //     path: '/Applications',
        //   },
        //   {
        //     x: 150,
        //     y: 250,
        //     type: 'file', // 把你的 .app 文件放在这里
        //     path: opts.appPath,
        //   },
        // ],
      },
    },
    {
      name: '@electron-forge/maker-squirrel',
      config: {},
    },
    {
      name: '@electron-forge/maker-zip',
      platforms: ['darwin'],
    },
    {
      name: '@electron-forge/maker-deb',
      config: {},
    },
    {
      name: '@electron-forge/maker-rpm',
      config: {},
    },
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {},
    },
    // Fuses are used to enable/disable various Electron functionality
    // at package time, before code signing the application
    new FusesPlugin({
      version: FuseVersion.V1,
      [FuseV1Options.RunAsNode]: false,
      [FuseV1Options.EnableCookieEncryption]: true,
      [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
      [FuseV1Options.EnableNodeCliInspectArguments]: false,
      [FuseV1Options.EnableEmbeddedAsarIntegrityValidation]: true,
      [FuseV1Options.OnlyLoadAppFromAsar]: true,
    }),
  ],
};
