//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { Alert } from "react-native";
// Customizable Area End

export const configJSON = require("../config");

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  avilable: boolean,
  notAvailable: boolean,
  activeSlide: any,
  subscriptions: any,
  isLoading: boolean,
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterPlanScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  _carousel: any;
  getSubscriptionApiCall: string = "";
  changePlanSubscriptionApiCall: string = "";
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
      subscriptions: [],
      isLoading: true,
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
    /* istanbul ignore next */
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );


      const responseJson7 = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (responseJson7 && responseJson7.data) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.getSubscriptionsRecSuccessCallBack(responseJson7);
        }
      } else if (responseJson7 && responseJson7.errors) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.getSubscriptionsRecFailCallBack(responseJson7);
        }
      }
      if (apiRequestCallId === this.changePlanSubscriptionApiCall) {
        this.handleCheckChangePlanAPI(responseJson7)
      }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getSubscriptions();
    // Customizable Area End
  }

  // Customizable Area Start
  getSubscriptionsRecSuccessCallBack = async (responseJson7: any) => {
        this.setState({ isLoading: false })
    this.setState({ subscriptions: responseJson7.data, isLoading: false })

  }

  getSubscriptionsRecFailCallBack = async (responseJson7: any) => {
    this.setState({ isLoading: false })
  }

  /* istanbul ignore next */
  apiCallRecPlan = async (data: any) => {
    const { contentType, methodRecPlan, endPointRecPlan, bodyRecPlan, token } = data;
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
      endPointRecPlan
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      methodRecPlan
    );
    bodyRecPlan &&
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(bodyRecPlan)
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };

  getSubscriptions = async () => {
    let screenName = this.props.route.params.screenName;
    const token = await StorageProvider.get("authToken");
    this.setState({ isLoading: true })
    /* istanbul ignore next */
    this.getSubscriptionApiCall = await this.apiCallRecPlan({
      methodRecPlan: "GET",
      endPointRecPlan: screenName == "subscriptionPlan" ? 'subscriptions':'subscriptions/advertisement_plan_list',
      token: token
    });
  }

  /* istanbul ignore next */
  changePlanSubscription = async (id: string) => {
    let screenName = this.props.route.params.screenName;
    if(screenName == "subscriptionPlan"){
      const token = await StorageProvider.get("authToken");
      this.changePlanSubscriptionApiCall = await this.apiCallRecPlan({
        methodRecPlan: "PUT",
        endPointRecPlan: `change_plan?token=${token}&subscription_id=${id}`,
        token: token
      });
    } else {
        this.props.navigation.navigate("MakePaymentScreen", {
          subscriptionId: this.state.subscriptions[this.state.activeSlide]?.id ?? "", 
          subscriptionPrice: this.state.subscriptions[this.state.activeSlide].attributes?.price ?? "",
          planName:this.state.subscriptions[this.state.activeSlide].attributes?.name,
          screenName:this.props.route?.params?.screenName,
          isRecruiter: "recruiter",
        })
    }
  }

  /* istanbul ignore next */
  handleCheckChangePlanAPI = (response: any) => {
    if (response) {
      if (response.error) {
        Alert.alert(response.error)
      }
      else if (response.errors) {
        Alert.alert(JSON.stringify(response.errors))
      }
      else {
        this.props.navigation.navigate("MakePaymentScreen", {
          subscriptionId: this.state.subscriptions[this.state.activeSlide]?.id ?? "", 
          isRecruiter: this.props.route?.params?.isRecruiter ?? "",
          planData:response.data,
          subscriptionPrice: this.state.subscriptions[this.state.activeSlide].attributes?.price ?? "",
          planName:this.state.subscriptions[this.state.activeSlide].attributes?.name,
        })
      }
    }
  }
  // Customizable Area End
}