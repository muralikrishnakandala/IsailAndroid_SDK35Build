// @ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { getStorageData ,setStorageData} from "../../../../framework/src/Utilities";
import { Message } from "../../../../framework/src/Message";

// Customizable Area Start
  import { Alert } from "react-native";
  import { CommonActions } from "@react-navigation/native";
// Customizable Area End
export const configJSON = require("../config");

export interface Props {
    navigation: any;
    id: string;
    // Customizable Area Start
    // Customizable Area End
}

interface S {
    // Customizable Area Start
    txtInputValue: string;
    enableField: boolean;
    txtSavedValue: string;
    isEnabled: boolean;
    isFetching: boolean;
    ads: Array;
    NoAds: string;
    FrequencyData: any;
    activeAdvertisingPlan: string;
    activeSlide: number,
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class AdvertisingPlanScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAdvertisementCallId: any;
    _unsubscribeAdsupload: any;
    apiUserActiveAdvertisingPlanCallId: string = "";
    CreateOrderApiAdsCallId:string="";
    offlinePaymentsAdsCallId:string="";
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            txtInputValue: "",
            txtSavedValue: "A",
            enableField: false,
            isEnabled: false,
            isFetching: false,
            ads: [],
            NoAds: '',
            FrequencyData: '',
            activeAdvertisingPlan: "",
            activeSlide: 0,
            // Customizable Area End
        };
        // Customizable Area Start
        this.subScribedMessages = [
            // Customizable Area Start
            getName(MessageEnum.RestAPIResponceMessage),
            getName(MessageEnum.ReciveUserCredentials),
            // Customizable Area End
        ];
        this.receive = this.receive.bind(this);

        // Customizable Area Start
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
        // Customizable Area End
    }

    //============================== API Call Function ==============================
    async componentDidMount() {
        // Customizable Area Start
        this.getUserActiveAdvertisingPlan();
        this.getAdvertisement()
         this.props.navigation.addListener("focus", () => {
            this.getUserActiveAdvertisingPlan();
            this.getAdvertisement();
            this.getFrequencyData();
        });
                // Customizable Area End
    }
    // Customizable Area Start

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );
            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (responseJson && !responseJson?.errors) {
                this.responseSucessAdsCall(apiRequestCallId, responseJson)
                if (apiRequestCallId === this.apiUserActiveAdvertisingPlanCallId) {
                    this.getActiveAdvertisingPlanSuccessCallBack(message)
                }
                
            } else if (responseJson && responseJson?.errors) {
                this.responseFailureAdsCall(apiRequestCallId, responseJson)
            }
        }
        // Customizable Area End
    }

    getAdapiCall = async (data: any) => {
        const { contentType, method, endPoint } = data;

        const header = {
            "Content-Type": contentType,
        };

        const getAdsrequestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );
        getAdsrequestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );
        getAdsrequestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            endPoint
        );
        getAdsrequestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        runEngine.sendMessage(getAdsrequestMessage.id, getAdsrequestMessage);
        return getAdsrequestMessage.messageId;
    };

    getAdsSuccessCallBack = async(responseJSON: any) => {
        const subscriptionId = await getStorageData("subscriptionId");
        const subscriptionPrice = await getStorageData("subscriptionPrice");
        this.ApiToCreateOrdersAds(subscriptionId,subscriptionPrice)
        if (responseJSON.message) {
            this.setState({
                NoAds: responseJSON.message,
                isFetching: false,
            })
        } else {
            const joblistings = responseJSON.data.map(item => item.attributes.joblisting).filter(job => job !== null);;    
            this.setState({
                NoAds:"",
                ads: joblistings,
                isFetching: false,
            })
           
          
        }
    }

    getAdsFailCallBack = (responseJSON: any) => {
        this.setState({
            isFetching: false
        })
    }
    ApiToCreateOrdersAds = async (subscriptionId:number,subscriptionPrice:string,) => {
        const token = await getStorageData("authToken");
        const header = {
          "Content-Type": "application/json",
          token: token,
        };
    
        const requestMessageCreate = new Message(
          getName(MessageEnum.RestAPIRequestMessage)
        );
    
        this.CreateOrderApiAdsCallId = requestMessageCreate.messageId;
        requestMessageCreate.addData(
          getName(MessageEnum.RestAPIResponceEndPointMessage),
          `orders?amount=${subscriptionPrice}&subscription_id=${subscriptionId}`
        );
    
        requestMessageCreate.addData(
          getName(MessageEnum.RestAPIRequestHeaderMessage),
          JSON.stringify(header)
        );
    
        requestMessageCreate.addData(
          getName(MessageEnum.RestAPIRequestMethodMessage),
          "POST"
        );
    
        runEngine.sendMessage(requestMessageCreate.id, requestMessageCreate);
    }

      CreateOrderSuccessApiAdsCallBack = async (responseJson: any) => {
       await setStorageData("orderId",responseJson?.data?.order?.data?.id );
      }
      CreateOrderFailureAdsApiCallBack = async (errorResponse: any) => {
        Alert.alert("Order Failed")
      }
    getAdvertisement = async () => {
        const token = await getStorageData('authToken')
        this.setState({ isFetching: true });
        this.apiGetAdvertisementCallId = await this.getAdapiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `advertisements?token=${token}`,
        });
    }

    getFrequencyData = async () => {
            const storedFrequencyData = await getStorageData('selectedFrequencyName');
            this.setState({ FrequencyData: storedFrequencyData }); 
    };

    getUserActiveAdvertisingPlan = async () => {
        const token = await getStorageData('authToken')
        const header = {
            "Content-Type": configJSON.apiContentType,
            token: token,
        };

        const requestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );

        this.apiUserActiveAdvertisingPlanCallId = requestMessage.messageId;

        requestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            configJSON.subscriptionsapi
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );

        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
           configJSON.getTermApiMethodType
        );

        runEngine.sendMessage(requestMessage.id, requestMessage);
    };

    getActiveAdvertisingPlanSuccessCallBack = async(message: Message) => {

        let responseJson = message.getData(
            getName(MessageEnum.RestAPIResponceSuccessMessage)
        );
        await setStorageData("subscriptionId", responseJson.data[this.state.activeSlide].id);
        await setStorageData("subscriptionPrice", responseJson.data[this.state.activeSlide].attributes.price);
        await setStorageData("planName", responseJson.data[this.state.activeSlide].attributes.name,);
        if (responseJson) {
            this.selectedPlanHandler(message)
        }
    };

    navigateToPlanScreen = async() => {
        const orderId = await getStorageData('orderId')
        const subscriptionId = await getStorageData("subscriptionId");
        this.offlinePaymentsAds(subscriptionId,orderId) 
    };
    offlinePaymentsAds = async (subscriptionId:number,orderId:string) => {
        const authToken = await getStorageData("authToken");
        this.setState({ OfflineLoader: true })
        const header = {
          "Content-Type": "application/json",
          token:authToken,
        };
    
        const requestMessageOffline = new Message(
          getName(MessageEnum.RestAPIRequestMessage)
        );
    
        this.offlinePaymentsAdsCallId = requestMessageOffline.messageId;
        requestMessageOffline.addData(
          getName(MessageEnum.RestAPIResponceEndPointMessage),
          `offline_payment_request?order_management_order_id=${orderId}&subscription_id=${subscriptionId}&plan_type=advertisement`
        );
        requestMessageOffline.addData(
          getName(MessageEnum.RestAPIRequestHeaderMessage),
          JSON.stringify(header)
        );
    
        requestMessageOffline.addData(
          getName(MessageEnum.RestAPIRequestMethodMessage),
          "POST"
        );
    
        runEngine.sendMessage(requestMessageOffline.id, requestMessageOffline);
    
      }
    
      offlinePaymentsSuccessAdsCallBack = async (responseJson: any) => {
        Alert.alert('', "Your request to access advertisements in under review. iSail team will contact you shortly.", [
          { text: 'Ok', 
           onPress: () => this.props.navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                { name: 'BottomTabScreenRecruiter' }
              ],
            })
          )
         },
        ]);
        this.setState({ OfflineLoader: false })
      }
    
      offlinePaymentsFailureAdsCallBack = async (responseJson: any) => {
        Alert.alert('', "Offline payment Failed", [
          { text: 'Ok', 
           onPress: () =>  this.props.navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                { name: 'BottomTabScreenRecruiter' }
              ],
            })
          )
         },
        ]);
        this.setState({ OfflineLoader: false })
      }

    selectedPlanHandler = (message: Message) => {
        let responseJson = message.getData(
            getName(MessageEnum.RestAPIResponceSuccessMessage)
        );
        const subscribedPlans = responseJson.data.filter(plan => plan.attributes.subscribed && !plan.attributes.expired)
                                         .map(plan => plan.attributes.name);
         this.setState({
                activeAdvertisingPlan: subscribedPlans.join(" - ")
         });
    }
    responseSucessAdsCall = async (apiRequestCallId: any, responseJson: any) => {
        if (apiRequestCallId === this.apiGetAdvertisementCallId) {
            this.getAdsSuccessCallBack(responseJson)
        }
        if (apiRequestCallId === this.CreateOrderApiAdsCallId) {
            this.CreateOrderSuccessApiAdsCallBack(responseJson);
          }
          if (apiRequestCallId === this.offlinePaymentsAdsCallId) {
            this.offlinePaymentsSuccessAdsCallBack(responseJson);
          }
        
    }
    responseFailureAdsCall = async (apiRequestCallId: any, responseJson: any) => {
        if (apiRequestCallId === this.apiGetAdvertisementCallId) {
            this.getAdsFailCallBack(responseJson);
        }
        if (apiRequestCallId === this.CreateOrderApiAdsCallId) {
            this.CreateOrderFailureAdsApiCallBack(responseJson);
          }
          if (apiRequestCallId === this.offlinePaymentsAdsCallId) {
            this.offlinePaymentsFailureAdsCallBack(responseJson);
          }
    }
    // Customizable Area End
}