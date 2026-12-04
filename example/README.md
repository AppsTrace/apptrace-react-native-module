# Apptrace React Native Android 示例

示例使用 React Native 0.87.0 和 npm 发布的 apptrace-react-native 2.0.0。请准备 Node.js 22.11 或更高版本、JDK 17，以及 Android Studio 和 Android SDK。构建使用 Android SDK 36、Build Tools 36.0.0、NDK 28.2.13676358 和 CMake 3.22.1。测试设备需要 Android 7.0（API 24）或更高版本。

## 启动示例

从仓库根目录执行：

    cd example
    npm install
    npm start

启动 Android 模拟器或连接一台已开启 USB 调试的手机。保持 Metro 运行，在另一个终端进入 example 目录：

    npm run android

首页显示「Apptrace React Native 测试」和「获取安装参数」。如 Gradle 找不到 Android SDK，请在 Android Studio 打开 android 目录配置 SDK 路径，或设置 ANDROID_HOME。Android Studio 生成的 local.properties 只保存在本地。

## 验证 Apptrace 功能

1. 在 android/app/build.gradle 中把 applicationId 换成你在 Apptrace 平台登记的 Android 应用包名。
2. 在 android/app/src/main/AndroidManifest.xml 中，把 YOUR_APPTRACE_APP_KEY 换成该 Android 应用的 AppKey。测试 Scheme 唤醒时，把 YOUR_APPTRACE_SCHEME 换成平台上为该应用配置的 Scheme。
3. 重新运行 npm run android，然后点击「获取安装参数」，查看页面显示的 code、msg 和 paramsData。
4. 用 Apptrace 平台为该测试应用生成的链接唤醒已安装的示例，查看首页的唤醒参数。安装归因和链接唤醒建议在真机验证。

首次发布 2.0.0 之前，维护者可在 example 目录使用本地 npm pack 生成的安装包进行测试：

    npm install --no-save --package-lock=false /path/to/apptrace-react-native-2.0.0.tgz

提交前请将 Manifest 中的测试配置恢复为占位符。
