import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";
import { getStorageData } from "../../../framework/src/Utilities";

export interface UnsubscribePayload {
  remove: () => {}
}
// Customizable Area End

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  route: any
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  cardDetailArray: any;
  cardType: string;
  isLoading:boolean;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class CardDetailsScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  GetApiAllListApiCallId: string = "GetApiAllListApiCallId";
  GetApiSelectListApiCallId: string = "GetApiSelectListApiCallId";
  _unsubscribe:UnsubscribePayload | null = null;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      cardType: '',
      cardDetailArray: [],
      isLoading:false,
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
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequesGetAddCardCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      let responseGetAddCards = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if (apiRequesGetAddCardCallId === this.GetApiAllListApiCallId) {
        if (!responseGetAddCards.error) {
          this.GetAddCardSuccesscallBack(responseGetAddCards)
        }
        else {
          this.GetAddCardFailurecallBack(responseGetAddCards)
        }
      }
      if (apiRequesGetAddCardCallId === this.GetApiSelectListApiCallId) {
        if (responseGetAddCards && !responseGetAddCards.errors) {
            this.getDataSelectListSuccessCallBack(responseGetAddCards);
        } else {
            this.getDataSelectListFailureCallBack(responseGetAddCards);
        }
    }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getFAQCallApi();
  this.props.navigation.addListener('focus', async () => {
      this.getFAQCallApi();
  });
    // Customizable Area End
  }

  // Customizable Area Start

  backButton = () => {
    this.props.navigation.goBack()
  }

  getAddCardsCallApi = async (data: any) => {
    // Customizable Area Start
    const { methodGetAddCard, endPointGetAddCard, tokenGetAddCard, contentGetAddCard } = data;
    const headerfaqState = {
      "Content-Type": contentGetAddCard,
      token: tokenGetAddCard
    };

    const requestGetAddCardMessage: any = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    requestGetAddCardMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(headerfaqState)
    );

    requestGetAddCardMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endPointGetAddCard
    );
    requestGetAddCardMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      methodGetAddCard
    );
    runEngine.sendMessage(requestGetAddCardMessage.id, requestGetAddCardMessage);
    return requestGetAddCardMessage.messageId;
    // Customizable Area End
  }

  getFAQCallApi = async () => {
    this.setState({isLoading:true})
    const authToken = await getStorageData("authToken");
    this.GetApiAllListApiCallId = await this.getAddCardsCallApi({
      contentGetAddCard: "application/json",
      methodGetAddCard: "GET",
      endPointGetAddCard: `payment_methods`,
      tokenGetAddCard: authToken,
    });
  }

  GetAddCardSuccesscallBack = async (responseGetAddCard: any) => {
    console.log(responseGetAddCard, "GetAddCardSuccesscallBack")
    const cardDetailArray = responseGetAddCard?.data
    this.setState({ cardDetailArray: cardDetailArray ,isLoading:false })
  
  }

  GetAddCardFailurecallBack = async (errorGetAddCard: any) => {
    console.log("errorFailureGetCardAdd", errorGetAddCard)
    this.setState({isLoading:false})
  };

  selectedCardApi  = async (ids:any) => {
    const authToken = await getStorageData("authToken");
    this.GetApiSelectListApiCallId = await this.getAddCardsCallApi({
      contentGetAddCard: "application/json",
      methodGetAddCard: "PATCH",
      endPointGetAddCard: `set_default_card?payment_method_id=${ids}`,
      tokenGetAddCard: authToken,
    })
  }

  getDataSelectListSuccessCallBack = async (responseGetAddCard: any) => {
    console.log(responseGetAddCard, "getDataSelectListSuccessCallBack")
    this.getFAQCallApi()
  }

  getDataSelectListFailureCallBack = async (errorGetAddCard: any) => {
    console.log("getDataSelectListFailureCallBack", errorGetAddCard)
  };

  navigation = () => {
    this.props.navigation.navigate("AddNewCardScreen");
  };
  // Customizable Area End
}