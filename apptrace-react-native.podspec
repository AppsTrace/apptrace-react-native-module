require "json"

package = JSON.parse(File.read(File.join(__dir__, "package.json")))

Pod::Spec.new do |s|
  s.name         = "apptrace-react-native"
  s.version      = package["version"]
  s.summary      = package["description"]
  s.description  = <<-DESC
                  apptrace-react-native
                   DESC
  s.homepage     = "https://www.apptrace.cn/"
  # brief license entry:
  s.license      = "MIT"
  # optional - use expanded license entry instead:
  # s.license    = { :type => "MIT", :file => "LICENSE" }
  s.authors      = { "Apptrace" => "dev@apptrace.cn" }
  s.platforms    = { :ios => "13.0" }
  s.source       = { :git => "https://github.com/AppsTrace/apptrace-react-native-module.git", :tag => "v#{s.version}" }

  s.source_files = "ios/ApptraceModule.{h,m}"
  s.resource_bundles = { "ApptraceReactNativePrivacy" => ["ios/PrivacyInfo.xcprivacy"] }
  s.requires_arc = true

  s.dependency "React-Core"
  s.vendored_frameworks = 'ios/Frameworks/ApptraceSDK.xcframework'
end
