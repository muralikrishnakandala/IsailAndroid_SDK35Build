//@ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";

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
  avilable: boolean,
  isLoading: boolean,
  activeSlide: any;
  notAvailable: boolean,
  subscriptions: any,
  expiredJobseeker:any;
  
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekerPlanScreenFirstController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  getJobseekerSubscriptionApiCall: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      avilable: false,
      isLoading: true,
      activeSlide: 0,
      notAvailable: false,
      subscriptions: {},
      expiredJobseeker:true
     
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.SessionResponseMessage),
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

      if (apiRequestCallId === this.getJobseekerSubscriptionApiCall) {
        if (responseJsonPlanFirst) {
          this.JobseekerhandleSubscriptionApi(responseJsonPlanFirst)
        }
      }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getJobseekerSubscriptions();
    // Customizable Area End
  }

  // Customizable Area Start
  /*istanbul ignore next*/
  JobseekerhandleSubscriptionApi(responsePlan: any) {
    if (responsePlan) {
      if (responsePlan.data) {
        this.getJobseekerSubscriptionsRecPlanFirstSuccessCallBack(responsePlan);
      }
      else if (responsePlan.errors) {
        this.getJobseekerSubscriptionsRecPlanFirstFailCallBack(responsePlan);
      }
    }
  }


  /*istanbul ignore next*/
  getJobseekerSubscriptionsRecPlanFirstSuccessCallBack = async (responseJson7: any) => {
    this.setState({ isLoading: false })
    if (!responseJson7.error) {
      const expiredJobseeker = responseJson7.data.attributes.expired
      this.setState({ subscriptions: responseJson7.data, isLoading: false ,
        expiredJobseeker:expiredJobseeker
      })
    }
  }

  getJobseekerSubscriptionsRecPlanFirstFailCallBack = async (responseJson7: any) => {
    this.setState({ isLoading: false })
  }

  /*istanbul ignore next*/
  apiCallRecPlanFirstJobseeker = async (data: any) => {
    const { contentType, methodRecPlanFirstJobseeker, endPointRecPlanFirst, bodyRecPlanFirstJobseeker, token } = data;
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
      methodRecPlanFirstJobseeker
    );
    bodyRecPlanFirstJobseeker &&
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(bodyRecPlanFirstJobseeker)
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };

  getJobseekerSubscriptions = async () => {
    const token = await StorageProvider.get("authToken");
    this.setState({ isLoading: true })
    /*istanbul ignore next*/
    this.getJobseekerSubscriptionApiCall = await this.apiCallRecPlanFirstJobseeker({
      methodRecPlanFirstJobseeker: "GET",
      endPointRecPlanFirst: 'user_subscriptions',
      token: token
    });
  }
  // Customizable Area End
}