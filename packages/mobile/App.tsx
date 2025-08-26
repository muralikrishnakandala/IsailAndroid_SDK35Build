import React, { useEffect, useState } from 'react';
import { Easing,Platform } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { NavigationContainer } from '@react-navigation/native';
import messaging from '@react-native-firebase/messaging';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
// import { StripeProvider, useStripe } from '@stripe/stripe-react-native';
import HomeScreen from "../components/src/HomeScreen";
import InfoPage from '../blocks/info-page/src/InfoPageBlock';
import Customisableuserprofiles2 from "../blocks/customisableuserprofiles2/src/Customisableuserprofiles2";
import Creditdebitcardpayments from "../blocks/creditdebitcardpayments/src/Creditdebitcardpayments";
import Splashscreen from "../blocks/splashscreen/src/Splashscreen";
import OrderManagement from "../blocks/ordermanagement/src/OrderManagement";
import Filteritems from "../blocks/filteritems/src/Filteritems";
import Filteroptions from "../blocks/filteritems/src/Filteroptions";
import Elasticsearch2 from "../blocks/elasticsearch2/src/Elasticsearch2";
import PhoneNumberInput from "../blocks/mobile-account-registration/src/PhoneNumberInput";
import AdditionalDetailForm from "../blocks/mobile-account-registration/src/AdditionalDetailForm";
import Customform from "../blocks/customform/src/Customform";
import HelpCentre from "../blocks/helpcentre/src/HelpCentre";
import HelpCentreQA from "../blocks/helpcentre/src/HelpCentreQA";
import HelpCentreSub from "../blocks/helpcentre/src/HelpCentreSub";
import Emailnotifications2 from "../blocks/emailnotifications2/src/Emailnotifications2";
import OTPInputAuth from "../blocks/otp-input-confirmation/src/OTPInputAuth";
import Documentstorage from "../blocks/documentstorage/src/Documentstorage";
import Contentmanagement3 from "../blocks/contentmanagement3/src/Contentmanagement3";
import VisualAnalytics from "../blocks/visualanalytics/src/VisualAnalytics";
import Adminconsole2 from "../blocks/adminconsole2/src/Adminconsole2";
import Notifications from "../blocks/notifications/src/Notifications";
import Location from "../blocks/location/src/Location";
import Paymentadmin2 from "../blocks/paymentadmin2/src/Paymentadmin2";
import Customisableusersubscriptions from "../blocks/customisableusersubscriptions/src/Customisableusersubscriptions";
import SubscriptionDetails from "../blocks/customisableusersubscriptions/src/SubscriptionDetails";
import CountryCodeSelector from "../blocks/country-code-selector/src/CountryCodeSelector";
import CountryCodeSelectorTable from "../blocks/country-code-selector/src/CountryCodeSelectorTable";
import Catalogue from "../blocks/catalogue/src/Catalogue";
import Pushnotifications from "../blocks/pushnotifications/src/Pushnotifications";
import Settings2 from "../blocks/settings2/src/Settings2";
import Rolesandpermissions from "../blocks/rolesandpermissions/src/Rolesandpermissions";
import Linkshare from "../blocks/linkshare/src/Linkshare";
import Sorting from "../blocks/sorting/src/Sorting";
import PostCreation from "../blocks/postcreation/src/PostCreation";
import Posts from "../blocks/postcreation/src/Posts";
import PostDetails from "../blocks/postcreation/src/PostDetails";
import SocialMediaAccountLoginScreen from "../blocks/social-media-account-login/src/SocialMediaAccountLoginScreen";
import SocialMediaAccountRegistrationScreen from "../blocks/social-media-account-registration/src/SocialMediaAccountRegistrationScreen";
import EmailAccountLoginBlock from "../blocks/email-account-login/src/EmailAccountLoginBlock";
import ForgotPassword from "../blocks/forgot-password/src/ForgotPassword";
import ForgotPasswordOTP from "../blocks/forgot-password/src/ForgotPasswordOTP";
import NewPassword from "../blocks/forgot-password/src/NewPassword";
import StripePayments from "../blocks/stripepayments/src/StripePayments";
import Ocropticalcharacterrecognition from "../blocks/ocropticalcharacterrecognition/src/Ocropticalcharacterrecognition";
import Deeplinking from "../blocks/deeplinking/src/Deeplinking";
import Uploadmedia3 from "../blocks/uploadmedia3/src/Uploadmedia3";
import Joblisting from "../blocks/joblisting/src/Joblisting";
import EmailAccountRegistration from "../blocks/email-account-registration/src/EmailAccountRegistration";
import Analytics from "../blocks/analytics/src/Analytics";
import Categoriessubcategories from "../blocks/categoriessubcategories/src/Categoriessubcategories";


