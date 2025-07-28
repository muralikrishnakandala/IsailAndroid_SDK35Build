import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
// Customizable Area Start
import {
  setStorageData
} from "../../../../framework/src/Utilities";
// Customizable Area End
import { Alert } from "react-native";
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
  email: string,
  password: string,
  isVisible: boolean,
  visible: boolean,
  mailerror: boolean,
  creatPassword: string,
  creatPassworderror: boolean,
  confirmPassword: string,
  confirmPassworderror: boolean,
  isValidEmails: boolean,
  isValid: boolean,
  passwordsError: string,
  agree: boolean,
  isLoading: any;
  // Customizable Area End
}
interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}
export default class RecruiterSignupScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  signupRecruiterApiCallId: any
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
      visible: true,
      mailerror: false,
      creatPassword: "",
      creatPassworderror: false,
      confirmPassword: "",
      confirmPassworderror: false,
      isValidEmails: true,
      isValid: true,
      passwordsError: "",
      agree: false,
      isLoading: false,
      // Customizable Area End
    };

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  // Customizable Area Start
  /*istanbul ignore next*/
  signupSuccessCallBack = async (responseJson: any) => {
    console.log("@@@ signup recruiter success call back ======", responseJson)
    await setStorageData("authToken", responseJson?.meta?.token);
    await setStorageData("userEmail", responseJson?.data?.attributes?.email)
    await setStorageData("userId", (responseJson?.data?.id).toString())
    this.setState({ isLoading: false })
    this.props.navigation.navigate("SignupRecruiterScreen")
  };
  /*istanbul ignore next*/
  signupFailureCallBack = (error: any) => {
    Alert.alert("iSail", error.errors[0].account)
    this.setState({ isLoading: false })
  };


  //================== API Function Call ==================
  /*istanbul ignore next*/
  apiCall = async (data: any) => {
    const { contentType, method, endPoint, body } = data;

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    const header = {
      "Content-Type": contentType,
    };

    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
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
  async receive(from: string, message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      let errorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      );

      if (responseJson && !responseJson.errors) {
        if (apiRequestCallId === this.signupRecruiterApiCallId) {
          this.signupSuccessCallBack(responseJson);
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.signupRecruiterApiCallId) {
          this.signupFailureCallBack(responseJson);
        }
      }
      else {
        this.parseApiCatchErrorResponse(errorReponse);
      }
    }
    // Customizable Area End
  }


  async componentDidMount() {
    // Customizable Area Start
    // Customizable Area End
  }
  /*istanbul ignore next*/
  apiRecruiterSignUpFunction = async () => {
    const { email, password, confirmPassword } = this.state

    if (email === "") {
      this.setState({ mailerror: true, isValidEmails: false })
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
      this.setState({ isLoading: true })
      let httpBody = {
        data:
        {
          type: "email_account",
          privacy_policy: true,
          attributes:
          {
            account_role: "Recruiter",
            email: this.state.email,
            password: this.state.password,
            password_confirmation: this.state.confirmPassword
          }
        }
      }
      this.signupRecruiterApiCallId = await this.apiCall({
        contentType: "application/json",
        method: "POST",
        endPoint: 'accounts',
        body: httpBody,
      });
    }
  }
  goBack = () => {
    this.props.navigation.goBack()
  }
  passImage = () => {
    this.setState({ isVisible: !this.state.isVisible })
  }
  passTogglImage = () => {
    this.setState({ visible: !this.state.visible })
  }

  loginLinkButton = () => {
    this.props.navigation.navigate("LoginScreen")
  }

  termCondition = () => {
    this.props.navigation.navigate("TermConditionScreen")
  }
  privcyPolicy = () => {
    this.props.navigation.navigate("PrivacyPolicyScreen")
  }
  agreeImage = () => {
    this.setState({ agree: !this.state.agree })
  }

  validationsEmail = (email: string) => {
    const emailPatterns = configJSON.emailReg;
    return emailPatterns.test(email)
      ;
  };

  handleEmailChange = (email: string) => {
    const lowerCaseEmail = email.toLowerCase();
    const isValid = this.validationsEmail(lowerCaseEmail);
    this.setState({ email: lowerCaseEmail, isValidEmails: isValid });
  };
  validationsPassword = (password: string) => {

    const patterns = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    return patterns.test(password);
  };
  
  handlePasswordChange = (password: string) => {
    const isValid = this.validationsPassword(password);
    this.setState({
      password, passwordsError: isValid
        ? ''
        : '*Password must be at least 8 characters, and contain an uppercase, a lowercase, a number, a special character',
    });
  };
  // Customizable Area End
}