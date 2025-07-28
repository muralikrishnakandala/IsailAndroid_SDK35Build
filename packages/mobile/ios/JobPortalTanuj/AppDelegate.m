#import "AppDelegate.h"
#import <React/RCTBundleURLProvider.h>

// Native SDKs
#import <FBSDKCoreKit/FBSDKCoreKit.h>
#import "RNGoogleSignin.h"
#import <GoogleMaps/GoogleMaps.h>
#import <RadarSDK/RadarSDK.h>

@import Firebase;

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  // RN 0.72+ standard setup
  self.moduleName = @"JobPortalTanuj";  // Replace with your actual module
  self.initialProps = @{};

  // Initialize native services
  [Radar initializeWithPublishableKey:@"prj_live_pk_dc7bbaa26e61343e20a955965be95a7035dd611a"];
  [GMSServices provideAPIKey:@"AIzaSyBYo5s0uQPFgc8qafyO0Rzejpe78bi4ezw"];
  [FIRApp configure];

  [GIDSignIn sharedInstance].clientID = @"com.googleusercontent.apps.649592030497-1p8g6ec1k5ssja8sqirs2du94cu6auno";
  [GIDSignIn sharedInstance].delegate = self;

  [[FBSDKApplicationDelegate sharedInstance] application:application
                           didFinishLaunchingWithOptions:launchOptions];

  // Optional UI setup
  if (@available(iOS 14, *)) {
    UIDatePicker *picker = [UIDatePicker appearance];
    picker.preferredDatePickerStyle = UIDatePickerStyleWheels;
  }

  // Call React Native's base implementation
  return [super application:application didFinishLaunchingWithOptions:launchOptions];
}

// Handle deep links for FB + Google Sign-In
- (BOOL)application:(UIApplication *)application
            openURL:(NSURL *)url
            options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {

  BOOL handled = [[FBSDKApplicationDelegate sharedInstance] application:application
                                                                 openURL:url
                                                       sourceApplication:options[UIApplicationOpenURLOptionsSourceApplicationKey]
                                                              annotation:options[UIApplicationOpenURLOptionsAnnotationKey]];

  if (!handled) {
    handled = [GIDSignIn.sharedInstance handleURL:url];
  }

  return handled;
}

// Google Sign-In callback
- (void)signIn:(GIDSignIn *)signIn
didSignInForUser:(GIDGoogleUser *)user
     withError:(NSError *)error {
  // Handle login result if needed
}

// JS source path
- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"packages/mobile/index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

@end
