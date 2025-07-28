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
import { getStorageData, setStorageData } from "../../../framework/src/Utilities";
// Customizable Area End

export const configJSON = require("./config");
export let splashClientSDKObj: any = null;
export interface IjobTypeItem {
  id: string;
  label: string;
  value: string;
}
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
  noData: string;
  jobOptionModal: boolean;
  selectedJobId: any;
  jobRemoveConfirmModal: boolean;
  jobTypeArr: Array<IjobTypeItem>;
  jobTypeId: string;
  jobType: string;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobRecruiterListingScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiGetAccessUpdateCallId: any;
  _unsubscribeRecruiterJobListing: any;
  apiRemoveRecruiterJobCallId: any;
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
      VerticalDataArray: "",
      search: "",
      noData: "",
      jobOptionModal: false,
      selectedJobId: null,
      jobRemoveConfirmModal: false,
      jobTypeArr: [
        {
          id: "1", // acts as primary key, should be unique and non-empty string
          label: "Shore",
          value: "shore",
        },
        {
          id: "2",
          label: "Ship", //Changed from Off-Shore to ship in UI only as of now 
          value: "ship",
        },
      ],
      jobTypeId: "1",
      jobType: "shore",
      // Customizable Area End
    };
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.jobListingData();
    const jobType = await getStorageData("jobTypeShipShore")
    if(!jobType) {
      setStorageData('jobTypeShipShore',"shore")
    }
    this._unsubscribeRecruiterJobListing = this.props.navigation.addListener(
      "focus",
      () => {
        this.jobListingData();
      }
    );
    // Customizable Area End
  }

  searchFilterFunctionRec = (text) => {
    const textData = text;
    this.setState({ search: textData });
    /* istanbul ignore next */
    this.jobListingData();
  };

  //============================== All API Recieve Function ==============================
  apiCallRecruiterJobList = async (data: any) => {
    const {
      contentType,
      methodRecJobList,
      endPointRecruiterJobList,
      bodyRecJobList,
    } = data;
    /* istanbul ignore next */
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
        endPointRecruiterJobList
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestMethodMessage),
        methodRecJobList
      );
      bodyRecJobList &&
        requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          JSON.stringify(bodyRecJobList)
        );
      runEngine.sendMessage(requestMessage?.id, requestMessage);
      return requestMessage.messageId;
    }
  };
  //============================== API Call Function ==============================
  /* istanbul ignore next */
  async receive(from: string, message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      const responseRecListingJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if (responseRecListingJson && !responseRecListingJson.errors) {
        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
          this.jobListingDataSuccesscallBack(responseRecListingJson);
        } else if (apiRequestCallId === this.apiRemoveRecruiterJobCallId) {
          this.recListRemoveListedJobSuccessCallback();
        }
      } else if (responseRecListingJson && responseRecListingJson.errors) {
        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
          this.jobListingDataFailurecallBack(responseRecListingJson);
        } else if (apiRequestCallId === this.apiRemoveRecruiterJobCallId) {
          this.recListRemoveListedJobFailureCallback(responseRecListingJson);
        }
      }
    }
    // Customizable Area End
  }
  // ========================== Get Acess Token API ===============================
  /* istanbul ignore next */
  jobListingData = async () => {
    const token = await StorageProvider.get("authToken");
    this.apiGetAccessUpdateCallId = await this.apiCallRecruiterJobList({
      contentType: "application/json",
      methodRecJobList: "GET",
      endPointRecruiterJobList: `joblistings/recruiter_joblisting?token=${token}&query=${this.state.search}`,
    });
  };

  /* istanbul ignore next */
  jobListingDataSuccesscallBack = async (responce: any) => {
    const VerticalDataArray = responce.data;
    this.setState({ VerticalDataArray: VerticalDataArray });
    if (VerticalDataArray === null)
      this.setState({ noData: "No Posts or Jobs Yet" });
  };

  /* istanbul ignore next */
  jobListingDataFailurecallBack = async (error: any) => {
    console.log(error, "error??");
  };
  // Customizable Area Start
  /* istanbul ignore next */
  goToEditRecJobPost = () => {
    this.setState({ jobOptionModal: false });
    this.props.navigation.navigate("RecruiterEditJobPost", {
      listId: this.state.selectedJobId,
    });
  };

  /* istanbul ignore next */
  openJobRemoveModal = () => {
    this.setState({ jobRemoveConfirmModal: true, jobOptionModal: false });
  };

  /* istanbul ignore next */
  onConfirmRemoveRecJob = () => {
    this.setState({ jobRemoveConfirmModal: false, jobOptionModal: false });
    this.removeRecruiterJob();
  };

  /* istanbul ignore next */
  removeRecruiterJob = async () => {
    const token = await StorageProvider.get("authToken");
    this.apiRemoveRecruiterJobCallId = await this.apiCallRecruiterJobList({
      methodRecJobList: "DELETE",
      endPointRecruiterJobList: `joblistings/${this.state.selectedJobId}?token=${token}`,
    });
  };

  /* istanbul ignore next */
  goToCandidateScreen = () => {
    this.props.navigation.navigate("CandidatesList", {
      jobId: this.state.selectedJobId,
    });
    this.setState({ jobOptionModal: false });
  };

  /* istanbul ignore next */
  recListRemoveListedJobSuccessCallback = () => {
    const recListJobs = [...this.state.VerticalDataArray].filter(
      (job) => job.id !== this.state.selectedJobId
    );
    this.setState({ VerticalDataArray: recListJobs });
  };

  /* istanbul ignore next */
  recListRemoveListedJobFailureCallback = async (error: any) => {
    console.log(error, "error??");
  };
  // Customizable Area End
}
