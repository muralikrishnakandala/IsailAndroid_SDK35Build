//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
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
  // Customizable Area Start
  isButton: boolean;
  isYummy: boolean,
  timeout: any;
  isVisible: boolean,
  propsDetail: any;
  propsDetailId: string;
  email: string,
  requriedCertificate:any;
  password: string,
  requirements:any;
  joblistingIcon:string;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterJobPostController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiGetAccessRecUpdateCallId: any;
  _unsubscribeRecruiterJobPost:any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      isYummy: false,
      timeout: configJSON.timeout,
      isButton: false,
      propsDetail: '',
      propsDetailId: '',
      email: "",
      password: "",
      requriedCertificate:'',
      isVisible: false,
      requirements:'',
      joblistingIcon:'',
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
    let propsDetailId = this.props?.route?.params?.listId?.id
    this.setState({ propsDetailId: propsDetailId })
    this.jobDetailData(propsDetailId);
    this._unsubscribeRecruiterJobPost = this.props.navigation.addListener("focus", () => {
      this.jobDetailData(propsDetailId);
  });
    // Customizable Area End
  }

  // Customizable Area Start

  //============================== All API Recieve Function ==============================
  apiCallDetail = async (data: any) => {
    const { contentType, method, endPoint, bodyDetailRec } = data;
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
      bodyDetailRec &&
        requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          JSON.stringify(bodyDetailRec)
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

        if (apiRequestCallId === this.apiGetAccessRecUpdateCallId) {
          this.jobDetailRecSuccesscallBack(responseJson);
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.apiGetAccessRecUpdateCallId) {
          this.jobDetailRecFailurecallBack(responseJson);
        }
      }
    }
    // Customizable Area End
  }

  // ========================== Get Acess Token API ===============================
   /* istanbul ignore next */
  jobDetailData = async (propsDetailId) => { 
    const token = await StorageProvider.get("authToken");
    this.apiGetAccessRecUpdateCallId = await this.apiCallDetail({
      contentType: "application/json",
      method: "GET",
      endPoint: `joblistings/${propsDetailId}?token=${token}`,
    });
  }

 /* istanbul ignore next */
  jobDetailRecSuccesscallBack = async (responce: any) => {
    const propsDetail = responce?.data
    this.setState({ propsDetail: propsDetail })
    const requriedCertificate = responce?.data?.attributes?.required_certifications
    this.setState({ requriedCertificate: requriedCertificate })
    const requirements = responce?.data?.attributes?.responsibilities
    const joblistingIcon = responce?.data?.attributes?.joblisting_icon?.url
    this.setState({ requirements: requirements, joblistingIcon:joblistingIcon })
  };

  jobDetailRecFailurecallBack = async (error: any) => {
  };

  // Customizable Area Start

  // Customizable Area End
}