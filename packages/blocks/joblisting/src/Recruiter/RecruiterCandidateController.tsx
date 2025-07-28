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
import { Alert, PermissionsAndroid, Platform } from "react-native";
import { getStorageData } from "../../../../framework/src/Utilities";
import RNFS from 'react-native-fs'
import { PERMISSIONS } from 'react-native-permissions';

interface TrainingCertificateType {
    training_and_certifications: string;
    file_name: string;
};

interface STCWType{
  stcw_certificate: string;
  file_name: string;
};
// Customizable Area End

export const configJSON = require("../config");
export let splashClientSDKObj: any = null;

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  candidateId: string;
  jobId: string;
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  requriedCertificate: any;
  candidateCVData: any;
  candidateStatus: string; // REJECTED, SHORTLISTED
  modalVisiblePopUp: boolean;
  modalTitle: string;
  modalDescription: string;
  modalConfirmText: string;
  modalType: "Approve" | "Reject" | "ConfirmApprove" | "ConfirmReject";
  statusUpdated: boolean;
  statusResultText: string;
  modalVisible: boolean;
  videoName: string;
  condidateCvName:string;
  loading: boolean;
  STCWCertificates: Array[];
  trainingCertificate: Array[];
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterCandidateController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  apiCandidateCVCallId: any;
  apiUpdateCandidateStatusCallId: any;
  getCandidateCVUrlApiCallId: any;
  getCandidateVideoCvApiCallId: any;
  VideoCvNamingApiCallId: any;
  getCandidateSTCWCertificateApiCallId: string = ""; 
  getCandidateTrainingCertificateApiCallId: string = "";
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: configJSON.timeout,
      requriedCertificate: "",
      candidateId: "",
      jobId: "",
      candidateCVData: null,
      candidateStatus: "",
      modalVisiblePopUp: false,
      statusUpdated: false,
      statusResultText: "",
      modalVisible: false,
      videoName: "",
      STCWCertificates:[],
      condidateCvName:"",
      trainingCertificate:[]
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
  /* istanbul ignore next */
  async componentDidMount() {
    // Customizable Area Start
    this.getTrainingCertificate();
    this.getSTCWCertificate();
    this.getCandidateCVData();
    this.getCandidateStatus();
    this.VideoCvNaming();
    // Customizable Area End
  }
  /* istanbul ignore next */
  async componentDidUpdate() {
    // Customizable Area Start
    this.timeOutFunction()
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  timeOutNavigationFunction = async () => {
    this.setState({ modalVisible: false })
  }
  /* istanbul ignore next */
  timeOutFunction = async () => {
    if (this.state.modalVisible) {
      setTimeout(() => { this.timeOutNavigationFunction() }, 3000)
    }
  }

  onConnectButtonPressed = () => {
    /* istanbul ignore next */
    if(this.state.candidateStatus === "shortlisted") return;
    this.setState({
      modalVisiblePopUp: true,
      modalDescription: "Are you sure if you want to connect this candidate?",
      modalConfirmText: "Connect",
      modalTitle: "Accept Candidate",
      modalType: "Approve",
    });
  };

  onApproveRejectPress = () => {
    this.setState({
      modalVisiblePopUp: false,
    });
    this.updateCandidateStatus(
      this.state.modalType === "Approve" ? "approved" : "rejected"
    );
  };

  onRejectButtonPressed = () => {
    /* istanbul ignore next */
    if(this.state.candidateStatus === "rejected") return;
    this.setState({
      modalVisiblePopUp: true,
      modalDescription: "Are you sure if you want to reject this candidate?",
      modalConfirmText: "Reject",
      modalTitle: "Reject Candidate",
      modalType: "Reject",
    });
  };

  onModalResultConfirmPressed = () => {
    /* istanbul ignore next */
    this.setState({
      modalVisiblePopUp: false,
      statusUpdated: true,
      statusResultText:
        this.state.modalType === "ConfirmApprove"
          ? "Connection Sent"
          : "Rejection Sent",
    });
  };

  onModalClosePressed = () => {
    this.setState({ modalVisiblePopUp: false });
  };

  //============================== All API Recieve Function ==============================
  apiRequestMessage = async (data: any) => {
    const { contentType, method, endpoint, body, token } = data;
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
        endpoint
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestMethodMessage),
        method
      );

      body &&
        requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          body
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
      this.setState({ loading: false });
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );
      const responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (responseJson && !responseJson.errors) {
        this.handleResponseWithData(apiRequestCallId, responseJson);
      } else if (responseJson && responseJson.errors) {
        this.handleResponseWithErrors(apiRequestCallId, responseJson);
      }
    }
    // Customizable Area End
  }

  handleResponseWithData(apiRequestCallId: string, responseJson: any) {
    /* istanbul ignore next */
    if (apiRequestCallId === this.apiCandidateCVCallId) {
      this.getCandidateCVSuccess(responseJson.data);
    } else if (apiRequestCallId === this.apiUpdateCandidateStatusCallId) {
      this.updateCandidateStatusSuccess();
    }else if (apiRequestCallId === this.getCandidateSTCWCertificateApiCallId) {
      this.STCWCertificateSuccessCallBack(responseJson);
    }
    else if (apiRequestCallId === this.getCandidateTrainingCertificateApiCallId) {
      this.trainingCertificateSuccessCallBack(responseJson);
    } 
    else if (apiRequestCallId === this.getCandidateCVUrlApiCallId && !responseJson.errors) {
      this.getCVUrlSuccessCallBack(responseJson);
    } else if (apiRequestCallId === this.getCandidateVideoCvApiCallId) {
      this.getVideoCvSuccessCallBack(responseJson);
    } else if (apiRequestCallId === this.VideoCvNamingApiCallId) {
      this.VideoCvNamingSuccessCallBack(responseJson);
    }
  }

  handleResponseWithErrors(apiRequestCallId: string, responseJson: any) {
    /* istanbul ignore next */
        if (apiRequestCallId === this.getCategoriesApiCallId) {
      this.getCandidateCVFailure(responseJson);
    } else if (apiRequestCallId === this.apiUpdateCandidateStatusCallId) {
      this.updateCandidateStatusFailure(responseJson);
    }
    else if (apiRequestCallId === this.getCandidateVideoCvApiCallId) {
      this.getVideoCvFailure(responseJson);
    }
      }


  // ========================== Get Acess Token API ===============================
  /* istanbul ignore next */
  // Customizable Area Start

  getCandidateStatus = () => {
    const candidateStatus = this.props?.route?.params?.status;
    this.setState({ candidateStatus });
  }

  getCandidateCVData = async () => {
    const candidateId = this.props?.route?.params?.candidateId;
    const jobId = this.props?.route?.params?.jobId;
    console.log(candidateId, "candidateId_jobId", jobId)
    const token = await StorageProvider.get("authToken");
        this.apiCandidateCVCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint: `joblistings/${jobId}/candidate_cv?token=${token}&candidate_id=${candidateId}`,
    });
  };

  getCandidateCVSuccess = (data: any) => {
    const fullNameParts = [
      data.attributes?.first_name,
      data.attributes?.middle_name,
      data.attributes?.last_name,
    ].filter((part) => part !== null);
    const fullName = fullNameParts.join(" ");
    const shortBio = data.attributes?.bio;
    const skills = [];
    const linkedlin = data.attributes?.linkedin_url;
    /* istanbul ignore next */
    const workExperiences = data.attributes?.work_experiences.map(
      (experience) => {
        const dateRange =
          experience.start_date && experience.end_date
            ? `${experience.start_date} ${experience.end_date}`
            : "";
        return {
          company: experience.company,
          vesselName: experience.vessel_name,
          dateRange: dateRange,
          vesselPosition: experience.vessel_position,
          vesselType: experience.vessel_type,
        };
      }
    );
    /* istanbul ignore next */
    this.setState({
      candidateCVData: { fullName, shortBio, skills, workExperiences,linkedlin },
    });
  };

  getCandidateCVFailure = async (error: any) => {
    Alert.alert("somethink went wrong", error)
  }

  updateCandidateStatus = async (status: string) => {
    this.setState({ loading: true });
    const token = await StorageProvider.get("authToken");
    /* istanbul ignore next */

    this.apiUpdateCandidateStatusCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "PATCH",
      endpoint: `job_application_status_update?token=${token}&user_id=${this.props?.route?.params?.candidateId}&joblisting_id=${this.props?.route?.params?.jobId}`,
      body: JSON.stringify({
        data: {
          status: status,
        },
      }),
    });
  };

  updateCandidateStatusSuccess = () => {
    const modalTitle =
      this.state.modalType === "Approve" ? "Connection Sent" : "Rejection Sent";
    const modalDescription =
      this.state.modalType === "Approve"
        ? "Your request to connect with the candidate sent successfully!"
        : "Your request to reject the candidate sent successfully!";
    const modalType =
      this.state.modalType === "Approve" ? "ConfirmApprove" : "ConfirmReject";
    this.setState({
      modalVisiblePopUp: true,
      modalTitle: modalTitle,
      modalDescription: modalDescription,
      modalType: modalType,
    });
  };

  updateCandidateStatusFailure = async (error) => {
    Alert.alert("somethink went wrong", error)
  }

  /* istanbul ignore next */
  getCVUrlSuccessCallBack = (responseJson: any) => {
    const condidateCvName = responseJson?.file_name ?? ""
    this.setState({condidateCvName:condidateCvName})
    const url = responseJson.personalise_cv
    this.checkPermission(url, this.state.condidateCvName)
  }

  /* istanbul ignore next */
  downloadCandidateCv = async () => {
    const candidateId = this.props?.route?.params?.candidateId;
    const jobId = this.props?.route?.params?.jobId;
    this.setState({loading:true})
    const authToken = await getStorageData("authToken");
    this.getCandidateCVUrlApiCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint: `download_candidate_cv?token=${authToken}&candidate_id=${candidateId}&joblisting_id=${jobId}`,
    });
  }
  /* istanbul ignore next */
  checkPermission = async (cvUrl: string, fileName: string) => {
    try {
      const isPermitted = await Platform.OS === 'android' ? PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
      ): PERMISSIONS.IOS.PHOTO_LIBRARY;
      if (isPermitted) {
        this.downloadFile(cvUrl, fileName);
      } else {
        const getPermission = await Platform.OS === 'android' ? PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
        ): PERMISSIONS.IOS.PHOTO_LIBRARY;
        // Alert.alert(getPermission)
        getPermission === "granted"
          ? this.downloadFile(cvUrl, fileName)
          : this.showAlert("Error", "Permission denied");
      }
    } catch (error) {
      console.log("error ==>", error)
      Alert.alert("CV not Found")
    }
  };

  /* istanbul ignore next */
  downloadFile = async (cvUrl: string, fileName: string,) => {
    const filePath = Platform.OS === 'android' ? RNFS.DownloadDirectoryPath : RNFS.DocumentDirectoryPath;
    let filePathRecName = fileName
    const fileRecExist = await RNFS.exists(filePath + "/" + filePathRecName)
    if (fileRecExist) {
      if (filePathRecName.includes(")")) {
        const newFileName = fileName.split("(")
        const numberFile = newFileName[1].split(")")
        const incrementNumber = parseInt(numberFile[0]) + 1
        filePathRecName = newFileName[0] + "(" + incrementNumber + ")" + numberFile[1]
      } else {
        const newFileName = fileName.split(".")
        filePathRecName = newFileName[0] + "(1)." + newFileName[1]
      }
      this.downloadFile(cvUrl, filePathRecName)
    } else {
      RNFS.downloadFile({

        fromUrl: cvUrl,

        toFile: filePath + "/" + filePathRecName,

      }).promise.then((resolve) => {
        if (resolve.statusCode !== 404 && resolve.statusCode === 200) {
          this.setState({ modalVisible: true, loading:false})
        }
      })
        .catch((error) => {
          this.setState({loading:false})
          this.showAlert("Error in downloading file", "Please retry");
        });
    }
  };

  /* istanbul ignore next */
  downloadVideoCv = async () => {
    this.setState({loading:true})
    const candidateId = this.props?.route?.params?.candidateId;
    const authToken = await getStorageData("authToken");
    this.getCandidateVideoCvApiCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint: `joblistings/${this.props?.route?.params?.jobId}/candidate_cv?candidate_id=${candidateId}`,
      token: authToken
    });
  }

  /* istanbul ignore next */
  getVideoCvSuccessCallBack = (responseJson: any) => {
    console.log(responseJson, "getVideoCvSuccessCallBack??>>>")
    const url = responseJson?.data?.attributes?.video_cv?.url
    console.log(url, "urlurlurlurl")
    this.checkPermission(url, this.state.videoName)
  }
  /* istanbul ignore next */
  getVideoCvFailure = async (error) => {
    Alert.alert("somethink went wrong in getVideoCvFailure", error)
  }

  /* istanbul ignore next */
  VideoCvNaming = async () => {
    const candidateId = this.props?.route?.params?.candidateId;
    const authinticateToken = await getStorageData("authToken");
    this.VideoCvNamingApiCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint: `joblistings/${this.props?.route?.params?.jobId}/download_video_cv?candidate_id=${candidateId}`,
      token: authinticateToken
    });
  }

  /* istanbul ignore next */
  VideoCvNamingSuccessCallBack = (responseJson: any) => {
    if (!responseJson?.error) {
      const videoName = responseJson?.filename ?? ""
      this.setState({ videoName: videoName })
    }
    else {
    }
  }

  downloadFileRecError = (response: any) => {
  }

  getSTCWCertificate = async () => {
    const candidateId = this.props?.route?.params?.candidateId;
    const jobId = this.props?.route?.params?.jobId;
    const authToken = await getStorageData("authToken");
        this.getCandidateSTCWCertificateApiCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint:`certifications?joblisting_id=${jobId}&candidate_id=${candidateId}&type=stcw`,
      token: authToken
    });
  }

  getTrainingCertificate = async () => {
    const candidateId = this.props?.route?.params?.candidateId;
    const jobId = this.props?.route?.params?.jobId;
    const authToken = await getStorageData("authToken");
    this.getCandidateTrainingCertificateApiCallId = await this.apiRequestMessage({
      contentType: "application/json",
      method: "GET",
      endpoint:`certifications?joblisting_id=${jobId}&candidate_id=${candidateId}&type=training_and_certifications`,
      token: authToken
    });
  }
 
  trainingCertificateSuccessCallBack = (responseJson: TrainingCertificateType) => {
       if(responseJson.error !== 'No certificate found.'){
         this.setState({ trainingCertificate: [responseJson] })
       }
  }

  STCWCertificateSuccessCallBack = (responseJson: STCWType) => {
      if(responseJson.error !== 'No certificate found.'){
        this.setState({ STCWCertificates: [responseJson] })
      } 
  }

  downloadTrainingCertificate = (url: string, fileName: string) => {
    this.setState({
      loading:true
    })
    this.checkPermission(url, fileName);
  }

  downloadSTCWCertificate = (url: string, fileName: string) => {
    this.setState({
      loading:true
    })
    this.checkPermission(url, fileName);
  }
  
  // Customizable Area End
}