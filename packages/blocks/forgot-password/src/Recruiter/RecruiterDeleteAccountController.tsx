//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { Alert } from "react-native";
// Customizable Area End

export const configJSON = require("../config");
export let splashClientSDKObj: any = null;

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  txtInputValue: string;
  txtSavedValue: string;
  enableField: boolean;
  // Customizable Area Start
  confirmNewPassword: any;
  modalVisible: boolean;
  checked: any;
  currentPassword: any;
  newPassword: any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterDeleteAccountController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiGetAccessdeleteCallId: any;
  apiGetDeactivateCallId: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials)
      // Customizable Area Start
      // Customizable Area End
    ];

    this.state = {
      txtInputValue: "",
      txtSavedValue: "A",
      enableField: false,
      // Customizable Area Start
      confirmNewPassword: "",
      modalVisible: false,
      checked: "first",
      currentPassword: "",
      newPassword: ""
      // Customizable Area End
    };
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    // Customizable Area End
  }
  /* istanbul ignore next */
  async componentDidUpdate() {
    // Customizable Area Start
    this.timeOutFunction();
    // Customizable Area End
  }
  //============================== API Call Function ==============================
  /* istanbul ignore next */
  async receive(from: any, message: any) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      switch (apiRequestCallId) {
        case this.apiGetAccessdeleteCallId:
          if (responseJson && !responseJson.errors) {
            this.deleteAccountSuccesscallBack1(responseJson);
          } else {
            this.deleteAccountFailurecallBack(responseJson);
          }
          break;
        case this.apiGetDeactivateCallId:
          if (responseJson && !responseJson.errors) {
            this.deactiveAccountSuccesscallBack(responseJson);
          } else {
            this.deactiveAccountFailurecallBack(responseJson);
          }
          break;
        default:
          // Handle any other cases if needed
          break;
      }
    }
    // Customizable Area End
  }

  //============================== All API Recieve Function ==============================
  apiCallDelete1 = async (data: any) => {
    const { contentType, method, endPointRec, body } = data;
    /* istanbul ignore next */
    {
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
        endPointRec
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
    }
  };

  functionOfContinueButton1 = async () => {
    if (this.state.checked === "second") {
      this.deleteAccountApi1();
    } else if (this.state.checked === "first") {
      this.deactiveAccountApi1();
    }
  };

  // ========================== Get Acess Token API ===============================
  /* istanbul ignore next */
  deleteAccountApi1 = async () => {
    let token = await StorageProvider.get("authToken");
    this.apiGetAccessdeleteCallId = await this.apiCallDelete1({
      method: "DELETE",
      endPointRec: `accounts?token=${token}`
    });
  };
  /* istanbul ignore next */
  deactiveAccountApi1 = async () => {
    let token = await StorageProvider.get("authToken");
    this.apiGetDeactivateCallId = await this.apiCallDelete1({
      method: "PUT",
      endPointRec: `accounts/deactivate?token=${token}`
    });
  };

  deleteAccountSuccesscallBack1 = async (responce: any) => {
    this.removeUserDetails()
    this.setState({ modalVisible: true });
    this.props.navigation.navigate("OnboardingScreen");
  };
  deleteAccountFailurecallBack = async (responce: any) => {
  };

  deactiveAccountSuccesscallBack = async (responce: any) => {
   this.removeUserDetails()
    this.setState({ modalVisible: true });
    this.props.navigation.navigate("OnboardingScreen");
  };

  deactiveAccountFailurecallBack = async (responce: any) => {
  };
  timeOutNavigationFunction = async () => {
    this.setState({ modalVisible: false })
  }
  /* istanbul ignore next */
  timeOutFunction = async () => {
    if (this.state.modalVisible) {
      setTimeout(() => { this.timeOutNavigationFunction() }, 3000)
    }
  }
  // Customizable Area Start
  removeUserDetails=async()=>{
    await StorageProvider.remove("isLoggedIn")
    await StorageProvider.remove("screenName")
}
  // Customizable Area End
}
