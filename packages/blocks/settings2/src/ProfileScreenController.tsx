// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import {
    getStorageData,
    removeStorageData, setStorageData,
} from "../../../framework/src/Utilities";
import { Message } from "../../../framework/src/Message";
import { PermissionsAndroid, Alert, Platform, Linking } from "react-native";
import RNFS from 'react-native-fs'
import { PERMISSIONS } from 'react-native-permissions';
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
    fullNameProfile: string;
    profilePic: any;
    downloadCvName:string;
    cvloader:boolean
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}
export default class ProfileScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    getProfileScreenApiCallId: any;
    getCVUrlApiCallId: any;
    getUserCVProfileApiCallId: any;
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
            cvloader:false,
            fullNameProfile: "",
            profilePic: {},
            downloadCvName:'',
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        this.getDataProfileScreen();
        this.getUserProfileCVData();
        this._unsubscribe = this.props.navigation.addListener("focus", () => {
            this.getDataProfileScreen();
            this.getUserProfileCVData();
        });
        // Customizable Area End
    }
    // Customizable Area Start
    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiProfileRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            const responseProfileJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (apiProfileRequestCallId === this.getProfileScreenApiCallId) {
                if (responseProfileJson && !responseProfileJson.errors) {
                    this.getDataProfileSuccessCallBack(responseProfileJson);
                } else {
                    this.getDataProfileFailureCallBack(responseProfileJson);
                }
            }
            else if (apiProfileRequestCallId === this.getCVUrlApiCallId) {
                if (responseProfileJson && !responseProfileJson.error) {
                    this.getCVLinkSuccessCallBack(responseProfileJson);
                } else {
                    const alertError = responseProfileJson.error
                    Alert.alert(alertError)
                    this.setState({cvloader:false})
                }
            }
            else if (apiProfileRequestCallId === this.getUserCVProfileApiCallId) {
                this.setStorageUserProfileCV(responseProfileJson)
            }
        }
        // Customizable Area End
    }

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    apiProfileCallEdit = async (data: any) => {
        const { contentType, method, endPointProfile, bodyProfile, type, token } = data;
        let header;

        header = {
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
            endPointProfile
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        bodyProfile && type != 'formData' ?
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(bodyProfile)
            )
            : requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                bodyProfile
            );
        runEngine.sendMessage(requestMessage.id, requestMessage);
        return requestMessage.messageId;
    };

    //============================== API Call Function ==============================

    handleJobseekerLogout = () => {
        Alert.alert(
          "Logout",
          "Are you sure you want to logout?",
          [
            {
              text: "Cancel",
              style: "cancel"
            },
            {
              text: "OK",
              onPress: () => {
                this.onLogoutProfile()
              }
            }
          ],
          { cancelable: false }
        );
      };

    onLogoutProfile = async () => {
        await removeStorageData("authToken");
        await removeStorageData("userEmail")
        await removeStorageData("userType")
        await removeStorageData("isLoggedIn")
        await removeStorageData("editCV")
        await removeStorageData("selectedCity")
        await removeStorageData("jobTypeShipShore")
        this.props.navigation.replace("OnboardingScreen")
    }

    /* istanbul ignore next */
    editCV = async () => {
        await setStorageData("editCV", "true")
        this.props.navigation.navigate("SignupEditCvScreen1")
    }

    /* istanbul ignore next */
    getDataProfileScreen = async () => {
        const user_id = await getStorageData("userId");
        const authToken = await getStorageData("authToken");
        this.getProfileScreenApiCallId = await this.apiProfileCallEdit({
            contentType: "application/json",
            method: "GET",
            endPointProfile: `profile_bios/${user_id}/edit?token=${authToken}`,
            token: authToken,
        });
    }

    /* istanbul ignore next */
    getDataProfileSuccessCallBack = async (responce: any) => {
        const firstName = responce.first_name
        const lastName = responce.last_name
        const profilePic = responce.profile_pic
        this.setState({ fullNameProfile: firstName + " " + lastName, profilePic:profilePic })
    }

    /* istanbul ignore next */
    getDataProfileFailureCallBack = async (error: any) => {
        console.log(error, ">>getDataFailurecallBacks")
    }

    getCVLinkSuccessCallBack = (responseJson: any) => {
        if(responseJson.personalise_cv){
            // const CvNameSplitFullUrl = responseJson.personalise_cv
            // console.log(responseJson,"response========>")
            // const fileNamePart = responseJson.cv_url.split('/').pop();
            // console.log(fileNamePart,"fileNamePart========>")
            // this.setState({downloadCvName:fileNamePart})
    
            // const url = responseJson.cv_url
            // this.downloadPdfFileUrl(url)
            const { personalise_cv, cv_url } = responseJson;
            console.log(responseJson, "response ========>");
            const getFilenameFromUrl = (url) => {
                try {
                    const urlObj = new URL(url);
                    const filenameParam = urlObj.searchParams.get('filename') ||
                        urlObj.searchParams.get('filename*');

                    if (filenameParam) {
                        return filenameParam
                            .replace(/^["']|["']$/g, '')
                            .replace(/^UTF-8''/i, '');
                    }

                    return urlObj.pathname.split('/').pop();
                } catch (e) {
                    return cv_url.split('/').pop().split('?')[0];
                }
            };

            const fileName = getFilenameFromUrl(cv_url);
            console.log(fileName, "fileName ========>");

            this.setState({ downloadCvName: fileName });
            this.downloadPdfFileUrl(cv_url);
        }
    }
    downloadPdfFileUrl=(url:string)=>{
    url && Linking.openURL(url);
    this.setState({cvloader:false})

    }
    downloadCV = async () => {
        this.setState({cvloader:true})
        const authToken = await getStorageData("authToken");
        this.getCVUrlApiCallId = await this.apiProfileCallEdit({
            contentType: "application/json",
            method: "GET",
            endPointProfile: `download_cv`,
            token: authToken,
        });
    }
    /* istanbul ignore next */
    checkPermission = async (cvUrl: string, fileName: string) => {
        try {
            const isPermitted = await Platform.OS === 'android' ? PermissionsAndroid.check(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE
            ) : PERMISSIONS.IOS.PHOTO_LIBRARY;
            if (isPermitted) {
                this.downloadOutputFiles(cvUrl, fileName);
            } else {
                const readGranted = await Platform.OS === 'android' ? PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE):PERMISSIONS.IOS.PHOTO_LIBRARY;
                const writeGranted = await  Platform.OS === 'android' ? PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE): PERMISSIONS.IOS.PHOTO_LIBRARY;

                // Alert.alert(getPermission)
                (readGranted || writeGranted) === "granted"
                    ? this.downloadOutputFiles(cvUrl, fileName)
                    : this.showAlert("Error", "Permission denied");
            }
        } catch (error) {
            console.log("error ==>", error)
            Alert.alert("CV not Found")
        }
    };

    /* istanbul ignore next */
    downloadOutputFiles = async (cvUrl: string, fileName: string) => {
        const filePath = Platform.OS === 'android' ? RNFS.DownloadDirectoryPath : RNFS.DocumentDirectoryPath;
        let filePathName = fileName
        const fileExist = await RNFS.exists(filePath + "/" + filePathName)
        if (fileExist) {
            if (filePathName.includes(")")) {
                const newFileName = fileName.split("(")
                const numberFile = newFileName[1].split(")")
                const incrementNumber = parseInt(numberFile[0]) + 1
                filePathName = newFileName[0] + "(" + incrementNumber + ")" + numberFile[1]
            } else {
                const newFileName = fileName.split(".")
                filePathName = newFileName[0] + "(1)." + newFileName[1]
            }
            this.downloadOutputFiles(cvUrl, filePathName)
        } else {
            RNFS.downloadFile({
                fromUrl: cvUrl,
                toFile: filePath + "/" + filePathName,
            }).promise.then((resolve) => {
                if (resolve.statusCode !== 404 && resolve.statusCode === 200) {
                    this.setState({cvloader:false})
                    this.showAlert("iSail", "CV downloaded")
                } else {
                    this.setState({cvloader:false})
                    console.log("Download file from url ===> ", JSON.stringify(resolve));
                }
            })
                .catch((error) => {
                    this.setState({cvloader:false})
                    this.showAlert("Error in downloading file", "Please retry");
                });
        }
    };

    downloadFileError = (responseError: any) => {
        console.log("Error download", responseError);
    }

    getUserProfileCVData = async () => {
        const authToken = await getStorageData("authToken");
        /* istanbul ignore next */
        this.getUserCVProfileApiCallId = await this.apiProfileCallEdit({
            contentType: "application/json",
            method: "GET",
            endPointProfile: `user_cv?token=${authToken}`,
            token: authToken,
        });
    }

    setStorageUserProfileCV = async (responseJson:any)=>{
        await setStorageData("CVData", JSON.stringify(responseJson))
    }
    // Customizable Area End
}