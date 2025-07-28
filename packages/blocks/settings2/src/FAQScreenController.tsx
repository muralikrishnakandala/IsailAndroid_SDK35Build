// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import { getStorageData } from "../../../framework/src/Utilities";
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
    txtInputValue: string;
    txtSavedValue: string;
    enableField: boolean;
    // Customizable Area Start
    faqState: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class FAQScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetfaqStateCallId: any = "apiGetfaqStateCallId";
    // Customizable Area End

    constructor(props: Props) {
        super(props);
        this.receive = this.receive.bind(this);

        // Customizable Area Start
        this.subScribedMessages = [
            getName(MessageEnum.RestAPIResponceMessage),
            getName(MessageEnum.ReciveUserCredentials),
            // Customizable Area Start
            // Customizable Area End
        ];

        this.state = {
            txtInputValue: "",
            txtSavedValue: "A",
            enableField: false,
            // Customizable Area Start
            faqState: ""
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.getFAQCallApi()
        // Customizable Area Start
        // Customizable Area End
    }

    getfaqStateCallApi = async (data: any) => {
        // Customizable Area Start
        const { methodJobfaqState, endPointfaqState, tokenFaq, contentTypeFeq } = data;
        const headerfaqState = {
            "Content-Type": contentTypeFeq,
            token: tokenFaq
        };

        const requestfaqStateMessage: any = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );
        requestfaqStateMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(headerfaqState)
        );

        requestfaqStateMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            endPointfaqState
        );
        requestfaqStateMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            methodJobfaqState
        );
        runEngine.sendMessage(requestfaqStateMessage.id, requestfaqStateMessage);
        return requestfaqStateMessage.messageId;
        // Customizable Area End
    }

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestfaqStateScreenCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );
            let responseTermScreenJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (apiRequestfaqStateScreenCallId && responseTermScreenJson) {
                if (!responseTermScreenJson.error) {
                    this.UpdateDatafaqStateSuccesscallBack(responseTermScreenJson)
                }
                else {
                    this.UpdateDatafaqStateFailurecallBack(responseTermScreenJson)
                }
            }
        }
        // Customizable Area End
    }

    getFAQCallApi = async () => {
        const authToken = await getStorageData("authToken");
        /* istanbul ignore next */
        this.apiGetfaqStateCallId = await this.getfaqStateCallApi({
            contentTypeFeq: "application/json",
            methodJobfaqState: "GET",
            endPointfaqState: `faqs`,
            tokenFaq: authToken,
        });
    }

    UpdateDatafaqStateSuccesscallBack = async (responsefaqState: any) => {
        console.log(responsefaqState, "responsefaqStateresponsefaqState")
        const faqObject = responsefaqState?.data?.attributes?.video_title
        this.setState({ faqState: faqObject })
    }

    UpdateDatafaqStateFailurecallBack = async (errorfaqState: any) => {
        console.log("errorFailure?faqState", errorfaqState)
    };
    // Customizable Area Start
    // Customizable Area End
}