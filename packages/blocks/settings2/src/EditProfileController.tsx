// @ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";
import { getStorageData } from "../../../framework/src/Utilities";

// Customizable Area Start
import ImagePicker from 'react-native-image-crop-picker';
import { Alert } from "react-native";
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
    authToken: string;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    linkedInUrl: string;
    profileImg: any;
    errors: any;
    validated: boolean;
    isLoading: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class EditProfileController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    updateProfileApiCallId: any;
    getProfileApiCallId: any;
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
            authToken: '',
            firstName: '',
            lastName: '',
            phone: '',
            email: '',
            linkedInUrl: '',
            profileImg: {
                type: "",
                uri: "",
                name: "",
            },
            errors: {},
            validated: false,
            isLoading: false,
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        let authToken = await getStorageData("authToken");
        this.setState({ authToken: authToken })
        this.getJobseekerDataOfProfile();
        // Customizable Area End
    }

    //============================== All API Recieve Function ==============================
    apiCall = async (data: any) => {
        const { contentType, method, endPointEdit, body, type } = data;
        let header;

        header = {
            "Content-Type": contentType,
            token: this.state.authToken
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
            endPointEdit
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        /* istanbul ignore next */
        body && type != 'formData' ?
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(body)
            )

            : requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                body
            );
        runEngine.sendMessage(requestMessage.id, requestMessage);
        return requestMessage.messageId;
    };

    //============================== API Call Function ==============================
    /*istanbul ignore next*/
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (responseJson) {
                if (apiRequestCallId === this.updateProfileApiCallId) {
                    this.handleUpdateProfileAPI(responseJson)
                }
                if (apiRequestCallId === this.getProfileApiCallId) {
                    this.getDataSuccesscallBacks(responseJson);
                }
            } else if (responseJson && responseJson.errors) {
                if (apiRequestCallId === this.updateProfileApiCallId) {
                    console.log(JSON.stringify(responseJson), "responseJson.error")
                }
            }
        }
        // Customizable Area End
    }
    // ========================== Get Acess Token API ===============================

    // Customizable Area Start
    /*istanbul ignore next*/
    handleUpdateProfileAPI = (responseJson: any) => {
        if (responseJson.data) {
            console.log(responseJson, "responseJson.data")
            Alert.alert("iSail", "Profile updated successfully",
                [
                    { text: "OK", onPress: () => this.props.navigation.goBack() }
                ])
        }else if(responseJson.error){
            this.showAlert("alert",responseJson.error)
        } else {
            if (responseJson.errors[0].account) {
                Alert.alert("iSail", responseJson.errors[0].account)
            }
        }
    }

    /*istanbul ignore next*/
    edtiProfileImage = async () => {
        ImagePicker.openPicker({
            width: 300,
            height: 400,
            cropping: true
        })?.then(image => {
            let filename = Platform.OS == "android" ? image.path.substring(image.path.lastIndexOf('/') + 1) : image.filename
            const ImageFile = {
                type: image.mime,
                uri: image.path,
                name: filename,
            }
            //@ts-ignore
            this.setState({ profileImg: ImageFile }, () => {
            })
        });
    }
    /* istanbul ignore next */
    go = () => {
        const reg = configJSON.regex;
        if (reg.test(this.state.email) === true) {
            this.setState({ validated: true });
        }
        else {
            this.setState({ validated: false });
        }
    }

    /* istanbul ignore next */
    editProfile = async () => {
        let errors = {
            fname: "",
            lname: "",
            email: "",
            phone: "",
        }
        if (!this.state.firstName) {
            errors.fname = "First Name is required.";
        }
        if (!this.state.lastName) {
            errors.lname = "Last Name is required.";
        }
        if (!this.state.email || this.go()) {
            errors.email = "Email is required.";
        }
        if (this.state.phone.length === 0) {
            errors.phone = "Phone number is required & greater than 10 characters.";
        }
        if (!this.state.profileImg) {
            Alert.alert("Please change profile picture");
        }

        let errorPresent = false;
        for (const field in errors) {
            if (errors[field as keyof typeof errors]) {
                errorPresent = true;
                break;
            }
        }

        if (errorPresent) {
            this.setState({ errors });
            return;
        } else {
            let user_id = await getStorageData("userId");
            let formData = new FormData();
            formData.append("account_data[attributes][first_name]", this.state.firstName);
            formData.append("account_data[attributes][last_name]", this.state.lastName);
            formData.append("account_data[attributes][email]", this.state.email);
            formData.append("account_data[attributes][full_phone_number]", this.state.phone);
            formData.append("data[attributes][linkedin_url]", this.state.linkedInUrl);
            this.state.profileImg.uri && formData.append("data[attributes][selfie_picture]", this.state.profileImg)

            this.updateProfileApiCallId = await this.apiCall({
                contentType: "multipart/form-data",
                method: "PATCH",
                endPointEdit: `profile_bios/${user_id}`,
                body: formData,
                token: this.state.authToken,
                type: "formData"
            });
        }
    }

    getJobseekerDataOfProfile = async () => {
        this.setState({ isLoading: true })
        let user_id = await getStorageData("userId");
        this.getProfileApiCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPointEdit: `profile_bios/${user_id}/edit`,
            token: this.state.authToken,
        });
    }
    /* istanbul ignore next */
    getDataSuccesscallBacks = async (responce: any) => {
        console.log(responce, "responseJson>>>getDataSuccesscallBacks")
        const firstName = responce.first_name
        const email = responce.email
        const phone = responce.full_phone_number
        const lastName = responce.last_name
        const linkedInUrl = responce.linkedin_url
        const profileImg = responce.profile_pic
        this.setState({ firstName: firstName, lastName: lastName, email: email, phone: phone, linkedInUrl: linkedInUrl, profileImg: profileImg, isLoading: false })
    }
    // Customizable Area End
}