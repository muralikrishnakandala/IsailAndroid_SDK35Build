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
    listJob: any;
    loading: boolean;
    page: any;
    totalRecentPages: any;
    searchFeature: string;
    isFetching: boolean;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class RecentJobsScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetMoreRecentData: any;
    _unsubscribeJobSeekerJobListing: any;
    apiGetListRecentJob: any;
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
            page: 1,
            totalRecentPages: 1,
            searchFeature: '',
            isFetching: true,
            listJob: [],
            loading: false,
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.RecentJobData(true);
        // Customizable Area Start
        // Customizable Area End
    }
    
    /* istanbul ignore next */
    searchFilterFeatureJob = (text) => {
        this.setState({ searchFeature: text, page: 1 }, () => {
            this.RecentJobData(true);
        });
    };

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    apiCallRecentJob = async (data: any) => {
        const { contentTypeRecent, methodRecent, endPointRecent, bodyRecent } = data;

        {
            const headerFeature = {
                "Content-Type": contentTypeRecent,
            };
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIRequestMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestHeaderMessage),
                JSON.stringify(headerFeature)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceEndPointMessage),
                endPointRecent
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                methodRecent
            );
            bodyRecent &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodyRecent)
                );

            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };
    //============================== API Call Function ==============================
    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        } 
        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

        if (responseJson && responseJson.joblistings) {
            if (apiRequestCallId === this.apiGetListRecentJob) {
                this.UpdateRecentDataSuccesscallBack(responseJson);
            }
            if (apiRequestCallId === this.apiGetMoreRecentData) {
                this.loadMoreRecentJobSuccessCallBack(responseJson);
            }
        } else if (responseJson && responseJson.errors) {
            if (apiRequestCallId === this.apiGetListRecentJob) {
                this.UpdateRecentDataFailurecallBack(responseJson);
            }
            if (apiRequestCallId === this.apiGetMoreRecentData) {
                this.loadMoreRecentJobFailCallBack(responseJson);
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================
    loadMoreRecentJobSuccessCallBack = (responseJSON: any) => {
        const totalRecentPages = responseJSON.meta.total_pages
        const jobLists = responseJSON.joblistings.data
        const newJobList = [...this.state.listJob, ...jobLists]
        this.setState({ loading: false, listJob: newJobList, totalRecentPages })
    }

    loadMoreRecentJobFailCallBack = (responseJSON: any) => {
        console.log("ERROR load more Recent jobs", responseJSON)
        this.setState({ loading: false })
    }

    /* istanbul ignore next */
    RecentJobData = async (needLoading: boolean) => {
        this.setState({ isFetching: needLoading });
        const tokenOfRecent = await StorageProvider.get("authToken");
        const queryJobRecent = this.state.searchFeature
        let endPointJobListUrl = `joblistings?token=${tokenOfRecent}&page=1&per=35`
        endPointJobListUrl = queryJobRecent ? (endPointJobListUrl + `&query=${queryJobRecent}`):endPointJobListUrl

        this.apiGetListRecentJob = await this.apiCallRecentJob({
            contentTypeRecent: "application/json",
            methodRecent: "GET",
            endPointRecent: endPointJobListUrl,
        });
    }

    /* istanbul ignore next */
    loadMoreJob = async () => {
        const token = await StorageProvider.get("authToken");
        const newPageRecent = this.state.page + 1;
        this.setState({ loading: true, page: newPageRecent })
        const queryJob = this.state.searchFeature

        this.apiGetMoreRecentData = await this.apiCallRecentJob({
            contentTypeRecent: "application/json",
            methodRecent: "GET",
            endPointRecent: `joblistings?token=${token}&query=${queryJob}&page=${newPageRecent}&per=35`,
        });
    }

    UpdateRecentDataSuccesscallBack = async (responce: any) => {
        this.setState({ isFetching: false });
        const joblistingsRecent = responce.joblistings.data;
        
        const totalRecentPages = responce.meta.total_pages
       
        this.setState({ listJob: joblistingsRecent,totalRecentPages })
    }
    UpdateRecentDataFailurecallBack = async (errorFeature: any) => {
        this.setState({ isFetching: false, listJob:[] })
    };
    // Customizable Area Start
    // Customizable Area End
}