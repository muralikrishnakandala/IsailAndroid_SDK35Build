// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";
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
    searchCandidate: string;
    candidateList: any[];
    token: string;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class CandidatesListController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetCandidateListCallId: any = "apiGetCandidateListCallId";
    focusListener: any;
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
            searchCandidate: '',
            candidateList: [],
            token: "",
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.getToken()
        // Customizable Area Start
        /* istanbul ignore next */
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.getToken();
        });
        // Customizable Area End
    }

    searchCandidate = (text: string) => {
        this.setState({ searchCandidate: text })
    };

    //get Token
    /* istanbul ignore next */
    getToken = async () => {
        try {
            const token = await StorageProvider.get("authToken");
            this.setState(
                {
                    token: token,
                },
                () => {
                    this.candidateCallApi();
                }
            );
        }
        catch (error) {
            console.log("ERRROR GET TOKEN", error);
        }
    };

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    candidateCallApi(): boolean {
        // Customizable Area Start
        const header = {
            "Content-Type": configJSON.validationApiContentType,
        };

        const requestMessage: any = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );

        this.apiGetCandidateListCallId = requestMessage.messageId;

        requestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            `joblistings/${this.props.route?.params?.jobId ?? ""}/candidates?token=${this.state.token}&page=1&per=1000`
        );

        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );

        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            configJSON.validationApiMethodType
        );

        runEngine.sendMessage(requestMessage.id, requestMessage);
        // Customizable Area End
        return true;
    }

    //============================== API Call Function ==============================

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (apiRequestCallId && responseJson) {
                if (apiRequestCallId === this.apiGetCandidateListCallId) {
                    if (!responseJson.error && !responseJson.errors) {
                        this.UpdateDataCandidateSuccesscallBack(responseJson)
                    } else {
                        this.UpdateDataCandidateFailurecallBack(responseJson)
                    }
                }
            }
        }
        // Customizable Area End
    }


    UpdateDataCandidateSuccesscallBack = async (response: any) => {
        console.log(response, "response::response")
        const candidateArray = response
        if (Array.isArray(candidateArray)) {
            this.setState({ candidateList: candidateArray })
        }
    }

    UpdateDataCandidateFailurecallBack = async (error: any) => {
        console.log("errorFailure??", error)
    };
    // Customizable Area Start
    // Customizable Area End
}