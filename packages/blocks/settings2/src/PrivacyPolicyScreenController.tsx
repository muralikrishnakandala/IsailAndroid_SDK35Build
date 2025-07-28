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
    privacy: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class PrivacyPolicyScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetPrivicyCallId: any = "apiGetPrivicyCallId";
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
            privacy: {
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
        this.PrivyPolicyCallApi()
        // Customizable Area Start
        // Customizable Area End
    }

    PrivyPolicyCallApi(): boolean {
        // Customizable Area Start
        const header = {
            "Content-Type": configJSON.getTermApiContentType,
        };

        const requestPrivicyMessage: any = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );

        this.apiGetPrivicyCallId = requestPrivicyMessage.messageId;

        requestPrivicyMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            `term_and_condition?type=Privacy Policy`
        );

        requestPrivicyMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );

        requestPrivicyMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            configJSON.getTermApiMethodType
        );

        runEngine.sendMessage(requestPrivicyMessage.id, requestPrivicyMessage);
        // Customizable Area End
        return true;
    }

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestTermScreenCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responsePrivicyScreenJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (apiRequestTermScreenCallId && responsePrivicyScreenJson) {
                if (!responsePrivicyScreenJson.error) {
                    this.UpdateDataPrivicySuccesscallBack(responsePrivicyScreenJson)
                }
                else {
                    this.UpdateDataPrivicyFailurecallBack(responsePrivicyScreenJson)
                }
            }
        }
        // Customizable Area End
    }


    UpdateDataPrivicySuccesscallBack = async (response: any) => {
        const PrivicyObject = response.data
        if (response.data) {
            this.setState({ privacy: PrivicyObject })
        } else {
            console.log("Data null..", response)
        }
    }

    UpdateDataPrivicyFailurecallBack = async (error: any) => {
        console.log("errorFailure??..", error)
    };
    // Customizable Area Start
    // Customizable Area End
}