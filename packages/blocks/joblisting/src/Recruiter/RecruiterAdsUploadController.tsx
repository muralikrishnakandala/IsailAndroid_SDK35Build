import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider"
import {
  getStorageData
} from "../../../../framework/src/Utilities";
import { Alert } from 'react-native';

export interface IjobTypeItem {
  id: string;
  label: string;
  value: string
}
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
  Joblisting_ids: any;
  modalVisibleAds: boolean;
  isLoadingText: boolean;
  ResponceDataId:Array<IjobTypeItem>;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterAdsUploadController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  getPostApiCallId: any;
  apiGetIdsCallId:any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      Joblisting_ids: '',
      ResponceDataId:[],
      modalVisibleAds: false,
      isLoadingText: false,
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
    this.RecjobIdData();
    // Customizable Area End
  }

  async componentDidUpdate() {
    // Customizable Area Start
    this.timeOutFunction()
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
        if (apiRequestCallId === this.getPostApiCallId) {
          this.getPostDataSuccesscallBack(responseJson);
        }
        if (apiRequestCallId === this.apiGetIdsCallId) {
          this.apiGetIdsSuccesscallBack(responseJson);
        }
      }else if(responseJson.error){
        if (apiRequestCallId === this.getPostApiCallId) {
          this.setState({isLoadingText: false})
          this.showAlert("alert",responseJson.error)
        }
      }
    }

    // Customizable Area End
  }

  // Customizable Area Start
  makeApiCallRecAdsUpload = async (data: any) => {
    const { contenttype, callMethod, apiRecEndPoint, httpRecBody, token } = data;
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
      apiRecEndPoint
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpRecBody &&
      apiRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        httpRecBody
      );
    runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
    return apiRequestMessage.messageId;
  };

  getUploadAdsButton = async () => {
    /* istanbul ignore next */ 
    if ( this.state.Joblisting_ids == "") {
      Alert.alert("Please select the job listing")
    } else {
      const account_id = await getStorageData("userId")
      this.setState({ isLoadingText: true })
      let formdata = new FormData();
      formdata.append("advertisement[account_id]", account_id);
      formdata.append("advertisement[joblisting_id]", this.state.Joblisting_ids);

      console.log(formdata, "formDataformData")
      const authtoken = await StorageProvider.get("authToken");
      this.getPostApiCallId = await this.makeApiCallRecAdsUpload({
        contentType: "multipart/form-data",
        callMethod: "POST",
        apiRecEndPoint: `advertisements`,
        httpRecBody: formdata,
        type: "formData",
        token: authtoken
      })
    }
  }

  getPostDataSuccesscallBack = async (responce: any) => {
    console.log(responce,"getPostApiCallId")
    this.setState({
      modalVisibleAds: true,
      Joblisting_ids: "",
      isLoadingText: false
    })
    this.props.navigation.navigate("AdvertisingPlanScreen")
  }

  RecjobIdData = async () => {
    const token = await StorageProvider.get("authToken");
    this.apiGetIdsCallId = await this.makeApiCallRecAdsUpload({
      contentType: "application/json",
      callMethod: "GET",
      apiRecEndPoint: `joblistings/recruiter_joblisting?token=${token}`,
    });
  }

  apiGetIdsSuccesscallBack = async (response: any) => {
    const responseIdData = await response?.data 
    if(responseIdData.length>0){ this.setState({Joblisting_ids:responseIdData[0].id})}
      this.setState({ResponceDataId:responseIdData})
  }

  timeOutNavigationFunction = async () => {
    this.setState({ modalVisibleAds: false })
  }
  timeOutFunction = async () => {
    if (this.state.modalVisibleAds) {
      setTimeout(() => { this.timeOutNavigationFunction() }, 3000)
    }
  }
  onUploadAds = () => {
    this.getUploadAdsButton()
  }
  handleJoblisting = (item: {value:string} ) => {
    this.setState({ Joblisting_ids: item.value });
};
  // Customizable Area End
}