console.disableYellowBox = true;

// const HomeStack = createStackNavigator({
//   Home: { screen: VisualAnalytics, navigationOptions: { header: null, title: "Home" } },
//   Customisableuserprofiles2: { screen: Customisableuserprofiles2, navigationOptions: { title: "Customisableuserprofiles2" } },
//   Creditdebitcardpayments: { screen: Creditdebitcardpayments, navigationOptions: { title: "Creditdebitcardpayments" } },
//   Splashscreen: { screen: Splashscreen, navigationOptions: { title: "Splashscreen" } },
//   OrderManagement: { screen: OrderManagement, navigationOptions: { title: "OrderManagement" } },
//   Filteritems: { screen: Filteritems, navigationOptions: { title: "Filteritems" } },
//   Filteroptions: { screen: Filteroptions, navigationOptions: { title: "Filteroptions" } },
//   Elasticsearch2: { screen: Elasticsearch2, navigationOptions: { title: "Elasticsearch2" } },
//   PhoneNumberInput: { screen: PhoneNumberInput, navigationOptions: { title: "PhoneNumberInput" } },
//   AdditionalDetailForm: { screen: AdditionalDetailForm, navigationOptions: { title: "AdditionalDetailForm" } },
//   Customform: { screen: Customform, navigationOptions: { title: "Customform" } },
//   HelpCentre: { screen: HelpCentre, navigationOptions: { title: "HelpCentre" } },
//   HelpCentreQA: { screen: HelpCentreQA, navigationOptions: { title: "HelpCentreQA" } },
//   HelpCentreSub: { screen: HelpCentreSub, navigationOptions: { title: "HelpCentreSub" } },
//   Emailnotifications2: { screen: Emailnotifications2, navigationOptions: { title: "Emailnotifications2" } },
//   OTPInputAuth: { screen: OTPInputAuth, navigationOptions: { title: "OTPInputAuth" } },
//   Documentstorage: { screen: Documentstorage, navigationOptions: { title: "Documentstorage" } },
//   Contentmanagement3: { screen: Contentmanagement3, navigationOptions: { title: "Contentmanagement3" } },
//   VisualAnalytics: { screen: VisualAnalytics, navigationOptions: { title: "VisualAnalytics" } },
//   Adminconsole2: { screen: Adminconsole2, navigationOptions: { title: "Adminconsole2" } },
//   Notifications: { screen: Notifications, navigationOptions: { title: "Notifications" } },
//   Location: { screen: Location, navigationOptions: { title: "Location" } },
//   Paymentadmin2: { screen: Paymentadmin2, navigationOptions: { title: "Paymentadmin2" } },
//   Customisableusersubscriptions: { screen: Customisableusersubscriptions, navigationOptions: { title: "Customisableusersubscriptions" } },
//   SubscriptionDetails: { screen: SubscriptionDetails, navigationOptions: { title: "SubscriptionDetails" } },
//   CountryCodeSelector: { screen: CountryCodeSelector, navigationOptions: { title: "CountryCodeSelector" } },
//   CountryCodeSelectorTable: { screen: CountryCodeSelectorTable, navigationOptions: { title: "CountryCodeSelectorTable" } },
//   Catalogue: { screen: Catalogue, navigationOptions: { title: "Catalogue" } }, 
//   Pushnotifications: { screen: Pushnotifications, navigationOptions: { title: "Pushnotifications" } },
//   Settings2: { screen: Settings2, navigationOptions: { title: "Settings2" } },
//   Rolesandpermissions: { screen: Rolesandpermissions, navigationOptions: { title: "Rolesandpermissions" } },
//   Linkshare: { screen: Linkshare, navigationOptions: { title: "Linkshare" } },
//   Sorting: { screen: Sorting, navigationOptions: { title: "Sorting" } },
//   PostCreation: { screen: PostCreation, navigationOptions: { title: "PostCreation" } },
//   Posts: { screen: Posts, navigationOptions: { title: "Posts" } },
//   PostDetails: { screen: PostDetails, navigationOptions: { title: "PostDetails" } },
//   SocialMediaAccountLoginScreen: { screen: SocialMediaAccountLoginScreen, navigationOptions: { title: "SocialMediaAccountLoginScreen" } },
//   SocialMediaAccountRegistrationScreen: { screen: SocialMediaAccountRegistrationScreen, navigationOptions: { title: "SocialMediaAccountRegistrationScreen" } },
//   EmailAccountLoginBlock: { screen: EmailAccountLoginBlock, navigationOptions: { title: "EmailAccountLoginBlock" } },
//   ForgotPassword: { screen: ForgotPassword, navigationOptions: { title: "ForgotPassword" } },
//   ForgotPasswordOTP: { screen: ForgotPasswordOTP, navigationOptions: { title: "ForgotPasswordOTP" } },
//   NewPassword: { screen: NewPassword, navigationOptions: { title: "NewPassword" } },
//   StripePayments: { screen: StripePayments, navigationOptions: { title: "StripePayments" } },
//   Ocropticalcharacterrecognition: { screen: Ocropticalcharacterrecognition, navigationOptions: { title: "Ocropticalcharacterrecognition" } },
//   Deeplinking: { screen: Deeplinking, navigationOptions: { title: "Deeplinking" } },
//   Uploadmedia3: { screen: Uploadmedia3, navigationOptions: { title: "Uploadmedia3" } },
//   Joblisting: { screen: Joblisting, navigationOptions: { title: "Joblisting" } },
//   EmailAccountRegistration: { screen: EmailAccountRegistration, navigationOptions: { title: "EmailAccountRegistration" } },
//   Analytics: { screen: Analytics, navigationOptions: { title: "Analytics" } },
//   Categoriessubcategories: { screen: Categoriessubcategories, navigationOptions: { title: "Categoriessubcategories" } },
//   InfoPage: { screen: InfoPage, navigationOptions: { title: "Info" } },
// });

