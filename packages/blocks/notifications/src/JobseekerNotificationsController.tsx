//@ts-nocheck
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
  label: string;
  value: string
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
  GetNotification:any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobseekerNotificationController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  JobseekerNotifiApiCallId: any;
  JobseekerNotifiReadApiCallId:any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
    GetNotification:[],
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

  async componentDidMount() {
    // Customizable Area Start
    this.JobseekerNotifi()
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
        if (apiRequestCallId === this.JobseekerNotifiApiCallId) {
          this.JobseekerNotifiSuccefullCallBack(responseJson)
        }
        if (apiRequestCallId === this.JobseekerNotifiReadApiCallId) {
          this.JobseekerNotifiReadSuccefullCallBack(responseJson)
        }
      }else{
        if (apiRequestCallId === this.JobseekerNotifiApiCallId) {
          this.JobseekerNotifiErrorCallBack(responseJson)
        }
      }
    }

    // Customizable Area End
  }

  // Customizable Area Start
  JobseekerNotifiSuccefullCallBack = (responseJson: any) => {
     console.log("JobseekerNotifiSuccefullCallBack",responseJson)
      const GetNotification = responseJson?.data
      this.setState({GetNotification:GetNotification})
  }

  JobseekerNotifiErrorCallBack = (responseJson: any) => {
    console.log("JobseekerNotifiErrorCallBack",responseJson)
    /* istanbul ignore next */
    if(responseJson.errors){
      Alert.alert(responseJson.errors)
    }
  }
  /* istanbul ignore next */
  makeApiCallJobseekerNotifi = async (data: any) => {
    const { contenttype, callMethod, apiJobseekerNotifiEndPoint, httpJobseekerNotifiBody , token} = data;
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
      apiJobseekerNotifiEndPoint
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpJobseekerNotifiBody &&
      apiRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        httpJobseekerNotifiBody
      );
    runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
    return apiRequestMessage.messageId;
  };

  JobseekerNotifi = async () => {
    const token = await StorageProvider.get("authToken");
    this.JobseekerNotifiApiCallId = await this.makeApiCallJobseekerNotifi({
      callMethod: "GET",
      apiJobseekerNotifiEndPoint: `push_notifications`,
      token:token
    })
  }

  /* istanbul ignore next */
  JobSeekerhandleNotificationPress = async (notificationId:any,is_read:any,item:any) => {
    const token = await StorageProvider.get("authToken")
    this.JobseekerNotifiReadApiCallId = await this.makeApiCallJobseekerNotifi({
      callMethod: "PATCH",
      apiJobseekerNotifiEndPoint: `push_notifications/${notificationId}/read_notification?is_read=${!is_read}`,
      token:token
    })

    if(item?.attributes?.notify_type === "New Job Matches Available"){
      this.props.navigation.navigate("JobListingScreen")
    } else if (item?.attributes?.notify_type === "Welcome to i-Sail"){
      this.props.navigation.navigate("JobListingScreen")
    } else if(item?.attributes?.notify_type === "Application Status changed."){
      this.props.navigation.navigate("AppliedJob")
    } else if(item?.attributes?.notify_type === "Application Confirmation"){
      this.props.navigation.navigate("AppliedJob")
    }
    };

  JobseekerNotifiReadSuccefullCallBack = (responseJson: any) => {
    console.log("JobseekerNotifiReadSuccefullCallBack",responseJson)
    this.JobseekerNotifi();
  }

  // Customizable Area End
}
