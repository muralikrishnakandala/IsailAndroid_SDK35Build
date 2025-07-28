//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import { getStorageData } from "../../../../framework/src/Utilities";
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
  avilable: boolean,
  notAvailable: boolean,
  activeSlide: any,
  token: string,
  subscriptions: any,
  isLoading: boolean,
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SignupYourPlanScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  _carousel: any;
  getSubscriptionApiCall: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      avilable: false,
      notAvailable: false,
      activeSlide: 0,
      token: "",
      subscriptions: [],
      isLoading: true
      // Customizable Area End
    };

    // Customizable Area Start
    this._carousel = null;
    this.subScribedMessages = [
      getName(MessageEnum.SessionResponseMessage),
      getName(MessageEnum.RestAPIResponceMessage),
    ];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async receive(from: string, message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      const responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (responseJson && responseJson.data) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.getSubscriptionsSuccessCallBack(responseJson);
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.getSubscriptionsFailCallBack(responseJson);
        }
      }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getSubscriptions()
    // Customizable Area End
  }

  // Customizable Area Start
  getSubscriptionsSuccessCallBack = async (responseJson: any) => {
    this.setState({ subscriptions: responseJson.data, isLoading: false })
  }

  getSubscriptionsFailCallBack = async (responseJson: any) => {
    this.setState({ isLoading: false })
  }

  apiCall = async (data: any) => {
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

  /* istanbul ignore next */
  getSubscriptions = async () => {
    const token = await getStorageData("authToken");
    this.setState({ isLoading: true })
    this.getSubscriptionApiCall = await this.apiCall({
      method: "GET",
      endPoint: `subscriptions?token=${token}`,
      token: token
    });
  }

  makePayment = async () => {
    this.props.navigation.navigate("MakePaymentScreen", { subscriptionId: this.state.subscriptions[this.state.activeSlide]?.id ?? "", isRecruiter: this.props.route?.params?.isRecruiter ?? "",subscriptionPrice: this.state.subscriptions[this.state.activeSlide].attributes?.price ?? "",planName:this.state.subscriptions[this.state.activeSlide].attributes?.name, screenNameForExpiry:this.props.route?.params?.screenNameForExpiry,recruiterOfChangePlan:this.props.route?.params?.recruiterOfChangePlan,
    screenNameForExpiryJobseeker:this.props.route?.params?.screenNameForExpiryJobseeker,jobseekerOfChangePlan:this.props.route?.params?.jobseekerOfChangePlan,})
  }
  // Customizable Area End
}