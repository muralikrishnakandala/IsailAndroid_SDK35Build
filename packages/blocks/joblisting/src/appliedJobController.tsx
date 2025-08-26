//@ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider";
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
    VerticalDataArray: Array<any>;
    search: string;
    jobseekerFirstName: string;
    jobseekerLastName: string;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class AppliedJobController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallIds: any;
    getJobseekerFullNameApiCallId: any;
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
            VerticalDataArray: [],
            search: '',
            jobseekerFirstName: '',
            jobseekerLastName: ''
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        this.appliedJobData();
        /* istanbul ignore next */
        this.focusListener = this.props.navigation.addListener('focus', () => {
            this.appliedJobData()
            this.getJobseekerFullNameOfProfile();
        });
        // Customizable Area End
    }

    searchFilterFunction = (text) => {
        /* istanbul ignore next */
        this.setState({ search: text })
        this.appliedJobData()
    };

    //============================== All API Recieve Function ==============================
    apiCallAppliedJob = async (data: any) => {
        const { contentType, method, endPoint, bodyApplied, token } = data;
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
            bodyApplied &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodyApplied)
                );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================

    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (responseJson) {

                if (apiRequestCallId === this.apiGetAccessUpdateCallIds) {
                    console.log(responseJson, "responseJson.data")
                    this.AppliedJobSuccesscallBack(responseJson);
                }
                if (apiRequestCallId === this.getJobseekerFullNameApiCallId) {
                    this.getJobseekerFullNameSuccesscallBacks(responseJson);
                }
            } else if (responseJson && responseJson.errors) {
                if (apiRequestCallId === this.apiGetAccessUpdateCallIds) {
                    console.log(responseJson, "responseJson.error")
                    this.AppliedJobFailurecallBack(responseJson);
                }
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================
    /* istanbul ignore next */
    appliedJobData = async () => {
        const token = await StorageProvider.get("authToken");
        this.apiGetAccessUpdateCallIds = await this.apiCallAppliedJob({
            contentType: "application/json",
            method: "GET",
            endPoint: `applied_jobs?token=${token}&page=1&per=1000`,
        });
    }
    /* istanbul ignore next */
    AppliedJobSuccesscallBack = async (responce: any) => {
        console.log(JSON.stringify(responce), "responce??")
        if (!responce?.message) {
            const VerticalDataArray = responce.data;
            if (this.state.search) {
                this.setState({ VerticalDataArray: VerticalDataArray.filter((item:any) => item?.attributes?.joblisting?.job_title?.toLowerCase()?.includes(this.state.search.toLowerCase())) })
            } else {
                this.setState({ VerticalDataArray: VerticalDataArray })
            }
        }
    }

    AppliedJobFailurecallBack = async (error: any) => {
        console.log(error, "error??")
    };

    getJobseekerFullNameOfProfile = async () => {
        let user_id = await getStorageData("userId");
        let authToken = await getStorageData("authToken");
        this.getJobseekerFullNameApiCallId = await this.apiCallAppliedJob({
            contentType: "application/json",
            method: "GET",
            endPoint: `profile_bios/${user_id}/edit`,
            token: authToken,
        });
    }
    getJobseekerFullNameSuccesscallBacks = async (responce: any) => {
        console.log("getFullNameSuccesscallBacks", responce)
        const jobseekerFirstName = responce.first_name
        const jobseekerLastName = responce.last_name
        this.setState({ jobseekerFirstName: jobseekerFirstName, jobseekerLastName: jobseekerLastName })
    }
    // Customizable Area Start
    // Customizable Area End
}