// @ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { getStorageData,setStorageData } from "../../../../framework/src/Utilities";
import { Message } from "../../../../framework/src/Message";

// Customizable Area Start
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
    ads: Array;
    selectedFrequency: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class FrequencyScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAdsFrequency: any;
    apiSetAdsFrequency: any;
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            txtInputValue: "",
            txtSavedValue: "A",
            enableField: false,
            isEnabled: false,
            ads: [],
            selectedFrequency: '',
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
        this.getAdsFrequency();
        this.loadselectedFrequency()
        // Customizable Area End
    }
    // Customizable Area Start

    async receive(from: string, message: Message) {
        // Customizable Area Start

        // Extract message data
        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));
        const hasErrors = responseJson && responseJson.errors;

        // Check which API request was made and handle success or error
        if (apiRequestCallId === this.apiGetAdsFrequency) {
            if (hasErrors) {
                this.getAdsFequencyFailCallBack(responseJson);
            } else {
                this.getFrequncySuccessCallBack(responseJson);
            }
        }

        if (apiRequestCallId === this.apiSetAdsFrequency) {
            if (hasErrors) {
                console.log("Error ==>", responseJson);
            } else {
                this.setFrequencySuccessCallBack(responseJson);
            }

            // Customizable Area End
        }
    }


    getFrequencyapiCall = async (data: any) => {
        const { contentType, method, endPoint, body } = data;

        const header = {
            "Content-Type": contentType,
        };

        const getFrequencyrequestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );
        getFrequencyrequestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );
        getFrequencyrequestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            endPoint
        );
        getFrequencyrequestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        body &&
            getFrequencyrequestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(body)
            );
        runEngine.sendMessage(getFrequencyrequestMessage.id, getFrequencyrequestMessage);
        return getFrequencyrequestMessage.messageId;
    };

    getFrequncySuccessCallBack = (responseJSON: any) => {
        this.setState({ ads: responseJSON.data })
    }

    setFrequencySuccessCallBack = (responseJSON: any) => {
        console.log("updated ads")
        this.getAdsFrequency()
    }


    getAdsFequencyFailCallBack = (responseJSON: any) => {
        console.log("Ads ====> ", JSON.stringify(responseJSON))
    }

    getAdsFrequency = async () => {
        const token = await getStorageData('authToken')
        this.apiGetAdsFrequency = await this.getFrequencyapiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `ads_frequencies?token=${token}`,
        });
    }

    selectFrequency = async (adsCount: any, jobCount: any, name: any) => {
        this.setState({ selectedFrequency: name })
        const token = await getStorageData('authToken')
        this.apiSetAdsFrequency = await this.getFrequencyapiCall({
            contentType: "application/json",
            method: "POST",
            endPoint: `set_advertisements_frequency?token=${token}&ads_count=${adsCount}&jobs_count=${jobCount}`,
        });
        try {
            await setStorageData('selectedFrequencyName', name);
        } catch (error) {
            console.log('Error saving selectedFrequency to AsyncStorage', error);
        }
    }
    loadselectedFrequency = async () => {
            const storedFrequency = await getStorageData('selectedFrequencyName');
            if (storedFrequency) {
                this.setState({ selectedFrequency: storedFrequency });
            } else {
               console.log(error,"stored frequency name not present")
            }
    };

    // Customizable Area End
}