// const HomeStack = createStackNavigator({
//   Home: { screen: VisualAnalytics, navigationOptions: { header: null, title: "Home" } },
//   Customisableuserprofiles2: { screen: Customisableuserprofiles2, navigationOptions: { title: "Customisableuserprofiles2" } },
//   Creditdebitcardpayments: { screen: Creditdebitcardpayments, navigationOptions: { title: "Creditdebitcardpayments" } },
//   Splashscreen: { screen: Splashscreen, navigationOptions: { title: "Splashscreen" } },
//   OrderManagement: { screen: OrderManagement, navigationOptions: { title: "OrderManagement" } },
//   Filteritems: { screen: Filteritems, navigationOptions: { title: "Filteritems" } },
//   Filteroptions: { screen: Filteroptions, navigationOptions: { title: "Filteroptions" } },
//   Elasticsearch2: { screen: Elasticsearch2, navigationOptions: { title: "Elasticsearch2" } },
//   PhoneNumberInput: { screen: PhoneNumberInput, navigationOptions: { title: "PhoneNumberInput" } },
//   AdditionalDetailForm: { screen: AdditionalDetailForm, navigationOptions: { title: "AdditionalDetailForm" } },
//   Customform: { screen: Customform, navigationOptions: { title: "Customform" } },
//   HelpCentre: { screen: HelpCentre, navigationOptions: { title: "HelpCentre" } },
//   HelpCentreQA: { screen: HelpCentreQA, navigationOptions: { title: "HelpCentreQA" } },
//   HelpCentreSub: { screen: HelpCentreSub, navigationOptions: { title: "HelpCentreSub" } },
//   Emailnotifications2: { screen: Emailnotifications2, navigationOptions: { title: "Emailnotifications2" } },
//   OTPInputAuth: { screen: OTPInputAuth, navigationOptions: { title: "OTPInputAuth" } },
//   Documentstorage: { screen: Documentstorage, navigationOptions: { title: "Documentstorage" } },
//   Contentmanagement3: { screen: Contentmanagement3, navigationOptions: { title: "Contentmanagement3" } },
//   VisualAnalytics: { screen: VisualAnalytics, navigationOptions: { title: "VisualAnalytics" } },
//   Adminconsole2: { screen: Adminconsole2, navigationOptions: { title: "Adminconsole2" } },
//   Notifications: { screen: Notifications, navigationOptions: { title: "Notifications" } },
//   Location: { screen: Location, navigationOptions: { title: "Location" } },
//   Paymentadmin2: { screen: Paymentadmin2, navigationOptions: { title: "Paymentadmin2" } },
//   Customisableusersubscriptions: { screen: Customisableusersubscriptions, navigationOptions: { title: "Customisableusersubscriptions" } },
//   SubscriptionDetails: { screen: SubscriptionDetails, navigationOptions: { title: "SubscriptionDetails" } },
//   CountryCodeSelector: { screen: CountryCodeSelector, navigationOptions: { title: "CountryCodeSelector" } },
//   CountryCodeSelectorTable: { screen: CountryCodeSelectorTable, navigationOptions: { title: "CountryCodeSelectorTable" } },
//   Catalogue: { screen: Catalogue, navigationOptions: { title: "Catalogue" } },
//   Pushnotifications: { screen: Pushnotifications, navigationOptions: { title: "Pushnotifications" } },
//   Settings2: { screen: Settings2, navigationOptions: { title: "Settings2" } },
//   Rolesandpermissions: { screen: Rolesandpermissions, navigationOptions: { title: "Rolesandpermissions" } },
//   Linkshare: { screen: Linkshare, navigationOptions: { title: "Linkshare" } },
//   Sorting: { screen: Sorting, navigationOptions: { title: "Sorting" } },
//   PostCreation: { screen: PostCreation, navigationOptions: { title: "PostCreation" } },
//   Posts: { screen: Posts, navigationOptions: { title: "Posts" } },
//   PostDetails: { screen: PostDetails, navigationOptions: { title: "PostDetails" } },
//   SocialMediaAccountLoginScreen: { screen: SocialMediaAccountLoginScreen, navigationOptions: { title: "SocialMediaAccountLoginScreen" } },
//   SocialMediaAccountRegistrationScreen: { screen: SocialMediaAccountRegistrationScreen, navigationOptions: { title: "SocialMediaAccountRegistrationScreen" } },
//   EmailAccountLoginBlock: { screen: EmailAccountLoginBlock, navigationOptions: { title: "EmailAccountLoginBlock" } },
//   ForgotPassword: { screen: ForgotPassword, navigationOptions: { title: "ForgotPassword" } },
//   ForgotPasswordOTP: { screen: ForgotPasswordOTP, navigationOptions: { title: "ForgotPasswordOTP" } },
//   NewPassword: { screen: NewPassword, navigationOptions: { title: "NewPassword" } },
//   StripePayments: { screen: StripePayments, navigationOptions: { title: "StripePayments" } },
//   Ocropticalcharacterrecognition: { screen: Ocropticalcharacterrecognition, navigationOptions: { title: "Ocropticalcharacterrecognition" } },
//   Deeplinking: { screen: Deeplinking, navigationOptions: { title: "Deeplinking" } },
//   Uploadmedia3: { screen: Uploadmedia3, navigationOptions: { title: "Uploadmedia3" } },
//   Joblisting: { screen: Joblisting, navigationOptions: { title: "Joblisting" } },
//   EmailAccountRegistration: { screen: EmailAccountRegistration, navigationOptions: { title: "EmailAccountRegistration" } },
//   Analytics: { screen: Analytics, navigationOptions: { title: "Analytics" } },
//   Categoriessubcategories: { screen: Categoriessubcategories, navigationOptions: { title: "Categoriessubcategories" } },

