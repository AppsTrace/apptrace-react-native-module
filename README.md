# Apptrace React Native

Apptrace 是一个移动应用推广追踪平台，支持免填写邀请码、安装渠道归因和推广效果统计，也可通过推广链接唤醒 App 并传递业务参数。[访问 Apptrace 官网](https://www.apptrace.cn/)

## 安装或升级

    npm install apptrace-react-native@2.0.1

插件通过 React Native autolinking 接入。Android 最低 API 23，从 Maven Central 解析 Apptrace SDK 1.2.2 及后续 1.2.x 补丁版本。宿主可重新解析依赖并构建来升级，发布构建建议锁定解析结果。iOS 使用随 npm 包分发的 Apptrace iOS SDK 1.2.2，插件最低要求 iOS 13。应用还需满足自身 React Native 版本的系统要求。

iOS 在应用的 ios 目录执行 bundle exec pod install，然后重新构建。如果旧版应用的 Podfile 单独声明了 ApptraceSDK，请先移除该声明，避免重复链接。插件安装不需要从 CocoaPods Trunk 下载 ApptraceSDK。

## 配置 Apptrace

### Android

在宿主应用的 AndroidManifest.xml 中，将下方配置加入 application 节点，并用 Apptrace 分配给 Android 应用的 AppKey 替换占位符。

    <meta-data
        android:name="cn.apptrace.APP_KEY"
        android:value="YOUR_APPTRACE_APP_KEY" />

测试 Scheme 唤醒时，在宿主 Activity 的 intent-filter 中填入实际 Scheme。公开示例可使用 YOUR_APPTRACE_SCHEME。

### iOS

在宿主应用的 Info.plist 中设置 cn.apptrace.appKey，值为 Apptrace 分配给 iOS 应用的 AppKey。测试 Universal Link 时，配置 Associated Domains，并在应用接收 Universal Link 的入口把 NSUserActivity 转给 ApptraceModule.handleUniversalLink。应用已有的链接路由也应继续处理。

## 获取安装和唤醒参数

    import Apptrace from 'apptrace-react-native';

    Apptrace.init();
    Apptrace.getInstall(result => {
      // 使用 result.code、result.msg 和 result.paramsData。
    });
    Apptrace.registerWakeUp(result => {
      // 处理推广链接唤醒携带的参数。
    });

页面销毁时可以调用 Apptrace.unRegisterWakeUp() 取消订阅。安装归因和唤醒建议使用已在 Apptrace 平台登记的应用在真机验证。[完整接入文档](https://www.apptrace.cn/docs/integration/rn)

## 运行 Android 示例

仓库中的 [example](example/) 是可运行的 React Native Android 示例。首次打开可检查页面和插件加载。要验证安装参数和 Scheme 唤醒，请按 [示例运行指南](example/README.md) 配置自己的 AppKey、包名和 Scheme。

    cd example
    npm install
    npm start

在另一个终端进入同一个 example 目录，连接设备或启动模拟器，然后运行：

    npm run android
