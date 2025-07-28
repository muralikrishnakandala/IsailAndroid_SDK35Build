import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";
import { Alert } from "react-native";
import { getStorageData } from "../../../framework/src/Utilities";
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
  token: string,
  cardDatePicker: boolean
  expiryDate: string,
  cardName: string,
  cardNumber: string,
  cardNameError: boolean,
  cardnumberError: boolean,
  expiryDateError: boolean;
  cVVError: boolean,
  cvvOfAddCard: string;
  expiryMonth: string,
  expiryYear: string,
  isLoading:boolean;
  buttonDisabled:boolean;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class AddNewCardScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  postCardDetailsApiCallId: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    
    this.receive = this.receive.bind(this);
    
    this.state = {
      // Customizable Area Start
      token: "",
      cardDatePicker: false,
      expiryDate: "",
      cardName: "",
      cardNumber: "",
      cardNameError: false,
      cardnumberError: false,
      expiryDateError: false,
      cVVError: false,
      cvvOfAddCard: "",
      expiryMonth: "",
      expiryYear: "",
      isLoading:false,
      buttonDisabled:false,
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
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if(responseJson && !responseJson.errors){
        if (apiRequestCallId === this.postCardDetailsApiCallId) {
          this.AddCardSuccesscallBack()
        }
      }else if(responseJson && responseJson.errors){
        if (apiRequestCallId === this.postCardDetailsApiCallId) {
          this.AddCardFailurecallBack(responseJson)
        }
      }
    }
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    // Customizable Area End
  }

  // Customizable Area Start

  callApi = async (data: any) => {
    // Customizable Area Start
    const { methodAddCard, endPointAddCard, tokenAddCard, contentAddCard, body } = data;
    const header = {
      "Content-Type": contentAddCard,
      "token": tokenAddCard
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
      endPointAddCard
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      methodAddCard
    );

    
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
    // Customizable Area End
  }
  /* istanbul ignore next */ 
  getFAQCallApitest = async () => {
    const authToken = await getStorageData("authToken");
    const expiryDateParts = this.state.expiryDate.split(' ');
    const year = parseInt(expiryDateParts[0], 10);
    const month = parseInt(expiryDateParts[1], 10);
    const monthString = String(month)
    const yearString = String(year);
    this.setState({ expiryMonth: monthString, expiryYear: yearString ,isLoading:true,buttonDisabled:true}, async () => {
      this.postCardDetailsApiCallId = await this.callApi({
        contentAddCard: "application/json",
        methodAddCard: "POST",
        endPointAddCard:`payment_methods?payment_method[number]=${this.state.cardNumber}&payment_method[exp_month]=${this.state.expiryMonth}&payment_method[exp_year]=${this.state.expiryYear}&payment_method[cvc]=${this.state.cvvOfAddCard}&details[name]=${this.state.cardName}`,
        tokenAddCard: authToken,
      });
    })
  }

  AddCardSuccesscallBack = async () => {
    this.setState({isLoading:false})
    this.props.navigation.navigate("CardDetailsScreen")
  }

  AddCardFailurecallBack = async (errorAddCard: any) => {
    if(errorAddCard.errors[0].stripe === "The card number is not a valid credit card number."){
    const AlertInvalid = errorAddCard.errors[0].stripe === "The card number is not a valid credit card number." ? "The card number is invalid." : "";
    Alert.alert(AlertInvalid);
    }else{
      Alert.alert(errorAddCard.errors[0].stripe);
    }
    this.setState({isLoading:false})
  };

  backButtonImage = () => {
    this.props.navigation.goBack()
  }

  AddCard = () => {
    const { cardNumber, expiryDate, cvvOfAddCard } = this.state
    /* istanbul ignore next */
    if (this.state.cardName === '') {
      this.setState({ cardNameError: true })
    } else if (cardNumber === "") {
      this.setState({ cardnumberError: true })
    } else if (expiryDate == "") {
      this.setState({ expiryDateError: true })
    } else if (cvvOfAddCard === "") {
      this.setState({ cVVError: true })
    } else if (cvvOfAddCard.length > 0 && cvvOfAddCard.length < 3) {
      Alert.alert("CVV minimum 3 characters is required")
    } else {
      this.getFAQCallApitest();
    }
  }
  // Customizable Area End
}