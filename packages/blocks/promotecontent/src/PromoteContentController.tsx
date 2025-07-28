import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
  getName
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start


import { Platform } from "react-native";
 export interface PromoteRes {
   
  id:string,
  type:string,
  attributes: {
     content:   {
      attributes: {
        id: number,
     name: string,
     description:string
     dark_icon:string,
     dark_icon_active: string,
     dark_icon_inactive:string,
     light_icon:string,
     light_icon_active:string,
     light_icon_inactive:string,
     rank:number |null,
     show_on_landing_page:boolean,
     created_at:string,
     updated_at:string,
     image: string | null,
     sub_categories: {
        id:number,
        name:string,
        created_at:string,
        updated_at:string,
        parent_id: null | string,
        rank : null | string,
        description: null | string,
        sub_heading: null | string
     }[]
      }
    },
     content_id: number,
     is_featured:boolean
  }



 } 
// Customizable Area End

export const configJSON = require("./config");

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  txtInputValue: string;
  txtSavedValue: string;
  enableField: boolean;
  isLoading: boolean;
  token: string | undefined
  promotedContentData:PromoteRes[]
  articlesContent:PromoteRes[]
  videoFullContent:PromoteRes[]
  videoShortContent:PromoteRes[]
  blogContent:PromoteRes[]
  ebooksContent:PromoteRes[]
  liveStrimingContent:PromoteRes[]
  audioPoscastContent:PromoteRes[]
  followunfollowId:string
  // Customizable Area End
}

interface SS {
  id: any;
}

export default class PromoteContentController extends BlockComponent<
  Props,
  S,
  SS