//   InfoPage: { screen: InfoPage, navigationOptions: { title: "Info" } },
// });

// const MainStack = createStackNavigator({

//   OnboardingScreen: { screen: OnboardingScreen, navigationOptions: { header: null, title: "OnboardingScreen" } },
//   SignupScreen: { screen: SignupScreen, navigationOptions: { header: null, title: "SignupScreen" } },
//   LoginScreen: { screen: LoginScreen, navigationOptions: { header: null, title: "LoginScreen" } },
//   SignupDetailScreen: { screen: SignupDetailScreen, navigationOptions: { header: null, title: "SignupDetailScreen" } },


//   SignupEditCvScreen: { screen: SignupEditCvScreen, navigationOptions: { header: null, title: "SignupEditCvScreen" } },
//   SignupYourPlanScreen: { screen: SignupYourPlanScreen, navigationOptions: { header: null, title: "SignupYourPlanScreen" } },
//   MakePaymentScreen: { screen: MakePaymentScreen, navigationOptions: { header: null, title: "MakePaymentScreen" } },
//   WelcomeAboardScreen: { screen: WelcomeAboardScreen, navigationOptions: { header: null, title: "WelcomeAboardScreen" } },
//   JobseekersResetPassword: { screen: JobseekersResetPassword, navigationOptions: { header: null, title: "JobseekersResetPassword" } },
//   JobseekersCreateNewPassword: { screen: JobseekersCreateNewPassword, navigationOptions: { header: null, title: "JobseekersCreateNewPassword" } },
//   RecruiterSignupScreen: { screen: RecruiterSignupScreen, navigationOptions: { header: null, title: "RecruiterSignupScreen" } },
//   SignupRecruiterScreen: { screen: SignupRecruiterScreen, navigationOptions: { header: null, title: "SignupRecruiterScreen" } },
//   RecruiterLoginScreen: { screen: RecruiterLoginScreen, navigationOptions: { header: null, title: "RecruiterLoginScreen" } },
//   RecruiterMakePaymentScreen: { screen: RecruiterMakePaymentScreen, navigationOptions: { header: null, title: "RecruiterMakePaymentScreen" } },
//   RecruiterWelcomeAboardScreen: { screen: RecruiterWelcomeAboardScreen, navigationOptions: { header: null, title: "RecruiterWelcomeAboardScreen" } },
// },
//   {
//     initialRouteName: 'OnboardingScreen'
//   }
// )

