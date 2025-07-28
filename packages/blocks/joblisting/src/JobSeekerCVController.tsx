
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";
import StorageProvider from "../../../framework/src/StorageProvider";

// Customizable Area Start
import { setStorageData } from "../../../framework/src/Utilities";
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
    jobSeekerCVData: any;
    jobSeekerCVMessage: string;
    authToken: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class JobSeekerCVController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiJobSeekerCVCallId: any = "apiJobSeekerCVCallId";
    _unsubscribeJobSeekerCV: any;
    // Customizable Area End

    constructor(props: Props) {
        super(props);
        this.receive = this.receive.bind(this);

        this.state = {
            // Customizable Area Start
            jobSeekerCVData: {},
            jobSeekerCVMessage: '',
            authToken: ""
            // Customizable Area End
        };

        // Customizable Area Start
        this.subScribedMessages = [
            getName(MessageEnum.RestAPIResponceMessage),
            getName(MessageEnum.ReciveUserCredentials),
            // Customizable Area Start
            // Customizable Area End
        ];
        // Customizable Area End

        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
    }

    async componentDidMount() {
        // Customizable Area Start
        this.getAuthToken();
        this._unsubscribeJobSeekerCV = this.props.navigation.addListener("focus", () => {
            this.getAuthToken();
        });
        // Customizable Area End
    }

    // Customizable Area Start
    /* istanbul ignore next */
    async getAuthToken() {
        const authToken = await StorageProvider.get("authToken");
        console.log(authToken, "authToken???")
        this.setState({ authToken: authToken }, () => {
            this.jobseekerCVapiCall();
        })
    }

    /* istanbul ignore next */
    jobseekerCVapiCall = () => {
        // Customizable Area Start
        // headers of API
        const header = {
            "Content-Type": configJSON.jobSeekerApiContentType,
        };


        const requestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );

        // ================== Matches ID's ====================================
        this.apiJobSeekerCVCallId = requestMessage.messageId;

        // ================== API URL ====================================
        requestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            `user_cv?token=${this.state.authToken}`
        );

        // ================== API method =================================
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            "GET"
        );

        // ================== header ========================================
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );

        runEngine.sendMessage(requestMessage.id, requestMessage);
        // Customizable Area End
        return true;
    };

    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiJobSeekerCVRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );
            const responseJobSeekerCVJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            // Abhijeet
            if (apiJobSeekerCVRequestCallId === this.apiJobSeekerCVCallId) {
                if (responseJobSeekerCVJson && !responseJobSeekerCVJson.errors) {
                    this.jobSeekerCVSuccesscallBack(responseJobSeekerCVJson);
                    this.saveCVStorage(responseJobSeekerCVJson)
                } else {
                    this.jobSeekerCVFailurescallBack(responseJobSeekerCVJson);
                }
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================
    // Customizable Area Start
    /* istanbul ignore next */
    jobSeekerCVSuccesscallBack(responseJson: any) {
        const dataJobSeekerCV = responseJson.data.data.attributes;
        this.setState({ jobSeekerCVData: dataJobSeekerCV })
        console.log(dataJobSeekerCV, "dataJobSeekerCVhello")
        const jobSeekerCVMessage = responseJson.message
        this.setState({ jobSeekerCVMessage: jobSeekerCVMessage })
    }

    /* istanbul ignore next */
    jobSeekerCVFailurescallBack(responseJson: any) {
        console.log("ERROR job seeker", responseJson);
    }

    saveCVStorage = async (responseJson: any) => {
        await setStorageData("CVData", JSON.stringify(responseJson))
    }
    // Customizable Area End
}