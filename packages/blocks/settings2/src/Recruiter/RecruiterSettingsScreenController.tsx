
import { IBlock } from "../../../../framework/src/IBlock";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";
// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { getStorageData, setStorageData } from "../../../../framework/src/Utilities";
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
    txtInputValue: string;
    isEnabledNoti: boolean;
    txtSavedValue: string;
    planName: any;
    activeSlide: any;
    storedCityOfRec: any;
    userSelectedCard:string
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start

    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class RecruiterSettingsScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessSettingsCallId: any;
    getSubscriptionApiCall: string = "";
    apiUpdateNotificationRec: any;
    _unsubscribeAdsupload: any;
    makeCardPaymentCallId:string=""
    // Customizable Area End

    constructor(props: Props) {
        super(props);
        this.state = {
            // Customizable Area Start
            userSelectedCard:"",
            txtInputValue: "",
            txtSavedValue: "A",
            isEnabledNoti: true,
            planName: "",
            activeSlide: 0,
            storedCityOfRec: ''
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
    /* istanbul ignore next */
    async componentDidMount() {
        // Customizable Area Start
        this.getRecSubscriptions();
        this.getcardDetails()
        this.handleGetNotiRecInfo();
        this._unsubscribeAdsupload = this.props.navigation.addListener("focus", () => {
            this.getLocationDataOfRec();
            this.handleGetNotiRecInfo();
            this.getcardDetails()
        });
        // Customizable Area End
    }

    //============================== API Call Function ==============================
    // Customizable Area Start
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );


            const responseJsonPlanFirst = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (apiRequestCallId === this.getSubscriptionApiCall) {
                if (responseJsonPlanFirst) {
                    this.handleSubscriptionApi(responseJsonPlanFirst)
                }
            }
            if (apiRequestCallId === this.apiUpdateNotificationRec) {
                if (responseJsonPlanFirst) {
                    this.handleNotiRecUpdateApi(responseJsonPlanFirst)
                }
            }
            if(apiRequestCallId===this.makeCardPaymentCallId){
                this.handlecards(message)
            }
        }
        // Customizable Area End
    }

    // Customizable Area Start
    handlecards=(message:Message)=>{
        const responseJson = message.getData(
            getName(MessageEnum.RestAPIResponceSuccessMessage)
        );
        if (responseJson.data) {
            const defaultPaymentMethod = responseJson.data.find((item: { attributes: { default: boolean } }) => item.attributes.default === true);
            if (defaultPaymentMethod) {
                let lastFourDigits = defaultPaymentMethod.attributes.card.last4;
                this.setState({
                    userSelectedCard: lastFourDigits
                })

            } else {
                let lastFourDigits = responseJson.data[0].attributes.card.last4;
                this.setState({
                    userSelectedCard: lastFourDigits
                })
            }
        } else {
             this.showAlert("alert","something Wentwrong")
        }
        
    }
    handleSubscriptionApi(responsePlan: any) {
        if (responsePlan) {
            if (responsePlan.data) {
                this.getSubscriptionsRecPlanFirstSuccessCallBack(responsePlan);
            }
        }
    }

    getSubscriptionsRecPlanFirstSuccessCallBack = async (responseJson7: any) => {

        if (!responseJson7.error) {
            this.setState({ planName: responseJson7.data[this.state.activeSlide] })
        }
    }

    getcardDetails = async () => {
        const token = await getStorageData("authToken");
        const header = {
          "Content-Type": "application/json",
          token: token,
        };
    
        const requestMessageMakeCard = new Message(
          getName(MessageEnum.RestAPIRequestMessage)
        );
    
        this.makeCardPaymentCallId = requestMessageMakeCard.messageId;
        requestMessageMakeCard.addData(
          getName(MessageEnum.RestAPIResponceEndPointMessage),
          `payment_methods`
        );
    
        requestMessageMakeCard.addData(
          getName(MessageEnum.RestAPIRequestHeaderMessage),
          JSON.stringify(header)
        );
    
        requestMessageMakeCard.addData(
          getName(MessageEnum.RestAPIRequestMethodMessage),
          "GET"
        );
    
        runEngine.sendMessage(requestMessageMakeCard.id, requestMessageMakeCard);
    
      }
    apiCallRecSettingScreen = async (data: any) => {
        const { contentTypeRecSetting, methodRecSettingScreen, endPointRecSettingScreen, bodyRecSettingScreen, token } = data;
        const header = {
            "Content-Type": contentTypeRecSetting,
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
            endPointRecSettingScreen
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            methodRecSettingScreen
        );

        bodyRecSettingScreen &&
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(bodyRecSettingScreen)
            );
        runEngine.sendMessage(requestMessage.id, requestMessage);
        return requestMessage.messageId;
    };

    getRecSubscriptions = async () => {
        const token = await getStorageData("authToken");
        this.getSubscriptionApiCall = await this.apiCallRecSettingScreen({
            methodRecSettingScreen: "GET",
            endPointRecSettingScreen: 'user_subscriptions',
            token: token
        });
    }

    getLocationDataOfRec = async () => {
        try {
            const storedCityOfRec = await StorageProvider.get('selectedCityRecruiter');
            this.setState({ storedCityOfRec: storedCityOfRec });
        } catch (error) {
            console.log('Error loading selected city from AsyncStorage of Rec', error);
        }
    };

    handleUpdateNotiRec = async (notify: boolean) => {
        const token = await getStorageData("authToken");
        /* istanbul ignore next */
        this.apiUpdateNotificationRec = await this.apiCallRecSettingScreen({
            methodRecSettingScreen: "PATCH",
            endPointRecSettingScreen: 'notification_status_change',
            bodyRecSettingScreen: {
                attributes: {
                    notify
                }
            },
            token: token
        });
    }

    /* istanbul ignore next */
    handleNotiRecUpdateApi = async (responseNoti: any) => {
        if (responseNoti.data) {
            this.setState({ isEnabledNoti: responseNoti.data.attributes.notify })
            await setStorageData("notifyUser", JSON.stringify(responseNoti.data.attributes.notify));
        }
    }

    /* istanbul ignore next */
    handleGetNotiRecInfo = async () => {
        const notiData = await getStorageData("notifyUser");
        const noti = JSON.parse(notiData)
        this.setState({ isEnabledNoti: noti })
    }
    // Customizable Area End
}