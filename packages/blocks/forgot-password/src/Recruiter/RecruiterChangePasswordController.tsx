import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { Alert } from 'react-native';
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
    currentPassword: any;
    newPassword: any;
    confirmNewPassword: any;
    modalVisible: boolean;
    currentPassRec_Error: string;
    newPasswordRec_Error: string;
    confirmPasswordRec_Error: string;

    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class RecruiterChangePasswordController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallId: any;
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
            currentPassword: '',
            newPassword: '',
            confirmNewPassword: '',
            modalVisible: false,
            currentPassRec_Error: '',
            newPasswordRec_Error: "",
            confirmPasswordRec_Error: "",
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        // Customizable Area End
    }
    async componentDidUpdate() {
        // Customizable Area Start
        this.timeOutFunction1()
        // Customizable Area End
    }
    timeOutNavigationFunction = async () => {
        this.setState({ modalVisible: false })
        this.props.navigation.goBack()

    }

    timeOutFunction1 = async () => {
        if (this.state.modalVisible) {
            setTimeout(() => { this.timeOutNavigationFunction() }, 3000)
        }
    }

    //============================== All API Recieve Function ==============================
    apiCallRecChangePass = async (data: any) => {
        const { method, endPointRecChangePass, bodyRecChangePass } = data;
        /* istanbul ignore next */
        {
            const token = await StorageProvider.get("authToken");
            const header = {
                "Content-Type": "multipart/form-data",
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
                endPointRecChangePass
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                method
            );
            bodyRecChangePass &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    bodyRecChangePass
                );
            runEngine.sendMessage(requestMessage.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            const responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (responseJson) {
                if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
                    if (responseJson.data) {
                        this.ChangePasswordSuccesscallBack(responseJson);
                    } else if (responseJson.errors) {
                        Alert.alert("Error", responseJson.errors);
                    }
                }
            }
        }
        // Customizable Area End
    }


    // ========================== Get Acess Token API ===============================
    /* istanbul ignore next */
    channgePasswordApi = async () => {
        const { currentPassword, newPassword, confirmNewPassword } = this.state

        let isValidRec = true;

        if (!currentPassword) {
            this.setState({ currentPassRec_Error: 'Please enter the current password' });
            isValidRec = false;
        }
        if (!newPassword ) {
            this.setState({ newPasswordRec_Error: 'Please enter a new password' });
            isValidRec = false;
        } 
        if (!confirmNewPassword ) {
            this.setState({ confirmPasswordRec_Error: 'Please enter a Conform password' });
            isValidRec = false;
        }
        else if (currentPassword === newPassword) {
            Alert.alert ("Current and New password not be same")
            isValidRec = false;
        }else if (newPassword.length < 8) {
            this.setState({ newPasswordRec_Error: 'Password must be at least 8 characters long' });
            isValidRec = false;
        } else if (!/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) || !/\d/.test(newPassword) || !/[!@#$%]/.test(newPassword)) {
            this.setState({ newPasswordRec_Error: 'Your password must be at least eight characters, and should include a combination of numbers, uppercase, lowercase, and special characters(!@#$%).' });
            isValidRec = false;
        }
        if (newPassword !== confirmNewPassword) {
            this.setState({ confirmPasswordRec_Error: 'Passwords do not match' });
            isValidRec = false;
        }

        if(isValidRec) {
            let tokenauthh = await StorageProvider.get("authToken");
            let formdata = new FormData();
            formdata.append("new_password", this.state.newPassword);
            formdata.append("current_password", this.state.currentPassword);
            formdata.append("new_password_confirmation", this.state.confirmNewPassword);

            this.apiGetAccessUpdateCallId = await this.apiCallRecChangePass({
                method: 'PUT',
                endPointRecChangePass: `change_password?token=${tokenauthh}`,
                bodyRecChangePass: formdata
            });
            this.setState({ currentPassRec_Error: "", newPasswordRec_Error: "", confirmPasswordRec_Error: "" })
        }
    }

    ChangePasswordSuccesscallBack = async (responce: any) => {
        console.log(responce, "ChangePasswordSuccesscallBack??")
        this.setState({ modalVisible: true })
    }
    // Customizable Area Start
    // Customizable Area End
}