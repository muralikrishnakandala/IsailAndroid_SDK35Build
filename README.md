# **React Native** | _**JobPortalTanuj**_ | _**332772**_ | _**studio_pro**_

## **Catalog ProjectId: 165683** | **Catalog BuildId: 21711**

## NOTE FOR DEVELOPERS:
Clone the code-engine branch into your working branch. The contents of the branch may get overwritten.
## Author:
Code-Engine
## Keywords:
 - jobportaltanuj
 - mobile
## Assembled Features To Block Status

| **Feature-Name**        | **Block-Name**        | **Path**  | **Status**  |
|:-------------|:-------------|:-------------|:-------------|
| splashscreen3      | splashscreen<br>core<br>utilities<br>      | {+packages/blocks/splashscreen+}<br>{+packages/blocks/core+}<br>{+packages/blocks/utilities+}<br> | {+Non-Empty+} |
| categoriessubcategories2      | categoriessubcategories<br>      | {+packages/blocks/categoriessubcategories+}<br> | {+Non-Empty+} |
| inappnotifications2      | pushnotifications<br>notifications<br>      | {+packages/blocks/pushnotifications+}<br>{+packages/blocks/notifications+}<br> | {+Non-Empty+} |
| accountcreation2      | mobile-account-registration<br>country-code-selector<br>otp-input-confirmation<br>email-account-registration<br>social-media-account-registration<br>social-media-account<br>      | {+packages/blocks/mobile-account-registration+}<br>{+packages/blocks/country-code-selector+}<br>{+packages/blocks/otp-input-confirmation+}<br>{+packages/blocks/email-account-registration+}<br>{+packages/blocks/social-media-account-registration+}<br>{+packages/blocks/social-media-account+}<br> | {+Non-Empty+} |
| analytics5      | analytics<br>      | {+packages/blocks/analytics+}<br> | {+Non-Empty+} |
| signuplogin      | email-account-login<br>forgot-password<br>social-media-account-login<br>      | {+packages/blocks/email-account-login+}<br>{+packages/blocks/forgot-password+}<br>{+packages/blocks/social-media-account-login+}<br> | {+Non-Empty+} |
| sorting6      | sorting<br>catalogue<br>      | {+packages/blocks/sorting+}<br>{+packages/blocks/catalogue+}<br> | {+Non-Empty+} |
| postcreation2      | postcreation<br>      | {+packages/blocks/postcreation+}<br> | {+Non-Empty+} |
| location2      | location<br>      | {+packages/blocks/location+}<br> | {+Non-Empty+} |
| helpcentre2      | helpcentre<br>      | {+packages/blocks/helpcentre+}<br> | {+Non-Empty+} |
| customform3      | customform<br>      | {+packages/blocks/customform+}<br> | {+Non-Empty+} |
| filteritems      | filteritems<br>      | {+packages/blocks/filteritems+}<br> | {+Non-Empty+} |
| payments2      | stripepayments<br>      | {+packages/blocks/stripepayments+}<br> | {+Non-Empty+} |
| customisedorderstatus2      | ordermanagement<br>      | {+packages/blocks/ordermanagement+}<br> | {+Non-Empty+} |
| customisableusersubscriptions2      | customisableusersubscriptions<br>      | {+packages/blocks/customisableusersubscriptions+}<br> | {+Non-Empty+} |
| adhocreporting2      | visualanalytics<br>      | {+packages/blocks/visualanalytics+}<br> | {+Non-Empty+} |
| emailnotifications2      | emailnotifications2      | {-packages/blocks/emailnotifications2-} | {-Empty-} |
| documentstorage      | documentstorage      | {-packages/blocks/documentstorage-} | {-Empty-} |
| joblisting      | joblisting      | {-packages/blocks/joblisting-} | {-Empty-} |
| ocropticalcharacterrecognition      | ocropticalcharacterrecognition      | {-packages/blocks/ocropticalcharacterrecognition-} | {-Empty-} |
| rolesandpermissions      | rolesandpermissions      | {-packages/blocks/rolesandpermissions-} | {-Empty-} |
| uploadmedia3      | uploadmedia3      | {-packages/blocks/uploadmedia3-} | {-Empty-} |
| contentmanagement3      | contentmanagement3      | {-packages/blocks/contentmanagement3-} | {-Empty-} |
| adminconsole2      | adminconsole2      | {-packages/blocks/adminconsole2-} | {-Empty-} |
| settings2      | settings2      | {-packages/blocks/settings2-} | {-Empty-} |
| linkshare      | linkshare      | {-packages/blocks/linkshare-} | {-Empty-} |
| paymentadmin2      | paymentadmin2      | {-packages/blocks/paymentadmin2-} | {-Empty-} |
| customisableuserprofiles2      | customisableuserprofiles2      | {-packages/blocks/customisableuserprofiles2-} | {-Empty-} |
| elasticsearch2      | elasticsearch2      | {-packages/blocks/elasticsearch2-} | {-Empty-} |
| creditdebitcardpayments      | creditdebitcardpayments      | {-packages/blocks/creditdebitcardpayments-} | {-Empty-} |
| deeplinking      | deeplinking      | {-packages/blocks/deeplinking-} | {-Empty-} |

## AWS BACKEND DEPLOYMENT URL
 - BaseURL exported as: "https://project-name-notfound-332772-ruby.b332772.prd.eastus.az.svc.builder.ai"
## Getting Started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes. 

See docs folder for additional information.

### Prerequisites

What things you need to install the software and how to install them

* React Native (last tested on react-native0.61.3)
  - https://facebook.github.io/react-native/docs/getting-started

* IFF brew is installed and user doesn't have permisions.
```
  $ ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/uninstall)"
  $ /usr/bin/ruby -e "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/master/install)"
```

* XCode 11 or greater

* XCode Command Line Tools
```
  $ xcode-select --install
```

* Android SDK
```
  $ brew cask install android-sdk
```

* JDK 11
```
  $ brew tap homebrew/cask-versions
  $ brew cask install java
  $ brew cask install java11
```

### Installing

A step by step series of examples that tell you how to get a development env running

Install yarn
```
  $ brew install yarn
```

Install node

```
  $ brew install node
```

Web
```
  $ yarn
  $ yarn workspace web start 
  (Note: After udpating depencies run again if no cocde erros. )
```

iOS
```
  $ yarn
  $ cd packages/mobile/ios && pod install && cd ../../../ && cp node-runners/RCTUIImageViewAnimated.m node_modules/react-native/Libraries/Image/RCTUIImageViewAnimated.m && npx react-native bundle --entry-file ./packages/mobile/index.js --platform ios --dev true --bundle-output ./packages/mobile/ios/main.jsbundle && yarn ios
```

Android - https://docs.expo.io/versions/latest/workflow/android-studio-emulator/
```
  $ yarn
  $ export JAVA_HOME=`/usr/libexec/java_home -v 11`; java -version; export ANDROID_HOME=${HOME}/Library/Android/sdk; export PATH=${PATH}:${ANDROID_HOME}/emulator && yarn android
```

## Running the tests

```
  $ yarn test
```


## CI/CD Details

We use GitlabCI for our deployment/Build pipelines

## Versioning

We use [SemVer](http://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/your/project/tags).



