import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
  getName
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";
import { Alert } from "react-native";
// Customizable Area Start
// Customizable Area End
export const configJSON = require("./config");

export interface Props {
  navigation: any;
  id: string;
  route: any;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  email: any;
  Email: string;
  EmailOTP: string;
  token: string;
  isValidEmail: boolean;
  isLoading: boolean;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekersResetPasswordController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  gmailApiCallId: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.AccoutLoginSuccess),
      getName(MessageEnum.RestAPIResponceMessage)
      // Customizable Area End
      // Customizable Area Start
      // Customizable Area End
    ];

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      email: "",
      Email: "",
      EmailOTP: "",
      token: "",
      isValidEmail: true,
      isLoading:false,
      // Customizable Area End
    };
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

    // Customizable Area Start
    // Customizable Area End
  }

  /*istanbul ignore next*/
  async receive(from: string, message: Message) {
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      let errorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      );

      if (responseJson && !responseJson.errors) {
        if (apiRequestCallId === this.gmailApiCallId) {
          this.signupSuccessCallBack(responseJson);
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.gmailApiCallId) {
          this.signupFailureCallBack(responseJson);
        }
      } else {
        this.parseApiCatchErrorResponse(errorReponse);
      }
    }
  }
  // Customizable Area Start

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
  // Customizable Area End
  // Customizable Area Start

  resetPasswordFunction = async () => {
    //this.setState({ isLoading: true })
    /*istanbul ignore next*/
    if (this.state.email === "") {
      alert("Please enter your email ID");
    } else {
      this.setState({isLoading:true})
      let httpBody = {
        data: {
          type: "email_account",
          attributes: {
            email: this.state.email,
            activated: true
          }
        }
      };

      this.gmailApiCallId = await this.apiCall({
        contentType: "application/json",
        method: "POST",
        endPoint: "otp",
        body: httpBody
      });
    }
  };
  /*istanbul ignore next*/
  signupSuccessCallBack = async (responseJson: any) => {
    this.setState({isLoading:false})
    this.props.navigation.navigate("JobseekersCreateNewPassword", {
      otpToken: responseJson.meta.token,
      type:this.props.route?.params?.Type
    });
  };
  signupFailureCallBack = (responseJson: any) => {
    this.setState({isLoading:false})
    Alert.alert("Error", responseJson.errors[0].otp);
  };

  goBack = () => {
    this.props.navigation.goBack();
  };
  // Customizable Area End
}
