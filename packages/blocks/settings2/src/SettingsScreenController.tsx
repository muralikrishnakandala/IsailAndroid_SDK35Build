// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";
import { Message } from "../../../framework/src/Message";
// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";
import { getStorageData, setStorageData } from "../../../framework/src/Utilities";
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
    txtInputValue: string;
    txtSavedValue: string;
    isEnabled: boolean;
    planJobName: any;
    storedCityOfJobs: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class SettingsScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetJobSupscriptionPlan: any;
    apiUpdateNotification: any;
    _unsubscribeLocationupload: any;
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            txtInputValue: "",
            txtSavedValue: "",
            isEnabled: true,
            planJobName: "",
            storedCityOfJobs: ''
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
    /*istanbul ignore next*/
    async componentDidMount() {
        // Customizable Area Start
        this.getJobSeekerSubscriptions();
        this.handleGetNotiInfo();
        this._unsubscribeLocationupload = this.props.navigation.addListener("focus", () => {
            this.getLocationDataOfJob();
            this.handleGetNotiInfo();
        });
        // Customizable Area End
    }
    // Customizable Area Start
    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestJobCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );


            const responseJsonJobPlan = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (apiRequestJobCallId === this.apiGetJobSupscriptionPlan) {
                if (responseJsonJobPlan) {
                    this.handleJobSubscriptionApi(responseJsonJobPlan)
                }
            }
            if (apiRequestJobCallId === this.apiUpdateNotification) {
                if (responseJsonJobPlan) {
                    this.handleNotiUpdateApi(responseJsonJobPlan)
                }
            }
        }
        // Customizable Area End
    }


    termCondition = () => {
        this.props.navigation.navigate("TermConditionScreen")
    }

    cards = () => {
        this.props.navigation.navigate("CardDetailsScreen")
    }

    apiCallJobSettingScreen = async (data: any) => {
        const { contentTypeJobSetting, methodJobSettingScreen, endPointJobSettingScreen, bodyJobSettingScreen, tokenJob } = data;
        const header = {
            "Content-Type": contentTypeJobSetting,
            token: tokenJob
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
            endPointJobSettingScreen
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            methodJobSettingScreen
        );

        bodyJobSettingScreen &&
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(bodyJobSettingScreen)
            );
        runEngine.sendMessage(requestMessage.id, requestMessage);
        return requestMessage.messageId;
    };

    getJobSeekerSubscriptions = async () => {
        const token = await StorageProvider.get("authToken");
        this.apiGetJobSupscriptionPlan = await this.apiCallJobSettingScreen({
            methodJobSettingScreen: "GET",
            endPointJobSettingScreen: 'user_subscriptions',
            tokenJob: token
        });
    }

    handleJobSubscriptionApi(responsePlanJob: any) {
        if (responsePlanJob) {
            if (responsePlanJob.data) {
                this.getSubscriptionsJobPlanFirstSuccessCallBack(responsePlanJob);
            }
        }
    }

    getSubscriptionsJobPlanFirstSuccessCallBack = async (responseJsonJob: any) => {
        if (!responseJsonJob.error) {
            this.setState({ planJobName: responseJsonJob.data[0] })
        }
    }

    getLocationDataOfJob = async () => {
        try {
            const storedCityOfJobs = await StorageProvider.get('selectedCity');
            this.setState({ storedCityOfJobs: storedCityOfJobs });
        } catch (error) {
            console.log('Error loading selected city from AsyncStorage of Jobseeker', error);
        }
    };

    handleUpdateNoti = async (notify: boolean) => {
        const token = await StorageProvider.get("authToken");
        /* istanbul ignore next */
        this.apiUpdateNotification = await this.apiCallJobSettingScreen({
            methodJobSettingScreen: "PATCH",
            endPointJobSettingScreen: 'notification_status_change',
            bodyJobSettingScreen: {
                attributes: {
                    notify
                }
            },
            tokenJob: token
        });
    }

    /* istanbul ignore next */
    handleNotiUpdateApi = async (responseNoti: any) => {
        if (responseNoti.data) {
            const isEnabled = responseNoti.data.attributes.notify
            this.setState({ isEnabled: isEnabled })
            await setStorageData("notifyUser", JSON.stringify(responseNoti.data.attributes.notify));
        }
    }

    /* istanbul ignore next */
    handleGetNotiInfo = async () => {
        const notiJobSeekerData = await getStorageData("notifyUser");
        const notiJob = JSON.parse(notiJobSeekerData)
        this.setState({ isEnabled: notiJob })
    }
    // Customizable Area End
}