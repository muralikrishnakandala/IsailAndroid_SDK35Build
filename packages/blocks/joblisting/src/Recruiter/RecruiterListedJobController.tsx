//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { getStorageData } from "../../../../framework/src/Utilities";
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
    txtInputValue: string;
    txtSavedValue: string;
    enableField: boolean;
    // Customizable Area Start
    VerticalDataArray: any;
    search: string;
    modalVisible: boolean;
    modalVisiblePopUp: boolean;
    selectedItemId: any;
    firstName: string,
    lastName: string,
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class RecruiterListedJobController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallIds: any;
    apiRemoveListedJobCallId: any;
    getFullNameApiCallId: any;
    _unsubscribe: any;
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
            VerticalDataArray: '',
            search: '',
            modalVisible: false,
            modalVisiblePopUp: false,
            selectedItemId: null,
            firstName: "",
            lastName: "",
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        this.appliedJobData();
        this._unsubscribe = this.props.navigation.addListener("focus", () => {
            this.getFullNameOfProfile();
            this.appliedJobData();
        });
        // Customizable Area End
    }
    async componentWillUnmount() {
        // Customizable Area Start
        /* istanbul ignore next */
        this._unsubscribe();
        // Customizable Area End
    }
    searchFilterFunctionlisted = (text: any) => {
        /* istanbul ignore next */
        this.setState({ search: text })
        this.appliedJobData()
    };

    //============================== All API Recieve Function ==============================
    apiCalllistedjobs = async (data: any) => {
        const { contentType, method, endPoint, bodylistedjobs, token } = data;
        /* istanbul ignore next */
        {
            const header = {
                "Content-Type": contentType,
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
                endPoint
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                method
            );
            bodylistedjobs &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodylistedjobs)
                );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    /* istanbul ignore next */
    apiCallRemoveListedJob = async (data: any) => {
        const { method, endPoint } = data;
        {
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIRequestMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceEndPointMessage),
                endPoint
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                method
            );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================

    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        }
        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));
        /* istanbul ignore next */
        switch (apiRequestCallId) {
            case this.getFullNameApiCallId:
                if (responseJson) {
                    this.getFullNameSuccesscallBacks(responseJson);
                } else {
                    this.getFullNameFailurecallBacks(responseJson);
                }
                break;

            case this.apiGetAccessUpdateCallIds:
                if (responseJson && responseJson.errors) {
                    this.listedJobFailurecallBack(responseJson);
                } else if (responseJson) {
                    this.listedJobSuccesscallBack(responseJson);
                }
                break;

            case this.apiRemoveListedJobCallId:
                if (responseJson && responseJson.errors) {
                    this.removeListedJobFailureCallback(responseJson);
                } else if (responseJson) {
                    this.removeListedJobSuccessCallback();
                }
                break;

            default:
                break;
        }
        // Customizable Area End
    }



    RemoveListedJobModelButton = () => {
        this.setState({ modalVisiblePopUp: true, modalVisible: false })
    }

    onRemoveConfirmPress = () => {
        this.setState({ modalVisiblePopUp: false, modalVisible: false })
        this.removeListedJob()
    }

    // ========================== Get Acess Token API ===============================
    /* istanbul ignore next */
    appliedJobData = async () => {
        const token = await StorageProvider.get("authToken");
        console.log(token, "tokenn")
        const query = this.state.search
        this.apiGetAccessUpdateCallIds = await this.apiCalllistedjobs({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings/recruiter_joblisting?token=${token}&query=${query}`,
        });
    }

    listedJobSuccesscallBack = async (responce: any) => {
        console.log(responce, "responce??")
        const VerticalDataArray = responce.data
        this.setState({ VerticalDataArray: VerticalDataArray })
    }

    listedJobFailurecallBack = async (error: any) => {
        console.log(error, "error??")
    };

    gotoCondidate = () => {
        this.props.navigation.navigate("CandidatesList", { jobId: this.state.selectedItemId })
        this.setState({ modalVisible: false })
    }
    /* istanbul ignore next */
    removeListedJob = async () => {
        const token = await StorageProvider.get("authToken");
        this.apiRemoveListedJobCallId = await this.apiCallRemoveListedJob({
            method: "DELETE",
            endPoint: `joblistings/${this.state.selectedItemId}?token=${token}`
        })
    }

    removeListedJobSuccessCallback = () => {
        /* istanbul ignore next */
        const tempJobs = [...this.state.VerticalDataArray].filter(job => job.id !== this.state.selectedItemId)
        this.setState({ VerticalDataArray: tempJobs })
    }

    /* istanbul ignore next */
    removeListedJobFailureCallback = async (error: any) => {
        console.log(error, "error??")
    };

    EditModelButton = () => {
        this.setState({ modalVisible: false })
        this.props.navigation.navigate("RecruiterEditJobPost", { listId: this.state.selectedItemId })
    }
    CandidatesModelButton = (item: any) => {

        console.log(item, "item.selectedItemId")
        this.props.navigation.navigate("RecruiterJobPost", { listId: item })
        this.setState({ modalVisible: false })
    }

    /* istanbul ignore next */
    getFullNameOfProfile = async () => {
        let user_id = await getStorageData("userId");
        let authToken = await getStorageData("authToken");
        this.getFullNameApiCallId = await this.apiCalllistedjobs({
            contentType: "application/json",
            method: "GET",
            endPoint: `profile_bios/${user_id}/edit`,
            token: authToken,
        });
    }
    getFullNameSuccesscallBacks = async (responce: any) => {
        console.log("getFullNameSuccesscallBacks", responce)
        const firstName = responce.first_name
        const lastName = responce.last_name
        this.setState({ firstName: firstName, lastName: lastName })
    }
    getFullNameFailurecallBacks = async (error: any) => {
        console.log("getFullNameFailurecallBacks")
    }
    // Customizable Area Start
    menuTrigger = (item) => this.setState({ jobOptionModal: true, selectedItemId: item?.id })
    // Customizable Area End
}