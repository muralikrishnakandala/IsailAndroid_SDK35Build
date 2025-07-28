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
import { pick, types} from '@react-native-documents/picker';
import { Alert } from "react-native";
import ImagePicker from 'react-native-image-crop-picker';
import RNFS from 'react-native-fs';

interface UploadFileType{
    name?: string;
    uri?: string;
    type?: string;
    url?: string;
};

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
    fullName: string;
    phone: any;
    email: string;
    cvCertificates: any,
    propsDetailId: string;
    videoApplyFile: any,
    videoApplyName: string;
    isLoading: any;
    uploadedSTCWCertificates: Array<UploadFileType>;
    uploadedTrainingCertificates: Array<UploadFileType>;
    STCWCertificates:boolean;
    trainingCertificates:boolean;
    videoCvfile:boolean;
    ResumeMain:boolean;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class JobApplyController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallId: any;
    submitAppliedJobCallId: any;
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
            fullName: '',
            phone: '',
            email: '',
            cvCertificates: [],
            propsDetailId: '',
            videoApplyFile: [],
            videoApplyName: "",
            isLoading: false,
            uploadedSTCWCertificates:[],
            uploadedTrainingCertificates:[],
            STCWCertificates:false,
            trainingCertificates:false,
            videoCvfile:false,
            ResumeMain:false,
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }
    /* istanbul ignore next */
    async componentDidMount() {
        // Customizable Area Start
        // console.log(this.props,"ApplyJobProps")
        let propsDetailId = this.props?.route?.params?.propsDetailId
        this.setState({ propsDetailId: propsDetailId })
        this.applyJobData(propsDetailId)
        // Customizable Area End
    }

    uploadCVCert = async () => {
        /* istanbul ignore next */
        try {
              const pickerResult = await pick({
                type: [types.pdf],
                presentationStyle: 'fullScreen',
                copyTo: 'cachesDirectory',
            })

            const cvFile = {
                type: pickerResult[0].type,
                uri: pickerResult[0].uri,
                name: pickerResult[0].name,
            }
            this.setState({
                cvCertificates: [cvFile], ResumeMain:true
            });
            console.log(pickerResult, "pickerResult")
        } catch (e) {
            console.log("error==========", e)
        }
    }
    navigationData = async (listItemId1: any) => {
        this.submitAppliedJob(listItemId1)
    }

    //============================== All API Recieve Function ==============================
    apiCallApply = async (data: any) => {
        const { contentType, method, endPoint, bodyFun, type } = data;
        const token = await StorageProvider.get("authToken");
        /* istanbul ignore next */
        {
            const header = {
                "Content-Type": contentType,
                token: token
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
            bodyFun && type !== 'formData' ?
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodyFun)
                )
                : requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    bodyFun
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
            this.handleApiResponse(message);
        }
        // Customizable Area End
    }
    /* istanbul ignore next */
    handleApiResponse(message: Message) {
        const apiRequestCallId = message.getData(
            getName(MessageEnum.RestAPIResponceDataMessage)
        );
        const responseJson = message.getData(
            getName(MessageEnum.RestAPIResponceSuccessMessage)
        );

        if (responseJson) {
            this.handleApiResponseSuccess(apiRequestCallId, responseJson);
        } else if (responseJson && responseJson.errors) {
            this.handleApiResponseFailure(apiRequestCallId, responseJson);
        }
    }
    /* istanbul ignore next */
    handleApiResponseSuccess(apiRequestCallId: any, responseJson: any) {
        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
            this.ApplyJobSuccesscallBack(responseJson);
        }
        if (apiRequestCallId === this.createContactApiCallId) {
            this.setState({ isLoading: false })
            if(responseJson?.errors && responseJson?.errors[0]){
                Alert.alert("Full phone number Invalid or Unrecognized Phone Number");
                return;
            }
            if(responseJson.error){
                this.showAlert("alert",responseJson.error)
                const message: Message = new Message(getName(MessageEnum.NavigationMessage))
                message.addData(getName(MessageEnum.NavigationTargetMessage),"SettingsScreen" );
                message.addData(getName(MessageEnum.NavigationPropsMessage), this.props)
                this.send(message);    
            }else{
            this.props.navigation.navigate("JobApplySuccess");
         }}
            }
    /* istanbul ignore next */
    handleApiResponseFailure(apiRequestCallId: any, responseJson: any) {
        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
            this.ApplyJobFailurecallBack(responseJson);
        }
        if (apiRequestCallId === this.createContactApiCallId) {
            Alert.alert("iSail", "Something went wrong");
            this.setState({ isLoading: false })
        }
    }

    // ========================== Get Acess Token API ===============================
    applyJobData = async (propsDetailId: any) => {
        /* istanbul ignore next */
        this.apiGetAccessUpdateCallId = await this.apiCallApply({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings/${propsDetailId}/job_application`
        });
    }
    /* istanbul ignore next */
    ApplyJobSuccesscallBack = async (responce: any) => {
        console.log(responce, "responceForApplyJob")
        const email = responce?.email
        const phone = responce?.phone
        const full_name = responce?.full_name
        const stcw = responce?.stcw;
        const training_and_certifications = responce?.training_and_certifications;
        this.setState({ 
            email: email, 
            phone: phone, 
            fullName: full_name,
            uploadedTrainingCertificates:training_and_certifications,
            uploadedSTCWCertificates:stcw
         })

    }

    ApplyJobFailurecallBack = async (error: any) => {
        console.log(error, "errorForApplyJob")
    };
    /* istanbul ignore next */
    submitAppliedJob = async (propsDetailId: any) => {

        if (!this.state.fullName) {
            Alert.alert("Please enter your full name.");
            return;
        }

        if (!this.state.phone) {
            Alert.alert("Please enter a valid phone number.");
            return;
        }

        const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(this.state.email)) {
            Alert.alert("Please enter a valid email.");
            return;
        }

        const token = await StorageProvider.get("authToken");

        if (this.state.cvCertificates.length === 0) {
            Alert.alert("iSail", "Please upload a CV")
            return;
        } else {
            this.setState({ isLoading: true })
            let formdata = new FormData();
            this.state.ResumeMain && this.state.cvCertificates.forEach((cvFile, index) => {
                formdata.append("data[attributes][resume]", cvFile);
            });
            formdata.append("data[attributes][full_name]", this.state.fullName);
            formdata.append("data[attributes][email]", this.state.email);
            formdata.append("data[attributes][full_phone_number]", this.state.phone);
            this.state.videoCvfile && this.state.videoApplyFile.forEach((elementOfVideoCv, index) => {
                formdata.append("data[attributes][video_cv]", elementOfVideoCv);
            });
            this.state.STCWCertificates && this.state.uploadedSTCWCertificates.forEach((stcwFile, index) => {
                formdata.append("data[attributes][stcw]", stcwFile);
            });
            this.state.trainingCertificates && this.state.uploadedTrainingCertificates.forEach((tcFile, index) => {
                formdata.append("data[attributes][training_and_certifications][]", tcFile);
            });

            this.createContactApiCallId = await this.apiCallApply({
                contentType: "multipart/form-data",
                method: "POST",
                endPoint: `joblistings/${propsDetailId}/apply_for_job`,
                bodyFun: formdata,
                token,
                type: "formData"
            });
        }
    }
    // Customizable Area Start
    /* istanbul ignore next */
    uploadVideoApply = async () => {
        try {
            const videoUpload = await ImagePicker.openPicker({
              mediaType: 'video',
              cropping: false,
            });   
            const fileSizeInBytes = await RNFS.stat(videoUpload.path).then((stats) => stats.size);
            const fileSizeInMB = fileSizeInBytes / (1024 * 1024);
        
            if (fileSizeInMB > 3) {
              alert('The selected video exceeds the maximum size limit of 3 MB.');
              return;
            }
        
            const fileApply = Platform.OS == "android" ? videoUpload.path.substring(videoUpload.path.lastIndexOf('/') + 1) : videoUpload.filename;
            const videoFileUpload = {
              type: videoUpload.mime,
              uri: videoUpload.path,
              name: fileApply,
            };
            //@ts-ignore
            this.setState({ videoApplyFile: [videoFileUpload], videoApplyName: fileApply, videoCvfile: true });
          } catch (error) {
          }
    }

    selectVideoUploadFailure = (res: any) => {
        console.log("ERROR selec video upload", res)
    }

    uploadSTCW = async () => {
        try {
            const pickerResult = await pick({
                type:[types.pdf],
                presentationStyle: 'fullScreen',
                copyTo: 'cachesDirectory',
            })

            const stcwFile : UploadFileType = {
                type: pickerResult[0].type,
                uri: pickerResult[0].uri,
                name: pickerResult[0].name,
            }

            this.setState({
            uploadedSTCWCertificates: [stcwFile],
            STCWCertificates:true
            });
        } catch (e) {
        }
    }
    /* istanbul ignore next */
    uploadTrainingCertificates = async () => {
        try {
            const pickerResult = await pick({
                type: [types.pdf],
                presentationStyle: 'fullScreen',
                copyTo: 'cachesDirectory',
            });
    
            if (!pickerResult) {
                return;
            }
    
            const newCertificate = {
                type: pickerResult[0].type,
                uri: pickerResult[0].uri,
                name: pickerResult[0].name,
            };
    
            this.setState(prevState => ({
                uploadedTrainingCertificates: Array.isArray(prevState.uploadedTrainingCertificates) 
                    ? prevState.uploadedTrainingCertificates.concat(newCertificate) 
                    : [newCertificate],
                trainingCertificates: true,
            }));
        } catch (e) {
            console.error('Error uploading certificates:', e);
        }
    };

    deleteUploadedSTCWCertificate = () =>{
        this.setState({
            uploadedSTCWCertificates: [],
            STCWCertificates: false
        });
    };
    /* istanbul ignore next */
    deleteUploadedTrainingCertificate = (index) => {
        this.setState(prevState => ({
            uploadedTrainingCertificates: prevState.uploadedTrainingCertificates.filter((_, i) => i !== index),
            trainingCertificates: prevState.uploadedTrainingCertificates.length - 1 > 0, 
        }));
    }

    deleteUploadedvideoApply = () => {
        this.setState({
            videoApplyFile: [],
            videoCvfile: false
        });
    };

    deleteUploadedResume = () => {
        this.setState({
            cvCertificates: [],
            ResumeMain: false
        });
    };

    // Customizable Area End
}