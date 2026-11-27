/*
 * 留留鸟宣传页 · 站点配置
 * 上线前只需要改这个文件。留空（''）的字段会在页面上显示为「待填」占位。
 */
window.SITE_CONFIG = {
  // 来自 pubspec.yaml 的 version: 1.0.0+1（发版时同步修改）
  version: '1.0.0',

  android: {
    // 【待填】APK 下载直链，例如 'https://example.com/downloads/liuliuniao-1.0.0.apk'
    downloadUrl: '',
    // 【待填】安装包大小，例如 '24.2 MB'
    fileSize: '',
    // 【待确认】最低系统版本。Flutter 默认 minSdk 24 对应 Android 7.0，
    // 请以实际打包使用的 Flutter SDK / build.gradle.kts 为准。
    minOS: 'Android 7.0 及以上',
    // 【待填】安装包架构，例如 'universal' 或 'arm64-v8a'
    abi: '',
    // 【待填】下载二维码图片（建议放到 website/assets/ 下），例如 'assets/qr-android.png'
    qrImage: '',
  },

  ios: {
    // 【待填】「想要 iOS 版」按钮的跳转地址（问卷、邮件 mailto: 或社群链接）
    notifyUrl: '',
  },
};
