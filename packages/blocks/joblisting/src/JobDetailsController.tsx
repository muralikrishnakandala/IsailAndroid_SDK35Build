//@ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
  getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";
// Customizable Area End

export const configJSON = require("./config");
export let splashClientSDKObj: any = null;

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  isButton: boolean;
  isYummy: boolean,
  email: string,
  password: string,
  isVisible: boolean,
  propsDetail: any;
  propsDetailId: string;
  requriedCertificate: any;
  requirements: any;
  buttonDisable: any;
  joblistingIconJoDetail:string;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobDetailsController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiGetAccessUpdateCallId: any;
  _unsubscribeJobDetail: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      isButton: false,
      isYummy: false,
      timeout: configJSON.timeout,
      email: "",
      password: "",
      isVisible: false,
      propsDetail: '',
      propsDetailId: '',
      requriedCertificate: '',
      requirements: "",
      buttonDisable: '',
      joblistingIconJoDetail:''
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials),
      // Customizable Area Start
      // Customizable Area End
    ];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }
  /* istanbul ignore next */
  async componentDidMount() {
    // Customizable Area Start
    let propsDetailId = this.props?.route?.params?.listId
    this.setState({ propsDetailId: propsDetailId })
    this.jobDetailData();
    this._unsubscribeJobDetail = this.props.navigation.addListener("focus", () => {
      this.jobDetailData();
    });
    // Customizable Area End
  }

  // Customizable Area Start

  //============================== All API Recieve Function ==============================
  apiCallDetail = async (data: any) => {
    const { contentType, method, endPoint, bodyDetail } = data;
    /* istanbul ignore next */
    {
      const header = {
        "Content-Type": contentType,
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
      bodyDetail &&
        requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          JSON.stringify(bodyDetail)
        );
      runEngine.sendMessage(requestMessage?.id, requestMessage);
      return requestMessage.messageId;
    }
  };

  //============================== API Call Function ==============================

  async receive(from: string, message: Message) {
    // Customizable Area Start
    /* istanbul ignore next */
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if (responseJson) {

        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
          this.jobDetailSuccesscallBack(responseJson);
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
          this.jobDetailFailurecallBack(responseJson);
        }
      }
    }
    // Customizable Area End
  }

  // ========================== Get Acess Token API ===============================
  /* istanbul ignore next */
  jobDetailData = async () => {
    const token = await StorageProvider.get("authToken");
    let listItemId = this.state.propsDetailId;
    const type = this.props?.route?.params?.type;
    
    if (type === "advertisement") {
      this.apiGetAccessUpdateCallId = await this.apiCallDetail({
        contentType: "application/json",
        method: "GET",
        endPoint: `advertisements/${listItemId}?token=${token}`,
      });
    } else {
      this.apiGetAccessUpdateCallId = await this.apiCallDetail({
        contentType: "application/json",
        method: "GET",
        endPoint: `joblistings/${listItemId}?token=${token}`,
      });
    }
  }
  /* istanbul ignore next */
  getHeaderTitle = () => {
    const type = this.props?.route?.params?.type;
    if (type === "advertisement") return "Advertisement Detail";
    return "Job Detail";
  }
  /* istanbul ignore next */
  jobDetailSuccesscallBack = async (responce: any) => {
    const type = this.props?.route?.params?.type;

    if (type === "advertisement") {
      this.setState({ propsDetail: {
        attributes: responce?.data?.attributes?.joblisting
      } })
      const requriedCertificate = responce?.data?.attributes?.joblisting?.required_certifications
      this.setState({ requriedCertificate: requriedCertificate })
      const requirements = responce?.data?.attributes?.joblisting?.responsibilities
      const joblistingIconJoDetail = responce?.data?.attributes?.joblisting?.joblisting_icon?.url
      this.setState({ requirements: requirements , joblistingIconJoDetail:joblistingIconJoDetail})
    } else {
      const propsDetail = responce?.data
      this.setState({ propsDetail: propsDetail })
      const requriedCertificate = responce?.data?.attributes?.required_certifications
      this.setState({ requriedCertificate: requriedCertificate })
      const requirements = responce?.data?.attributes?.responsibilities
      const joblistingIconJoDetail = responce?.data?.attributes?.joblisting_icon?.url
      this.setState({ requirements: requirements , joblistingIconJoDetail:joblistingIconJoDetail})
  
      const buttonDisable = responce?.data?.attributes?.job_status?.job_status
      this.setState({ buttonDisable: buttonDisable })
    }
  }
  /* istanbul ignore next */
  showApplyButton = () => {
    const type = this.props?.route?.params?.type;
    if (type === "advertisement") return false;
    return true;
  }
  /* istanbul ignore next */
  showGoToJobButton = () => {
    const type = this.props?.route?.params?.type;
    if (type === "advertisement") return true;
    return false;
  }
  /* istanbul ignore next */
  jobDetailFailurecallBack = async (error: any) => {
  };

  // Customizable Area Start

  // Customizable Area End
}