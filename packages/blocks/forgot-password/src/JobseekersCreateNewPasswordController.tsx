import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
// Customizable Area End

export const configJSON = require("./config");

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  route: any
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  newPassword: any,
  NewPassword: any,
  ConfirmPassword: any,
  EmailOTP: string,
  gmail: string,
  authToken: string,
  password: string,
  otp: any,
  token: string,
  isLoading1:boolean;
  newPasswordAuth:any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekersCreateNewPasswordController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  newPassApiCallId: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);
    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.AccoutLoginSuccess),
      getName(MessageEnum.RestAPIResponceMessage)
      // Customizable Area Start
      // Customizable Area End
    ];

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      newPassword: "",
      NewPassword: "",
      ConfirmPassword: "",
      EmailOTP: "",
      gmail: "",
      authToken: "",
      password: "",
      otp: "",
      token: "",
      isLoading1:false,
      newPasswordAuth:'',
      // Customizable Area End
    };

    // Customizable Area Start
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async componentDidMount() {
    /*istanbul ignore next*/
    this.setState({ token: this.props?.route?.params?.otpToken ?? "" })
  }
  //istanbul ignore next
  async receive(from: string, message: Message) {
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      )

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      )
      let errorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      )

      if (apiRequestCallId === this.newPassApiCallId) {
        if (responseJson && responseJson.data) {
          this.signupSuccessCallBack(responseJson)
        } else if (responseJson && responseJson.errors) {
          this.signupFailureCallBack(responseJson, errorReponse)
        }
      }
    }
  }

  // Customizable Area Start


  //================== API Function Call ==================
  //istanbul ignore next
  apiCall = async (data: any) => {
    const { contentType, method, endPoint, body } = data;

    const header = {
      "Content-Type": contentType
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

  //istanbul ignore next
  resetNewPasswordFunction = async () => {
    if (this.state.NewPassword === '' && !this.state.newPasswordAuth) {
      alert("Please create new password")
      return;
    }
    if (this.state.NewPassword.length < 8) {
      this.setState({ newPasswordAuth: "New Password should be greater than 8 characters" })
    } 
    else if (this.state.ConfirmPassword === '') {
      alert("Please enter confirm password")
      return;
    }
    else if (this.state.NewPassword !== this.state.ConfirmPassword) {
      alert("New Password doesn't match with Confirm Password")
      return;
    }
    else if (this.state.EmailOTP === '') {
      alert("Please enter email OTP")
      return;
    }
    else {
      this.setState({isLoading1:true})
      let httpBody = {
        data: {
          token: this.state.token,
          otp_code: this.state.EmailOTP,
          new_password: this.state.NewPassword,
          new_password_confirmation: this.state.ConfirmPassword
        }
      }
      this.newPassApiCallId = await this.apiCall({
        contentType: "application/json",
        method: "POST",
        endPoint: 'password',
        body: httpBody,
      });
    }
  }
  /*istanbul ignore next*/
  signupSuccessCallBack = async (responseJson: any) => {
    this.setState({isLoading1:false})
    this.props.navigation.navigate("LoginScreen", {
      type: this.props.route?.params?.type
    })
  };
  /*istanbul ignore next*/
  signupFailureCallBack = (responseJson: any, errorReponse: any) => {
    this.setState({isLoading1:false})
    alert(responseJson?.errors?.[0]?.otp??"Error creating a new password")
  };

  backButton = () => {
    this.props.navigation.goBack()
  }
/*istanbul ignore next*/
  validatePassword = (NewPassword: string) => {

    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    return pattern.test(NewPassword);
  };
/*istanbul ignore next*/
  handlePasswordChange = (NewPassword: string) => {
    const isValid = this.validatePassword(NewPassword);
    this.setState({
      NewPassword, newPasswordAuth: isValid
        ? ''
        : '*Incorrect new password, try again',
    });
  };
  // Customizable Area End
}