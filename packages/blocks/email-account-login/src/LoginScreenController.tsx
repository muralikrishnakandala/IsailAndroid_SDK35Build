import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";
import { Alert } from "react-native";

// Customizable Area Start
import {
  setStorageData
} from "../../../framework/src/Utilities";
import messaging from "@react-native-firebase/messaging";
import { CommonActions } from "@react-navigation/native";
import { removeStorageData } from "../../../framework/src/Utilities";
// Customizable Area End

export const configJSON = require("./config");

export interface Props {
  navigation: any;
  id: string;
  route: any
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  isButton: boolean;
  isYummy: boolean,
  email: any,
  password: string,
  isVisible: boolean,
  visible: boolean,
  mailerror: boolean,
  creatPassworderror: boolean,
  emailId: string,
  pasword: string,
  isValidEmail: boolean,
  passwordError: string,
  isLoading: any;
  deviceToken: any;
  token: any;
  blankPassword:boolean;
  passwordBlankString:string
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class LoginScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  loginApiCallId: any;
  deviceTokenApiCallId: any;
  _unsubscribeFocus:any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);


    this.state = {
      // Customizable Area Start
      isButton: false,
      isYummy: false,
      timeout: configJSON.timeout,
      email: "",
      password: "",
      isVisible: true,
      visible: false,
      mailerror: false,
      creatPassworderror: false,
      emailId: "",
      pasword: "",
      isValidEmail: true,
      passwordError: "",
      isLoading: false,
      deviceToken: '',
      token: '',
      blankPassword:false,
      passwordBlankString:""
      // Customizable Area End
    };
    // Customizable Area Start
    this.receive = this.receive.bind(this);
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials),
    ];
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
    // Customizable Area End
   
  }
  /* istanbul ignore next */
  async componentDidMount() {
    // Customizable Area Start
    removeStorageData("CVData");
    this.requestUserPermission();
    this.notificationListner();
    setTimeout(() => {
      this.setState({ isYummy: true })
    }, 3000);
    setTimeout(() => {
      this.setState({ isButton: true })
    }, 6000);
    this._unsubscribeFocus = this.props.navigation.addListener("focus", () => {
      this.setState({ isButton: false,
        isYummy: false,
        timeout: configJSON.timeout,
        email: "",
        password: "",
        isVisible: true,
        visible: false,
        mailerror: false,
        creatPassworderror: false,
        emailId: "",
        pasword: "",
        isValidEmail: true,
        passwordError: "",
        isLoading: false,
        deviceToken: '',
        token: '',
        blankPassword:false,
        passwordBlankString:""})
    });

    console.log(this.props, "propssssssssssss")
    // Customizable Area End
  }

  async componentWillUnmount(): Promise<void> {
    if (this._unsubscribeFocus) {
      this._unsubscribeFocus(); 
    }
  }

  visibleButton = () => {
    this.setState({ isVisible: !this.state.isVisible })
  }
  /*istanbul ignore next*/
  async receive(from: string, message: Message) {
    // Customizable Area Start
    console.log("@@@ API MESSAGE Login =================", message);
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let loginResponseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      let loginErrorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      );

      if (loginResponseJson) {
        if (apiRequestCallId === this.loginApiCallId) {
                   this.loginSuccessCallBack(loginResponseJson);
        }
        if (apiRequestCallId === this.deviceTokenApiCallId) {
          console.log(loginResponseJson, "successsss")
        }
      } else if (loginResponseJson && loginResponseJson.errors) {
        if (apiRequestCallId === this.loginApiCallId) {
          this.loginFailureCallBack(loginResponseJson);

        }
      }
      else {
        this.parseApiCatchErrorResponse(loginErrorReponse);
      }
    }
    // Customizable Area End
  }

  // Customizable Area Start
  //================== API Function Call ==================

  loginScreenApiCall = async (data: any) => {
    const { contentType, method, endPoint, body, token } = data;

    const header = {
      "Content-Type": contentType,
      token
    };

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    body &&
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(body)
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };
  /*istanbul ignore next*/
  apiLoginFunction = async () => {
    const { email, password,passwordBlankString } = this.state

    if (email === "") {
      this.setState({ mailerror: true, isValidEmail: false })
      return true
    }

    if (password.length < 8) {
      this.setState({ creatPassworderror: true })
    } 
    if(passwordBlankString === ''){
      this.setState({blankPassword:true})
    }else {
      this.setState({ isLoading: true })
      let httpBody = {
        data: {
          type: "email_account",
          attributes: {
            account_role: this.props.route?.params?.type === 'oppurtunity' ? "Jobseeker" : 'Recruiter',
            email: this.state.email,
            password: this.state.password
          }
        }
      }
      this.loginApiCallId = await this.loginScreenApiCall({
        contentType: "application/json",
        method: "POST",
        endPoint: 'login',
        body: httpBody,
      })
    }
  }

  /*istanbul ignore next*/
  loginSuccessCallBack = async (responseJson: any) => {
    if (responseJson?.errors) {
      Alert.alert(responseJson?.errors[0]?.failed_login)
    }
    this.setState({ isLoading: false })
    await setStorageData("authToken", responseJson?.meta?.token);
    await setStorageData("userType", this.props.route?.params?.type)
    await setStorageData("userEmail", responseJson?.data?.attributes?.email)
    await setStorageData("userId", (responseJson?.meta?.id).toString())
    const token = responseJson?.meta?.token
    this.setState({ token: token })
    await setStorageData("notifyUser", JSON.stringify(responseJson?.account?.notify));
    this.setState({ email: "", password: "" })
    if(responseJson.account.signup_plan_taken){
    await setStorageData("isLoggedIn", "true");
      if (this.props.route?.params?.type === 'oppurtunity') {
        this.props.navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              { name: 'BottomTabNavigatorScreen' }
            ],
          })
        );
        this.deviceTokenApiFunction();
      } else {
        this.props.navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              { name: 'BottomTabScreenRecruiter' }
            ],
          })
        );
        this.deviceTokenApiFunction();
      }
    }else if(!responseJson.account.offline){
      Alert.alert('', "You haven't completed registration yet. Please complete it, and then try to log in again.", [
        {
          text:"Cancel",
          onPress:()=>this.props.navigation.navigate("LoginScreen")
         },
        { text: 'Continue', 
         onPress: () => {
          this.props.navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                { name: 'JobSeekerCV' }
              ],
            })
          );
          this.deviceTokenApiFunction();
         }
        },
       
      ]);
    }else{
      Alert.alert('', "Your account has been sent for verification. iSail team will contact you soon.", [
        { text: 'Ok', 
         onPress: () => this.props.navigation.navigate("LoginScreen")
       },
      ]);
    }
  };

  loginFailureCallBack = async (responseJson: any) => {
    console.log("asdfghj", responseJson)
    Alert.alert("Error", responseJson.errors[0].failed_login)
    this.setState({ isLoading: false })
  };

  /* istanbul ignore next */
  requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      console.log('Authorization status in Login:', authStatus);
      this.getFCMTokenOfLogin();
    }
  }

  backButton = () => {
    this.props.navigation.goBack()
  }
  signup1 = () => {
    removeStorageData("CVData");
    if (this.props.route?.params?.type === 'oppurtunity') {
      this.props.navigation.navigate("SignupScreen")
    } else {
      this.props.navigation.navigate("RecruiterSignupScreen")
    }
  }

  validatePassword = (password: string) => {

    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    return pattern.test(password);
  };

  handlePasswordChange = (password: string) => {
    const isValid = this.validatePassword(password);
    this.setState({
      passwordBlankString:password,
      blankPassword:false,
      password, passwordError: isValid
        ? ''
        : '*Incorrect password, try again',
    });
  };

  validateEmail = (email: any) => {

    const emailPattern = configJSON.emailReg;
    return emailPattern.test(email)
      ;
  };

  handlesEmailChange = (email: string) => {
    const lowerCaseEmail = email.toLowerCase();
    const isValid = this.validateEmail(lowerCaseEmail);
    this.setState({ email: lowerCaseEmail, isValidEmail: isValid });
  };

  /* istanbul ignore next */
  notificationListner = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state in Login:',
        remoteMessage.notification,
      );
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state in Login:',
            remoteMessage.notification,
          );
        }
      });
    messaging().onMessage(async remoteMessage => {
      console.log("notification on frogroud state..... in Login", remoteMessage)
    })
  }

  /* istanbul ignore next */
  getFCMTokenOfLogin = async () => {
    try {
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      if (token) {
        console.log("FCM Token of Login:", token);
        const deviceToken = token
        this.setState({ deviceToken: deviceToken })
      } else {
        console.log("No FCM token available in Login.");
      }
    } catch (error) {
      console.error("Error getting FCM token in Login:", error);
    }
  };

  deviceTokenApiFunction = async () => {
    this.deviceTokenApiCallId = await this.loginScreenApiCall({
      contentType: "application/json",
      method: "POST",
      endPoint: `save_device_token?device_id=${this.state.deviceToken}`,
      token: this.state.token
    });
  }
  // Customizable Area End
  // Customizable Area Start

}
// Customizable Area End