//==================New code==========================
import OnboardingScreen from "../blocks/splashscreen/src/OnbordingScreen";
import SignupScreen from '../blocks/email-account-registration/src/JobSeeker/SignupScreen';
import SignupDetailScreen from "../blocks/email-account-registration/src/JobSeeker/SignupDetailScreen";
import SignupEditCvScreen from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen"
import SignupEditCvScreen1 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen1"
import SignupEditCvScreen2 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen2"
import SignupEditCvScreen3 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen3"
import SignupEditCvScreen4 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen4"
import SignupEditCvScreen5 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen5"
import SignupEditCvScreen6 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen6"
import SignupEditCvScreen7 from "../blocks/email-account-registration/src/JobSeeker/SignupEditCvScreen7"
import MakePaymentScreen from "../blocks/paymentadmin2/src/MakePaymentScreen"
import SignupRecruiterScreen from "../blocks/email-account-registration/src/Recruiter/SignupRecruiterScreen"
import LoginScreen from "../blocks/email-account-login/src/LoginScreen";
import JobseekersResetPassword from "../blocks/forgot-password/src/JobseekersResetPassword"
import JobseekersCreateNewPassword from "../blocks/forgot-password/src/JobseekersCreateNewPassword"
import RecruiterSignupScreen from "../blocks/email-account-registration/src/Recruiter/RecruiterSignupScreen"
import WelcomeAboardScreen from "../blocks/email-account-registration/src/JobSeeker/WelcomeAboardScreen"
// import RecruiterLoginScreen from "../blocks/email-account-registration/src/Recruiter/RecruiterLoginScreen"
import RecruiterWelcomeAboardScreen from "../blocks/email-account-registration/src/Recruiter/RecruiterWelcomeAboardScreen"
// import RecruiterMakePaymentScreen from "../blocks/paymentadmin2/src/RecruiterMakePaymentScreen";
{/* AfterAuthentication */ }
import ProfileScreen from "../blocks/settings2/src/ProfileScreen";
import EditProfile from "../blocks/settings2/src/EditProfile";
import JobListingScreen from "../blocks/joblisting/src/jobListingScreen";
import JobDetails from "../blocks/joblisting/src/JobDetails";
import JobApply from "../blocks/joblisting/src/JobApply";
import JobApplySuccess from "../blocks/joblisting/src/JobApplySuccess";
import JobseekerChangePassword from "../blocks/forgot-password/src/JobseekerChangePassword/JobseekerChangePassword";
import JobseekerDeleteAccount from "../blocks/forgot-password/src/JobseekerDeleteAccount/JobseekerDeleteAccount";
import JobPostCreation from '../blocks/postcreation/src/Recruiter/JobPostCreation';
import AboutScreen from "../blocks/settings2/src/AboutScreen";
import BottomTabScreen from '../components/src/BottomTabNavigator/src/BottomTabNavigator';
import BottomTabScreenRecruiter from '../components/src/BottomTabNavigator/src/BottomTabNavigatorRecruiter';
import SettingsScreen from "../blocks/settings2/src/SettingsScreen";
import RecruiterJobPost from "../blocks/joblisting/src/Recruiter/RecruiterJobPost";
import RecruiterCandidate from "../blocks/joblisting/src/Recruiter/RecruiterCandidate";
import RecruiterEditProfile from "../blocks/settings2/src/Recruiter/RecruiterEditProfile";
import RecruiterSettingsScreen from "../blocks/settings2/src/Recruiter/RecruiterSettingsScreen";
import RecruiterChangePassword from "../blocks/forgot-password/src/Recruiter/RecruiterChangePassword";
import RecruiterDeleteAccount from "../blocks/forgot-password/src/Recruiter/RecruiterDeleteAccount";
import RecruiterEditJobPost from "../blocks/joblisting/src/Recruiter/RecruiterEditJobPost"
import CandidatesList from "../blocks/joblisting/src/CandidatesList";
import RecruiterPlanScreen from "../blocks/settings2/src/Recruiter/RecruiterPlanScreen";
import TermConditionScreen from "../blocks/settings2/src/TermConditionScreen";
import RecruiterListedJob from '../blocks/joblisting/src/Recruiter/RecruiterListedJob';
import AdvertisingPlanScreen from '../blocks/settings2/src/Recruiter/AdvertisingPlan';
import FrequencyScreen from '../blocks/settings2/src/Recruiter/FrequencyScreen';
import StatisticsScreen from '../blocks/settings2/src/Recruiter/StatisticsScreen';
import CardDetailsScreen from "../blocks/settings2/src/CardDetailsScreen";
import AddNewCardScreen from '../blocks/settings2/src/AddNewCardScreen';
import JobSeekerCV from "../blocks/joblisting/src/JobSeekerCV";
import RecruiterPlanScreenFirst from "../blocks/settings2/src/Recruiter/RecruiterPlanScreenFirst";
import SignupYourPlanScreen from "../blocks/email-account-registration/src/JobSeeker/SignupYourPlanScreen";
import JobseekerPlanScreen from "../blocks/settings2/src/JobseekerPlanScreen";
import JobseekerPlanScreenFirst from "../blocks/settings2/src/JobseekerPlanScreenFirst";
import dynamicLinks from '@react-native-firebase/dynamic-links';
import NetInfo from "@react-native-community/netinfo"
import JobseekerNotification from "../blocks/notifications/src/JobseekerNotifications";
import RecruiterNotifications from "../blocks/notifications/src/RecruiterNotifications";
import LocationScreen from '../blocks/location/src/LocationScreen';
import FeatureJobScreen from '../blocks/joblisting/src/FeatureJobScreen';
import RecentJobsScreen from '../blocks/joblisting/src/RecentJobsScreen';
import RecruiterAdsUpload from '../blocks/joblisting/src/Recruiter/RecruiterAdsUpload';
import NoInternet from '../components/src/NoInternet'
import PrivacyPolicyScreen from '../blocks/settings2/src/PrivacyPolicyScreen';
import FAQScreen from "../blocks/settings2/src/FAQScreen";
import { navigationRef } from './NavigationService';
const RootStackNavigator = createStackNavigator();
const config = {
  animation: 'spring',
  config: {
    stiffness: 1000,
    damping: 80,
    mass: 3,
    overshootClamping: false,
    restDisplacementThreshold: 0.01,
    restSpeedThreshold: 0.01,
  },
};


