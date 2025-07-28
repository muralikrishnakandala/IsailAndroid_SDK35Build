//@ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";
import { Alert } from "react-native";
// Customizable Area End

export const configJSON = require("./config");

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  subscriptions: any,
  isLoading: boolean,
  avilable: boolean,
  notAvailable: boolean,
  activeSlide: any,
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekerPlanScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  _carouselJobseeker: any;
  changePlanSubscriptionApiCall: string = "";
  getSubscriptionApiCall: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      subscriptions: [],
      isLoading: true,
      avilable: false,
      notAvailable: false,
      activeSlide: 0,
      // Customizable Area End
    };

    // Customizable Area Start
    this._carouselJobseeker = null;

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
      const responseJsonJobseeker = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)

      );

      if (responseJsonJobseeker && responseJsonJobseeker.data) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.JobSeekerSubscriptionsRecSuccessCallBack(responseJsonJobseeker);
        }
      } else if (responseJsonJobseeker && responseJsonJobseeker.errors) {
        if (apiRequestCallId === this.getSubscriptionApiCall) {
          this.JobseekerSubscriptionsRecFailCallBack(responseJsonJobseeker);
        }
      }
      if (apiRequestCallId === this.changePlanSubscriptionApiCall) {
        this.JobseekerhandleCheckChangePlanAPI(responseJsonJobseeker)
      }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.JobseekerSubscriptions();
    // Customizable Area End
  }

  // Customizable Area Start
  JobSeekerSubscriptionsRecSuccessCallBack = async (responseJsonJobseeker: any) => {
    this.setState({ isLoading: false })
    this.setState({ subscriptions: responseJsonJobseeker.data, isLoading: false })

  }

  JobseekerSubscriptionsRecFailCallBack = async (responseJsonJobseeker: any) => {
    this.setState({ isLoading: false })
  }

  /* istanbul ignore next */
  apiCallRecPlan = async (data: any) => {
    const { contentType, methodRecPlanJobseeker, endPointRecPlanJobseeker, bodyRecPlanJobseeker, token } = data;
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
      endPointRecPlanJobseeker
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      methodRecPlanJobseeker
    );
    bodyRecPlanJobseeker &&
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(bodyRecPlanJobseeker)
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };

  JobseekerSubscriptions = async () => {
    const token = await StorageProvider.get("authToken");
    this.setState({ isLoading: true })
    /* istanbul ignore next */
    this.getSubscriptionApiCall = await this.apiCallRecPlan({
      methodRecPlanJobseeker: "GET",
      endPointRecPlanJobseeker: 'subscriptions',
      token: token
    });
  }

  /* istanbul ignore next */
  JobseekerchangePlanSubscription = async (id: string) => {
    const token = await StorageProvider.get("authToken");
    this.changePlanSubscriptionApiCall = await this.apiCallRecPlan({
      methodRecPlanJobseeker: "PUT",
      endPointRecPlanJobseeker: `change_plan?token=${token}&subscription_id=${id}`,
      token: token
    });
  }

  /* istanbul ignore next */
  JobseekerhandleCheckChangePlanAPI = (response: any) => {
    if (response) {
      if (response.error) {
        Alert.alert(response.error)
      }
      else if (response.errors) {
        Alert.alert(JSON.stringify(response.errors))
      }
      else {
        this.props.navigation.navigate("SettingsScreen", {
          planName: this.state.subscriptions[this.state.activeSlide]?.attributes?.name
        })
      }
    }
  }
  // Customizable Area End
}