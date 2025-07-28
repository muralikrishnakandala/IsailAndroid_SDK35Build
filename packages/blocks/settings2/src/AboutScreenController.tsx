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
    // Customizable Area Start
    txtInputValue: string;
    enableField: boolean;
    txtSavedValue: string;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

  // Customizable Area Start
    // Customizable Area End
export default class AboutScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallId: any;
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            txtInputValue: "",
            txtSavedValue: "A",
            enableField: false,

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
    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {

            let responseJsons = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            if (responseJsons) {

                if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
                    console.log(responseJsons, "responseJson.data")
                    this.UpdateDataSuccesscallBack(responseJsons);
                }
            } else  {
                if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
                    console.log(responseJsons, "responseJson.error")
                    this.UpdateDataFailurecallBack(responseJsons);
                }
            }
        }
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        // Customizable Area End
    }
    // ========================== Get Acess Token API ===============================
    UpdateDataSuccesscallBack = async (responce: any) => {
    }

    UpdateDataFailurecallBack = async (error: any) => {

    };
    // Customizable Area Start
    // Customizable Area End
}