const closeConfig = {
  animation: 'timing',
  config: {
    duration: 300,
    easing: Easing.linear

  }
}
const RootStackScreen = (props: any) => {
  return (
    <RootStackNavigator.Navigator initialRouteName={"SplashScreen"} screenOptions={{ headerShown: false, gestureEnabled: true, gestureDirection: 'horizontal', }}>
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} component={Splashscreen} name="Splashscreen" />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="OnboardingScreen" component={OnboardingScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupScreen" component={SignupScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupDetailScreen" component={SignupDetailScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen1" component={SignupEditCvScreen1} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen2" component={SignupEditCvScreen2} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen3" component={SignupEditCvScreen3} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen4" component={SignupEditCvScreen4} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen5" component={SignupEditCvScreen5} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen6" component={SignupEditCvScreen6} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupEditCvScreen7" component={SignupEditCvScreen7} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupYourPlanScreen" component={SignupYourPlanScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="MakePaymentScreen" component={MakePaymentScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="LoginScreen" component={LoginScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SignupRecruiterScreen" component={SignupRecruiterScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekersResetPassword" component={JobseekersResetPassword} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekersCreateNewPassword" component={JobseekersCreateNewPassword} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterSignupScreen" component={RecruiterSignupScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="WelcomeAboardScreen" component={WelcomeAboardScreen} />
      {/* <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterLoginScreen" component={RecruiterLoginScreen} /> */}
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterWelcomeAboardScreen" component={RecruiterWelcomeAboardScreen} />
      {/* <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterMakePaymentScreen" component={RecruiterMakePaymentScreen} />
      {/* AfterAuthentication */}
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="ProfileScreen" component={ProfileScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobListingScreen" component={JobListingScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterListedJob" component={RecruiterListedJob} />
      {/* <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="AdvertisingPlanScreen" component={AdvertisingPlanScreen} /> */}
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false, transitionSpec: { open: config, close: closeConfig }, cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid }} name="EditProfile" component={EditProfile} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobDetails" component={JobDetails} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobApply" component={JobApply} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobApplySuccess" component={JobApplySuccess} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterCandidate" component={RecruiterCandidate} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekerChangePassword" component={JobseekerChangePassword} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekerDeleteAccount" component={JobseekerDeleteAccount} />
      {/* AfterAuthentication */}
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="BottomTabNavigatorScreen" component={BottomTabScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="BottomTabScreenRecruiter" component={BottomTabScreenRecruiter} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="AboutScreen" component={AboutScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="SettingsScreen" component={SettingsScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false , animationEnabled: Platform.OS === 'ios' ? true : false,}} name="JobPostCreation" component={JobPostCreation}/>
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterJobPost" component={RecruiterJobPost} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterEditProfile" component={RecruiterEditProfile} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterSettingsScreen" component={RecruiterSettingsScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="AdvertisingPlanScreen" component={AdvertisingPlanScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="FrequencyScreen" component={FrequencyScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="StatisticsScreen" component={StatisticsScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="CardDetailsScreen" component={CardDetailsScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="AddNewCardScreen" component={AddNewCardScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterChangePassword" component={RecruiterChangePassword} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterDeleteAccount" component={RecruiterDeleteAccount} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false , animationEnabled: Platform.OS === 'ios' ? true : false,}} name="RecruiterEditJobPost" component={RecruiterEditJobPost} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="CandidatesList" component={CandidatesList} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterPlanScreen" component={RecruiterPlanScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="TermConditionScreen" component={TermConditionScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobSeekerCV" component={JobSeekerCV} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterPlanScreenFirst" component={RecruiterPlanScreenFirst} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekerPlanScreen" component={JobseekerPlanScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekerPlanScreenFirst" component={JobseekerPlanScreenFirst} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="JobseekerNotification" component={JobseekerNotification} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterNotifications" component={RecruiterNotifications} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="LocationScreen" component={LocationScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="FeatureJobScreen" component={FeatureJobScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecentJobsScreen" component={RecentJobsScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="RecruiterAdsUpload" component={RecruiterAdsUpload} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="PrivacyPolicyScreen" component={PrivacyPolicyScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="FAQScreen" component={FAQScreen} />
      <RootStackNavigator.Screen options={{ gestureEnabled: false, headerShown: false }} name="StripePayments" component={StripePayments} />
    </RootStackNavigator.Navigator>
  )
}
if (!HomeScreen.instance) {
  const defaultProps = {
    navigation: null,
    id: "HomeScreen"
  };
  const homeScreen = new HomeScreen(defaultProps);
}

const configDeepLink = {
  screens: {
    JobDetails: {
      path: 'jobdetail/:listId',
    },
  },
};
const linking = {
  prefixes: [
    'https://tanujapp.page.link/',
    'tanujapp.page.link://',
  ],
  configDeepLink,
};

// const navigationRef: any = React.createRef();
const isReadyRef: any = React.createRef();

function navigate(name:any, params:any) {
  if (isReadyRef.current && navigationRef.current) {
    // Perform navigation if the app has mounted
    navigationRef.current.navigate(name, params);
  }
}

 function App() {

  // const { handleURLCallback } = useStripe();
  // const handleDynamicLink = async (link: any) => {
  //   if (link?.url) {
  //     const stripeHandled = await handleURLCallback(link.url);
  //     if(stripeHandled){
  //       console.log("Stripe URL Received")
  //     }
  //     const jobIdArr = link?.url?.split("=")?.[1] || "";
  //     const jobId = jobIdArr.split("&")?.[0] || 1;
  //     setTimeout(() => {
  //       navigate('JobDetails', { listId: jobId });
  //     }, 2500)
  //   }
  // };
  const [isNetworkAvailable, setIsNetworkAvailable] = useState(false);

  // useEffect(() => {
  //   const unsubscribe = dynamicLinks().onLink(handleDynamicLink);
  //   return () => unsubscribe();
  // }, []);

  // useEffect(() => {
  //   setTimeout(() => {
  //     dynamicLinks()
  //       .getInitialLink()
  //       .then(link => {
  //         handleDynamicLink(link);
  //       });
  //   }, 500)
  // }, []);

  useEffect(() => {
    return () => {
      isReadyRef.current = false
    };
  }, []);


  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      handleConnectivityChange(state.isConnected);
    });

    return () => {
      unsubscribe()
    };
  }, []);


  const handleConnectivityChange = (isConnected: Boolean | null) => {
    if (isConnected) {
      setIsNetworkAvailable(true);
    } else {
      setIsNetworkAvailable(false);
    }
  };

  const publishableKey = "pk_live_51OltVQKLe8Z4zE7mLyIoradq67oiPWlsDbvIjcc9oe4wLqXHj4noEat98AokngWqFEK4bgtT1DhresfkzVK9PTrJ007mAEVh2J"
  useEffect(() => {
    const unsubscribeOnMessage = messaging().onMessage(async (remoteMessage) => {
      console.log('Notification received while app is in foreground:', remoteMessage);
      // Handle notification while the app is in the foreground
    });

    const unsubscribeOnNotificationOpenedApp = messaging().onNotificationOpenedApp((remoteMessage) => {
      // const openNavigation = remoteMessage?.data?.
      console.log('Notification opened from background:', remoteMessage);
      handleNotification(remoteMessage);
    });

    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log('Initial notification opened:', remoteMessage);
          handleNotification(remoteMessage);
        }
      });

    return () => {
      unsubscribeOnMessage();
      unsubscribeOnNotificationOpenedApp();
    };
  }, []);

  const handleNotification = (remoteMessage) => {
    // Extract information from remoteMessage and navigate accordingly
    const screenToNavigate = remoteMessage?.data?.notify_type
    if (screenToNavigate === "Changed Subscription Plan") {
      navigationRef.current?.navigate("RecruiterPlanScreenFirst")
    } else if (screenToNavigate === "Candidate job application") {
      const jobId = remoteMessage?.data?.redirection_url
      const urlParts = jobId.split('/');
      const id = urlParts[urlParts.length - 1];
      navigationRef.current?.navigate("CandidatesList", { jobId: id })
    } else if (screenToNavigate === "Welcome to iSail") {
      navigationRef.current?.navigate("BottomTabScreenRecruiter")
    }

    else if (screenToNavigate === "New Job Matches Available") {
      navigationRef.current?.navigate("JobListingScreen")
    } else if (screenToNavigate === "Welcome to i-Sail") {
      navigationRef.current?.navigate("JobListingScreen")
    } else if (screenToNavigate === "Application Status changed.") {
      navigationRef.current?.navigate("AppliedJob")
    } else if (screenToNavigate === "Application Confirmation") {
      navigationRef.current?.navigate("AppliedJob")
    }
  };

  
  return (
    <SafeAreaProvider>
    {/*  <StripeProvider publishableKey={publishableKey}
        urlScheme="jobportaltanuj"
        merchantIdentifier="merchant.com.jobportaltanuj"> */}
        <NavigationContainer
          linking={linking}
          ref={navigationRef}
          onReady={() => {
            isReadyRef.current = true;
          }}
        >
          {isNetworkAvailable ? <RootStackScreen /> : <NoInternet />}
        </NavigationContainer>
      {/* </StripeProvider> */}
    </SafeAreaProvider>
  );
};

export default App

