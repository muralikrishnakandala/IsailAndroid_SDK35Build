import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
// Customizable Area Start
import {
  setStorageData
} from "../../../../framework/src/Utilities";
import { Alert } from "react-native";
interface Data {
  data: Subscription[];
}
interface Subscription {
  id: string;
  type: string;
  attributes: {
    name: string;
    price: string;
    description: {
      [key: string]: string;
    };
    valid_for: number;
    advertisement_type: boolean;
    max_advertisements: number | null;
    active: boolean;
    for_recruiter: boolean;
    expired: string | null;
    image_link: string | null;
    subscribed: boolean;
    next_billing_date: string | null;
  };
}
// Customizable Area End
export const configJSON = require("../config");
export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  route: any
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  email: any,
  password: string,
  isVisible: boolean,
  conpassword: string,
  visible: boolean,
  mailerror: boolean,
  creatPassword: string,
  creatPassworderror: boolean,
  confirmPassword: string,
  confirmPassworderror: boolean,
  emailID: string,
  pasword: string,
  isValidEmail: boolean,
  phoneNumber: '',
  isValid: true,
  passwordError: string,
  agree: boolean,
  isLoader: boolean,
  isLoading:boolean;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SignupScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  signupApiCallId: any
  confirmApiCallId: any
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    this.receive = this.receive.bind(this);
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials),
    ];
    // Customizable Area End

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      email: "",
      password: "",
      isVisible: true,
      conpassword: "",
      visible: true,
      mailerror: false,
      creatPassword: "",
      creatPassworderror: false,
      confirmPassword: "",
      confirmPassworderror: false,
      emailID: "",
      pasword: "",
      isValidEmail: true,
      phoneNumber: '',
      isValid: true,
      passwordError: "",
      agree: false,
      isLoader: false,
      isLoading:false
      // Customizable Area End
    };
    // Customizable Area Start
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    // Customizable Area End
  }
  // Customizable Area Start
  //================== API Function Call ==================
  /* istanbul ignore next */
  apiCall = async (data: any) => {

    const { contentType, method, endPoint, body } = data;
    const header = {
      "Content-Type": contentType,
    };

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endPoint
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
  async receive(from: string, message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      let errorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      );
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      if (responseJson && !responseJson.errors) {
        this.responseSucessCallApis(apiRequestCallId, responseJson)
        
      } else if (responseJson && responseJson.errors) {
        this.responseErrorsCellApis(apiRequestCallId, responseJson)
      }
      else {
        this.parseApiCatchErrorResponse(errorReponse);
      }
    }
    // Customizable Area End
  }
  /*istanbul ignore next*/
  signupSuccessCallBack = async (responseJson: any) => {
    this.setState({ isLoader: false,password:"",email:"",confirmPassword:"" })
    await setStorageData("authToken", responseJson?.meta?.token);
    await setStorageData("userId", (responseJson?.data?.id).toString())
    await setStorageData("userType", "oppurtunity")
    await setStorageData("userEmail", responseJson?.data?.attributes?.email)
    this.props.navigation.navigate("SignupDetailScreen")

  };

  signupFailureCallBack = (error: any) => {
    this.setState({ isLoader: false })
    Alert.alert("iSail", error.errors[0].account)
  };
  agreed = () => {
    this.setState({ agree: !this.state.agree })
  }
  /*istanbul ignore next*/
  apiJobseekerSignUptFunction = async () => {
    //this.setState({ isLoading: true })
    const { email, password, confirmPassword } = this.state

    if (email === "") {
      this.setState({ mailerror: true, isValidEmail: false })
      return true
    }
    if (password.length < 8) {
      this.setState({ creatPassworderror: true })
      return true
    }
    if (password !== confirmPassword) {
      this.setState({ confirmPassworderror: true })
      return true
    }
    if (this.state.agree === false) {
      alert("Please select Terms & conditions")
    }
    else {
      let httpBody = {
        data: {
          type: "email_account",
          privacy_policy: true,
          attributes: {
            account_role: "Jobseeker",
            email: this.state.email,
            password: this.state.password,
            password_confirmation: this.state.confirmPassword,
          }
        }
      }
      this.signupApiCallId = await this.apiCall({
        contentType: "application/json",
        method: "POST",
        endPoint: 'accounts',
        body: httpBody,
      });
      this.setState({ isLoader: true })
    }
  }
  loginBtn = () => {
    this.props.navigation.navigate("LoginScreen", {
      type: "oppurtunity"
    })
  }
  terms = () => {
    this.props.navigation.navigate("TermConditionScreen")
  }
  privy = () => {
    this.props.navigation.navigate("PrivacyPolicyScreen")
  }
  responseSucessCallApis = async (apiRequestCallId: any, responseJson: any) => {
    console.log("responseJson=======>", responseJson)
    if (apiRequestCallId === this.signupApiCallId) {
      this.signupSuccessCallBack(responseJson)
    }
 }
 responseErrorsCellApis = async (apiRequestCallId: any, responseJson: any) => {
  console.log("errorresponse=======>", responseJson)
  if (apiRequestCallId === this.signupApiCallId) {
          this.signupFailureCallBack(responseJson)
        }
}
  // Customizable Area End
}
