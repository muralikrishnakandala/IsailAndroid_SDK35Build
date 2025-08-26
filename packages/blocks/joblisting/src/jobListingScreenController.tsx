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
import { Alert} from "react-native";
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
    search: string;
    isFetching: boolean;
    VerticalDataArray: any;
    loading: boolean;
    page: any;
    totalPages: any;
    canLoadMore:boolean;
    horizontalAds:any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class JobListingScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallId: any;
    apiGetMoreData: any;
    _unsubscribeJobSeekerJobListing: any;
    apiJobseekerGetAdvertisementCallId:any;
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
            search: '',
            isFetching: true,
            VerticalDataArray: '',
            loading: false,
            page: 1,
            totalPages: 1,
            canLoadMore:false,
            horizontalAds:'',
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.jobListingData()
        this.getAdvertisementJobseeker()
        // Customizable Area Start
        this._unsubscribeJobSeekerJobListing = this.props.navigation.addListener("focus", () => {
            this.jobListingData();
            this.getAdvertisementJobseeker();
        });
        // Customizable Area End
    }
    /* istanbul ignore next */
    searchFilterFunction = (text) => {
        this.setState({ isFetching: true,search: text },()=>{
            this.jobListingData();
        })

    };

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    apiCall = async (data: any) => {
        const { contentType, method, endPoint, body } = data;

        {
            const header = {
                "Content-Type": contentType,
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
            body &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(body)
                );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================
    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        }
    
        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));
        
        if (responseJson) {
            if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
                this.UpdateDataSuccesscallBack(responseJson);
            }
            if (apiRequestCallId === this.apiGetMoreData) {
                this.loadMoreJobSuccessCallBack(responseJson);
            }if(apiRequestCallId === this.apiJobseekerGetAdvertisementCallId){
                this.JobseekerGetAdvertisementSuccessCallBack(responseJson);
            }
        } else if (responseJson.errors) {
            if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
                this.UpdateDataFailurecallBack(responseJson);
            }
            if (apiRequestCallId === this.apiGetMoreData) {
                this.loadMoreJobFailCallBack(responseJson);
            }
            if (apiRequestCallId === this.apiJobseekerGetAdvertisementCallId) {
                this.JobseekerGetAdvertisementFailCallBack(responseJson);
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================
    loadMoreJobSuccessCallBack = (responseJSON: any) => {
        if(!responseJSON?.errors){
            const totalPages = responseJSON.meta.total_pages
            const jobList = responseJSON.joblistings.data
            const newJobList = [...this.state.VerticalDataArray, ...jobList]
            this.setState({ loading: false, VerticalDataArray: newJobList, totalPages })
        }
    }

    loadMoreJobFailCallBack = (responseJSON: any) => {
        this.setState({ loading: false ,canLoadMore:false})
    }

    /* istanbul ignore next */
    jobListingData = async () => {
        this.setState({ isFetching: true });
        const token = await StorageProvider.get("authToken");
        const query = this.state.search
            this.apiGetAccessUpdateCallId = await this.apiCall({
                contentType: "application/json",
                method: "GET",
                endPoint: `joblistings?token=${token}&query=${query}&page=1`,
            });
    }

    loadMoreJob = async () => {
        const token = await StorageProvider.get("authToken");
        const newPage = this.state.page + 1;
        this.setState({ loading: true, page: newPage })
        const query = this.state.search

        this.apiGetMoreData = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings?token=${token}&query=${query}&page=${newPage}&jobs_viewed=10`,
        });

    }

    UpdateDataSuccesscallBack = async (response: any) => {
        if(!response.errors){  this.setState({ isFetching: false });
        const joblistings = response.joblistings.data;
        const totalPages = response.meta.total_pages;
        this.setState({ VerticalDataArray: joblistings, totalPages: totalPages });
      }else{
        this.setState({ isFetching: false ,VerticalDataArray:''});
      }
    }
    

    UpdateDataFailurecallBack = async (error: any) => {
        this.setState({ isFetching: false ,VerticalDataArray:''});
        Alert.alert(error?.errors)
    };
    // Customizable Area Start
    /* istanbul ignore next */
    verticalAdsandJob = async (item: any) => {
        if (item.type === "joblisting") {
            this.props.navigation.navigate("JobDetails", { listId: item.id, type: "joblisting" })
        }else if (item.type === "advertisement") {
            this.props.navigation.navigate("JobDetails", { listId: item.id, type: "advertisement" })
        }
    }

    getAdvertisementJobseeker = async () => {
        const token = await StorageProvider.get("authToken");
        this.setState({ isFetching: true });
        this.apiJobseekerGetAdvertisementCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `advertisements?token=${token}`,
        });
    }
    /* istanbul ignore next */
    JobseekerGetAdvertisementSuccessCallBack = async (response: any) => {
        const horizontalAds = response.data
        this.setState({horizontalAds:horizontalAds,isFetching:false})
    }

    JobseekerGetAdvertisementFailCallBack = async (error: any) => {
        Alert.alert(error?.errors);

    }
    // Customizable Area End
}