// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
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
    terms: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class TermConditionScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetTermCallId: any = "apiGetTermCallId";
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
            terms: {
                attributes: {
                    title: "",
                    description: ""
                }
            },
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.getTermCallApi()
        // Customizable Area Start
        // Customizable Area End
    }

    getTermCallApi(): boolean {
        // Customizable Area Start
        const header = {
            "Content-Type": configJSON.getTermApiContentType,
        };

        const requestTermMessage: any = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );

        this.apiGetTermCallId = requestTermMessage.messageId;

        requestTermMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            `term_and_condition?type=Terms and Conditions`
        );

        requestTermMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );

        requestTermMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            configJSON.getTermApiMethodType
        );

        runEngine.sendMessage(requestTermMessage.id, requestTermMessage);
        // Customizable Area End
        return true;
    }

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestTermScreenCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseTermScreenJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (apiRequestTermScreenCallId && responseTermScreenJson) {
                if (!responseTermScreenJson.error) {
                    this.UpdateDataTermSuccesscallBack(responseTermScreenJson)
                }
                else {
                    this.UpdateDataTermFailurecallBack(responseTermScreenJson)
                }
            }
        }
        // Customizable Area End
    }


    UpdateDataTermSuccesscallBack = async (response: any) => {
        const termObject = response.data
        if (response.data) {
            this.setState({ terms: {attributes:{description:termObject.attributes. description }}})
        } else {
            console.log("Data null", response)
        }
    }

    UpdateDataTermFailurecallBack = async (error: any) => {
        console.log("errorFailure??", error)
    };
    // Customizable Area Start
    // Customizable Area End
}