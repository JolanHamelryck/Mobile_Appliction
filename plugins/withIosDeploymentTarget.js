const { withPodfile } = require('expo/config-plugins');

const MARKER = '# Raise old pod deployment targets';

// Some pods (e.g. AsyncStorage's resource bundle) still declare iOS 13.4, which newer Xcode rejects.
const SNIPPET = `
    ${MARKER}
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |build_configuration|
        current = build_configuration.build_settings['IPHONEOS_DEPLOYMENT_TARGET']
        if current && Gem::Version.new(current) < Gem::Version.new('15.1')
          build_configuration.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.1'
        end
        # React Native 0.76 ships an fmt version whose consteval checks fail on newer Xcode in C++20.
        if target.name == 'fmt'
          build_configuration.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'c++17'
        end
      end
    end
`;

module.exports = function withIosDeploymentTarget(config) {
  return withPodfile(config, (podfileConfig) => {
    const { contents } = podfileConfig.modResults;
    if (contents.includes(MARKER)) {
      return podfileConfig;
    }

    const anchor = /react_native_post_install\([\s\S]*?\n {4}\)\n/;
    if (!anchor.test(contents)) {
      throw new Error('withIosDeploymentTarget: react_native_post_install not found in Podfile.');
    }

    podfileConfig.modResults.contents = contents.replace(anchor, (match) => match + SNIPPET);
    return podfileConfig;
  });
};