> {
  getCoursesApiCallId: string = "";
  getPromotedArticlesApiCallId: string = "";
  getPromotedBlogsApiCallId: string = "";
  getPromotedVideofullApiCallId: string = "";
  getPromotedVideoShortApiCallId: string = "";
  getPromotedEbooksApiCallId: string = "";
  getPromotedLiveStreamingApiCallId: string = "";
  getPromotedAudioPodcastApiCallId: string = "";
  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    // Customizable Area Start
    this.subScribedMessages = [getName(MessageEnum.SessionResponseMessage),
      getName(MessageEnum.RestAPIResponceMessage),];

    this.state = {
      txtInputValue: "",
      txtSavedValue: "A",
      enableField: false,
      isLoading:false,
      token:'eyJhbGciOiJIUzUxMiJ9.eyJpZCI6OTE3LCJleHAiOjE3MjQ1NjUwMzl9.Y_ebSQckx3GddzvxbryyeV0hCmc9Oy_0WxyBytT26VK-uRz2surVgPTGpJtpYKcjeM17EYKXmlbQLoLJmIR_Mg',
      promotedContentData:[],
      articlesContent:[],
      videoFullContent:[],
      videoShortContent:[],
      blogContent:[],
      ebooksContent:[],
      liveStrimingContent:[],
      audioPoscastContent:[],
      followunfollowId:''
    };
    // Customizable Area End
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async receive(from: string, message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      let apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
      let responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));
      let errorReponse = message.getData(getName(MessageEnum.RestAPIResponceErrorMessage));
        switch (apiRequestCallId) {
          case this.getPromotedArticlesApiCallId:
            this.getArticleRes(responseJson);
            break;
          case this.getPromotedBlogsApiCallId:
            this.getBlogsRes(responseJson);
            break;
          case this.getPromotedVideofullApiCallId:
            this.getFullVideoRes(responseJson);
            break;
          case this.getPromotedVideoShortApiCallId:
            this.getShortVideoRes(responseJson);
            break;
          case this.getPromotedEbooksApiCallId:
            this.getEbooksRes(responseJson);
            break;
          case this.getPromotedLiveStreamingApiCallId:
            this.getLiveStreamingRes(responseJson);
            break;
          case this.getPromotedAudioPodcastApiCallId:
            this.getAudioPostCastRes(responseJson);
            break;
        }
        if (errorReponse && errorReponse.errors) {
          this.setState({ 
            isLoading: false 
          })
          this.parseApiErrorResponse(responseJson)
          this.parseApiCatchErrorResponse(errorReponse)
        } else {
          this.setState({ 
            isLoading: false 
          })
        }
    }
    // Customizable Area End
  }

  // Customizable Area Start

  getFeaturedContent = (data:PromoteRes[]) =>{
    let tempArr = data.filter((element)=> element.attributes.is_featured );
    return tempArr
  }

  getArticleRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let article = this.getFeaturedContent(responseJson.data)
      this.setState({ articlesContent: article ,isLoading: false });
    }
  }
  
  getBlogsRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let blogData = this.getFeaturedContent(responseJson.data)
      this.setState({ blogContent: blogData,isLoading: false });
    }
  }

  getFullVideoRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let video = this.getFeaturedContent(responseJson.data)
      this.setState({ videoFullContent: video,isLoading: false });
    }
  }

  getShortVideoRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let video = this.getFeaturedContent(responseJson.data)
      this.setState({ videoShortContent: video,isLoading: false });
    }
  }

  getEbooksRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let ebooksData = this.getFeaturedContent(responseJson.data)
      this.setState({ ebooksContent: ebooksData,isLoading: false });
    }
  }

  getLiveStreamingRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let liveStreamingData = this.getFeaturedContent(responseJson.data)
      this.setState({ liveStrimingContent: liveStreamingData,isLoading: false });
    }
  }

  getAudioPostCastRes = (responseJson:{data:PromoteRes[]}) =>{
    if(responseJson && responseJson.data) {
      let audioPostcastData = this.getFeaturedContent(responseJson.data)
      this.setState({ audioPoscastContent: audioPostcastData,isLoading: false });
    }
  }

 async componentDidMount() {
  
  if(Platform.OS !== "web"){
    this.props.navigation.addListener('focus', () => {
    
      this.getArticle();
      this.getBlogs();
      this.getFullVideo();
      this.getShortVideo();
      this.getEbooks();
      this.getLiveStriming();
      this.getAudioPostCast();
    })
  }

  this.getArticle();
  this.getBlogs();
  this.getFullVideo();
  this.getShortVideo();
  this.getEbooks();
  this.getLiveStriming();
  this.getAudioPostCast();
  
  }

  onGoback = () =>{
    this.props.navigation.goBack();
  }


  txtInputWebProps = {
    onChangeText: (text: string) => {
      this.setState({ txtInputValue: text });
    },
    secureTextEntry: false
  };

  onPressTouchableFeedBack = () =>{
    this.hideKeyboard();

  }


  txtInputMobileProps = {
    ...this.txtInputWebProps,
    autoCompleteType: "email",
    keyboardType: "email-address"
  };


  getArticle = async () => {
    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=news_article`;
    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedArticlesApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);

  }

  getBlogs = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=blog`;

    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedBlogsApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);

  }

  getFullVideo = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=video_full`;

    const method=configJSON.validationApiMethodType
    
    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedVideofullApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  }
  getShortVideo = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=video_short`;
    

    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedVideoShortApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);

  }
  getEbooks = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=study_material`;
    

    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedEbooksApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);

  }
  getLiveStriming = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint =  configJSON.getPromotedContent + `?content_type_name=live_streaming`;
    

    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedLiveStreamingApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  }
  getAudioPostCast = async () => {

    
    this.setState({isLoading:true})
    const header = {
      "Content-Type": configJSON.validationApiContentType,
      token: this.state.token,
    };
    let apiEndPoint = configJSON.getPromotedContent + `?content_type_name=audio_podcast`;
    

    const method=configJSON.validationApiMethodType

    const requestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.getPromotedAudioPodcastApiCallId = requestMessage.messageId;
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiEndPoint
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    runEngine.sendMessage(requestMessage.id, requestMessage);
  }

 sanitizeAndRenderHTML = (htmlString: string) => {
    const parser = new DOMParser();
    const parsedHTML = parser.parseFromString(htmlString, "text/html");
    const textContent = parsedHTML.body.textContent || "";
  
    return { __html: textContent };
  };

  // Customizable Area End
}
