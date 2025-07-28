
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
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
  subscriptions: any,
  isLoading: boolean,
  activeSlide: any;
  expired:any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterPlanScreenFirstController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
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
      subscriptions: {},
      isLoading: true,
      activeSlide: 0,
      expired:true,
      // Customizable Area End
    };

    // Customizable Area Start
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


      const responseJsonPlanFirst = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (apiRequestCallId === this.getSubscriptionApiCall) {
        if (responseJsonPlanFirst) {
          this.handleSubscriptionApi(responseJsonPlanFirst)
        }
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
  /*istanbul ignore next*/
  handleSubscriptionApi(responsePlan: any) {
    if (responsePlan) {
      if (responsePlan.data) {
        this.getSubscriptionsRecPlanFirstSuccessCallBack(responsePlan);
      }
      else if (responsePlan.errors) {
        this.getSubscriptionsRecPlanFirstFailCallBack(responsePlan);
      }
    }
  }


  /*istanbul ignore next*/
  getSubscriptionsRecPlanFirstSuccessCallBack = async (responseJson7: any) => {
    this.setState({ isLoading: false })
    if (!responseJson7.error) {
      const expired = responseJson7.data.attributes.expired
      this.setState({ subscriptions: responseJson7.data, isLoading: false ,
        expired:expired 
      })
    }
  }

  getSubscriptionsRecPlanFirstFailCallBack = async (responseJson7: any) => {
    this.setState({ isLoading: false })
  }

  /*istanbul ignore next*/
  apiCallRecPlanFirst = async (data: any) => {
    const { contentType, methodRecPlanFirst, endPointRecPlanFirst, bodyRecPlanFirst, token } = data;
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
      endPointRecPlanFirst
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      methodRecPlanFirst
    );
    bodyRecPlanFirst &&
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(bodyRecPlanFirst)
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };

  getSubscriptions = async () => {
    const token = await StorageProvider.get("authToken");
    this.setState({ isLoading: true })
    /*istanbul ignore next*/
    this.getSubscriptionApiCall = await this.apiCallRecPlanFirst({
      methodRecPlanFirst: "GET",
      endPointRecPlanFirst: 'user_subscriptions',
      token: token
    });
  }

  navigateToPlanScreen = () => {
    this.props.navigation.navigate("RecruiterSettingsScreen",{
        screenName:"subscriptionPlan"
    })
  };

  navigateToChangePlan = () => {
    this.props.navigation.navigate("SignupYourPlanScreen",{
        screenName:"subscriptionPlan",
        screenNameForExpiry:'RecruiterPlanScreenFirst',
        recruiterOfChangePlan: "recruiterOfChangePlan",
    })
  };
  // Customizable Area End
}