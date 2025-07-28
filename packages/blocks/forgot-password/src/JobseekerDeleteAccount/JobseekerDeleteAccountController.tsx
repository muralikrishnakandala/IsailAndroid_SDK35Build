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
  currentPassword: any;
  newPassword: any;
  confirmNewPassword: any;
  modalVisible: boolean;
  checked: any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekerDeleteAccountController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiGetAccessUpdateCallId: any;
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
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
      modalVisible: false,
      checked: "first"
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
      let responseJobSeekerDeleteJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      switch (apiRequestCallId) {
        case this.apiGetAccessUpdateCallId:
          if (
            responseJobSeekerDeleteJson &&
            !responseJobSeekerDeleteJson.errors
          ) {
            this.deleteAccountSuccesscallBack(responseJobSeekerDeleteJson);
          } else {
            this.deleteAccountFailurecallBack(responseJobSeekerDeleteJson);
          }
          break;
        case this.apiGetDeactivateCallId:
          if (
            responseJobSeekerDeleteJson &&
            !responseJobSeekerDeleteJson.errors
          ) {
            this.deactiveAccountSuccesscallBack(responseJobSeekerDeleteJson);
          } else {
            this.deactiveAccountFailurecallBack(responseJobSeekerDeleteJson);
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
  apiCallDelete = async (data: any) => {
    const { contentType, method, endPoint, body } = data;
    /* istanbul ignore next */
    {
      const authToken = await StorageProvider.get("authToken");
      const header = {
        "Content-Type": contentType,
        authToken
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
    }
  };

  functionOfContinueButton = async () => {
    if (this.state.checked === "second") {
      this.deleteAccountApi()
    } else if (this.state.checked === "first") {
      this.deactiveAccountApi();
    }
  };

  // ========================== Get Acess Token API ===============================
  /* istanbul ignore next */
  deleteAccountApi = async () => {
    let token = await StorageProvider.get("authToken");
    this.apiGetAccessUpdateCallId = await this.apiCallDelete({
      method: "DELETE",
      endPoint: `accounts?token=${token}`
    });
  };
  /* istanbul ignore next */
  deactiveAccountApi = async () => {
    let token = await StorageProvider.get("authToken");
    this.apiGetDeactivateCallId = await this.apiCallDelete({
      method: "PUT",
      endPoint: `accounts/deactivate?token=${token}`
    });
  };

  deleteAccountSuccesscallBack = async (responce: any) => {
    this.removeDetails()
    this.setState({modalVisible: true});
    this.props.navigation.navigate("OnboardingScreen");


  };
  deleteAccountFailurecallBack = async (responce: any) => {
    console.log(responce, "deleteAccountFailurecallBack??");
  };

  deactiveAccountSuccesscallBack = async (responce: any) => {
    this.removeDetails()
    this.props.navigation.navigate("OnboardingScreen");
    this.setState({modalVisible: true});
  };

  deactiveAccountFailurecallBack = async (responce: any) => {
    console.log(responce, "deactiveAccountFailurecallBack??");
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
  removeDetails=async()=>{
    await StorageProvider.remove("isLoggedIn")
    await StorageProvider.remove("screenName")
}
  // Customizable Area End
}
