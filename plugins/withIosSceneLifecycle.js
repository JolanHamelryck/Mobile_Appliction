const { withAppDelegate, withInfoPlist } = require("expo/config-plugins");

// Apps built with the iOS 27 SDK crash at launch without the UIScene lifecycle,
// which Expo SDK 52 does not provide. Remove this plugin after upgrading to an SDK that does.
const SCENE_DELEGATE = "UCLLSceneDelegate";

const SCENE_DELEGATE_CODE = `
@interface ${SCENE_DELEGATE} : UIResponder <UIWindowSceneDelegate>
@property (nonatomic, strong) UIWindow *window;
@end

@implementation ${SCENE_DELEGATE}

- (void)scene:(UIScene *)scene willConnectToSession:(UISceneSession *)session options:(UISceneConnectionOptions *)connectionOptions
{
  // React Native already created its window at launch; it only needs to be attached to the scene.
  self.window = ((AppDelegate *)UIApplication.sharedApplication.delegate).window;
  self.window.windowScene = (UIWindowScene *)scene;
  [self.window makeKeyAndVisible];
  [self scene:scene openURLContexts:connectionOptions.URLContexts];
}

- (void)scene:(UIScene *)scene openURLContexts:(NSSet<UIOpenURLContext *> *)URLContexts
{
  UIApplication *application = UIApplication.sharedApplication;
  for (UIOpenURLContext *context in URLContexts) {
    [application.delegate application:application openURL:context.URL options:@{}];
  }
}

- (void)scene:(UIScene *)scene continueUserActivity:(NSUserActivity *)userActivity
{
  UIApplication *application = UIApplication.sharedApplication;
  [application.delegate application:application
               continueUserActivity:userActivity
                 restorationHandler:^(NSArray<id<UIUserActivityRestoring>> *objects) {}];
}

@end
`;

module.exports = function withIosSceneLifecycle(config) {
  config = withInfoPlist(config, (cfg) => {
    cfg.modResults.UIApplicationSceneManifest = {
      UIApplicationSupportsMultipleScenes: false,
      UISceneConfigurations: {
        UIWindowSceneSessionRoleApplication: [
          { UISceneConfigurationName: "Default Configuration", UISceneDelegateClassName: SCENE_DELEGATE },
        ],
      },
    };
    return cfg;
  });

  return withAppDelegate(config, (cfg) => {
    if (!cfg.modResults.contents.includes(SCENE_DELEGATE)) {
      cfg.modResults.contents += SCENE_DELEGATE_CODE;
    }
    return cfg;
  });
};
