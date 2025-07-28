import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider"
import { Alert } from "react-native";

export const configJSON = require("./config");
export let splashClientSDKObj: any = null;

export interface IjobTypeItem {
  id: string;
  value: string
  label: string;
}
// Customizable Area End

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  RecGetNotification:any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterNotificationsController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  RecruiterNotifiApiCallId: any;
  RecruiterNotifiReadApiCallId:any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
     RecGetNotification : [],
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

  async componentDidMount() {
    // Customizable Area Start
    this.RecruiterNotifi()
    // Customizable Area End
  }

  async receive(from: "", message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );


      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (responseJson && responseJson.data) {
        if (apiRequestCallId === this.RecruiterNotifiApiCallId) {
          this.RecruiterNotifiSuccefullCallBack(responseJson)
        }
        if (apiRequestCallId === this.RecruiterNotifiReadApiCallId) {
          this.RecruiterNotifiReadSuccefullCallBack(responseJson)
        }
      }else{
        if (apiRequestCallId === this.RecruiterNotifiApiCallId) {
          this.RecruiterNotifiErrorCallBack(responseJson)
        }
      }
    }

    // Customizable Area End
  }

  // Customizable Area Start
  RecruiterNotifiSuccefullCallBack = (responseJson: any) => {
    console.log("makeApiCallRecruiterNotifiNotifiSuccefullCallBack",responseJson)
    const RecGetNotification = responseJson?.data
    this.setState({RecGetNotification:RecGetNotification})
  }

  RecruiterNotifiErrorCallBack = (responseJson: any) => {
    console.log("JobseekerNotifiErrorCallBack",responseJson)
    /* istanbul ignore next */
    if(responseJson.errors){
      Alert.alert(responseJson.errors)
    }
  }
  /* istanbul ignore next */
  makeApiCallRecruiterNotifi = async (data: any) => {
    const { contenttype, callMethod, apiRecruiterNotifiEndPoint, httpRecruiterNotifiBody,token } = data;
    const header = {
      "Content-Type": contenttype,
      token
    };
    const apiRequestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiRecruiterNotifiEndPoint
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpRecruiterNotifiBody &&
      apiRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        httpRecruiterNotifiBody
      );
    runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
    return apiRequestMessage.messageId;
  };

  RecruiterNotifi = async () => {
    const token = await StorageProvider.get("authToken");

    this.RecruiterNotifiApiCallId = await this.makeApiCallRecruiterNotifi({
      callMethod: "GET",
      apiRecruiterNotifiEndPoint: `push_notifications`,
      token:token
    })
  }
/* istanbul ignore next */
  handleNotificationPress = async (notificationId:any,is_read:any,item:any) => {
    const token = await StorageProvider.get("authToken")
    this.RecruiterNotifiReadApiCallId = await this.makeApiCallRecruiterNotifi({
      callMethod: "PATCH",
      apiRecruiterNotifiEndPoint: `push_notifications/${notificationId}/read_notification?is_read=${!is_read}`,
      token:token
    })
    
     if(item?.attributes?.notify_type === "Changed Subscription Plan"){
      this.props.navigation.navigate("RecruiterPlanScreenFirst")
    } else if(item?.attributes?.notify_type === "Candidate job application"){
      const jobId = item?.attributes?.redirection_url 
      const urlParts = jobId.split('/');
      const id = urlParts[urlParts.length - 1];
      this.props.navigation.navigate("CandidatesList",{ jobId:id})
    } else if (item?.attributes?.notify_type === "Welcome to i-Sail"){
      this.props.navigation.navigate("BottomTabScreenRecruiter")
    }
  };

  RecruiterNotifiReadSuccefullCallBack = (responseJson: any) => {
    console.log("RecruiterNotifiReadSuccefullCallBack",responseJson)
    this.RecruiterNotifi();
  }

  // Customizable Area End
}