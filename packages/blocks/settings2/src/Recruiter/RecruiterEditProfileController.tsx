//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start
import ImagePicker from 'react-native-image-crop-picker';
import { Alert, Platform } from "react-native";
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
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    profileImage: any;
    errors: any;
    authToken: string;
    validated: boolean;
    isLoading: any;
    isLoadingText: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class RecruiterEditProfileController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    getProfileApiCallId: any;
    editProfileApiCallId: any;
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
            firstName: '',
            lastName: '',
            phone: '',
            email: '',
            profileImage: {
                type: "",
                uri: null,
                name: "",
            },
            errors: {},
            authToken: "",
            validated: false,
            isLoading: false,
            isLoadingText: false,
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
        this.getDataOfProfile();

        // Customizable Area End
    }

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    apiCallEdit = async (data: any) => {
        const { contentType, method, endPointeditProfile, bodyEdit, type, token } = data;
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
            endPointeditProfile
        );
        requestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        bodyEdit && type != 'formData' ?
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(bodyEdit)
            )

            : requestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                bodyEdit
            );
        runEngine.sendMessage(requestMessage.id, requestMessage);
        return requestMessage.messageId;
    };

    //============================== API Call Function ==============================
    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            this.setState({ isLoading: false, isLoadingText: false });
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (apiRequestCallId === this.getProfileApiCallId) {
                if (responseJson) {
                    this.getDataSuccesscallBacks(responseJson);
                } else {
                    this.getDataFailurecallBacks(responseJson);
                }
            }
            else if (apiRequestCallId === this.editProfileApiCallId) {
                if (responseJson.data) {
                    this.setState({ isLoadingText: false })
                    console.log("Profile updated successfully", JSON.stringify(responseJson))
                    Alert.alert(
                        'iSail',
                        'Profile updated successfully',
                        [
                            { text: 'OK', onPress: () => this.props.navigation.goBack() },
                        ]
                    )
                } else if (responseJson.error) {
                    this.showAlert("alert", responseJson.error)
                } else {
                    this.setState({ isLoadingText: false })
                    Alert.alert("iSail", responseJson.errors[0].account);
                }
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================

    // Customizable Area Start
    /* istanbul ignore next */
    updateProfileImage = async () => {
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
                url: image.path
            }
            //@ts-ignore
            this.setState({ profileImage: ImageFile }, () => {
            })
        });
    }

    go = () => {
        const reg = configJSON.regex
        if (reg.test(this.state.email) === true) {
            this.setState({ validated: true });
        }
        else {
            this.setState({ validated: false });
            Alert.alert("Email is Invalid");
        }
    }
    /* istanbul ignore next */
    updateProfile = async () => {

        let errors = {
            firstname: "",
            lastname: "",
            emailid: "",
            phoneError: "",
        }
        if (!this.state.firstName) {
            errors.firstname = "First Name is required.";
        }
        if (!this.state.lastName) {
            errors.lastname = "Last Name is required.";
        }
        if (!this.state.email || this.go()) {
            errors.emailid = "Email is required.";
        }
        if (this.state.phone.length === 0) {
            errors.phoneError = "Phone number is required & greater than 10 characters.";
        }
        else if (this.state.profileImage.uri !== null) {
            if (!this.state.profileImage) {
                Alert.alert("Please change profile picture");
            }
        }

        let errorInputPresent = false;
        for (const field in errors) {
            if (errors[field as keyof typeof errors]) {
                errorInputPresent = true;
                break;
            }
        }

        this.handleCheckError(errors, errorInputPresent);
    }

    getDataOfProfile = async () => {
        this.setState({ isLoading: true })
        let user_id = await getStorageData("userId");
        this.getProfileApiCallId = await this.apiCallEdit({
            contentType: "application/json",
            method: "GET",
            endPointeditProfile: `profile_bios/${user_id}/edit`,
            token: this.state.authToken,
        });
    }
    getDataSuccesscallBacks = async (responce: any) => {
        console.log(responce, ">>>getDataSuccesscallBacks")
        const firstName = responce.first_name
        const lastName = responce.last_name
        const email = responce.email
        const phone = responce.full_phone_number
        const profileImage = responce.profile_pic
        this.setState({ firstName: firstName, lastName: lastName, email: email, phone: phone, profileImage: {url: profileImage}, isLoading: false })

    }
    getDataFailurecallBacks = async (error: any) => {
        console.log(error, ">>getDataFailurecallBacks")

    }

    /* istanbul ignore next */
    handleCheckError = async (errors: any, errorInputPresent: any) => {
        if (errorInputPresent) {
            this.setState({ errors });
        } else {
            this.setState({ isLoadingText: true })
            let user_id = await getStorageData("userId");
            let formDataEditProfile = new FormData();
            formDataEditProfile.append("account_data[attributes][first_name]", this.state.firstName);
            formDataEditProfile.append("account_data[attributes][last_name]", this.state.lastName);
            formDataEditProfile.append("account_data[attributes][email]", this.state.email);
            formDataEditProfile.append("account_data[attributes][full_phone_number]", this.state.phone);
            formDataEditProfile.append("data[attributes][linkedin_url]", "");
            this.state.profileImage.uri && formDataEditProfile.append("data[attributes][selfie_picture]", this.state.profileImage)
            this.editProfileApiCallId = await this.apiCallEdit({
                contentType: "multipart/form-data",
                method: "PATCH",
                endPointeditProfile: `profile_bios/${user_id}`,
                bodyEdit: formDataEditProfile,
                token: this.state.authToken,
                type: "formData"
            });
        }
    }
    // Customizable Area End
}