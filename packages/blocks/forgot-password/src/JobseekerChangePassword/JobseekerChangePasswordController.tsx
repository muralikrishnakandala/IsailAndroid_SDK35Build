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
    modalVisible: boolean;
    newPassword: any;
    confirmNewPassword: any;
    currentPassError: string;
    newPasswordError: string;
    confirmPasswordError: string;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class JobseekerChangePasswordController extends BlockComponent<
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
            modalVisible: false,
            newPassword: '',
            confirmNewPassword: '',
            currentPassError: '',
            newPasswordError: '',
            confirmPasswordError: '',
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
        this.timeOutFunctionRec()
        // Customizable Area End
    }
    timeOutNavigationFunctionRec = async () => {
        this.setState({ modalVisible: false })
        this.props.navigation.goBack()

    }

    timeOutFunctionRec = async () => {
        if (this.state.modalVisible) {
            setTimeout(() => { this.timeOutNavigationFunctionRec() }, 3000)
        }
    }

    //============================== All API Recieve Function ==============================
    apiCallJobSeeker = async (data: any) => {
        const { method, endPoint, body } = data;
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
                endPoint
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
            runEngine.sendMessage(requestMessage.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        }

        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

        if (!responseJson) {
            return;
        }

        if (apiRequestCallId === this.apiGetAccessUpdateCallId) {
            if (responseJson.data) {
                this.ChangePasswordSuccesscallBack(responseJson);
            } else if (responseJson.errors) {
                Alert.alert("Error", responseJson.errors);
            }
        }
        // Customizable Area End
    }


    // ========================== Get Acess Token API ===============================
    /* istanbul ignore next */
    channgePasswordApiJobSeeker = async () => {
        const { currentPassword, newPassword, confirmNewPassword } = this.state

        let isValid = true;

        if (!currentPassword) {
            this.setState({ currentPassError: 'Please enter the current password' });
            isValid = false;
        }
        if (!newPassword ) {
            this.setState({ newPasswordError: 'Please enter a new password' });
            isValid = false;
        } 
        if (!confirmNewPassword ) {
            this.setState({ confirmPasswordError: 'Please enter a Conform password' });
            isValid = false;
        }
        else if (currentPassword === newPassword) {
            Alert.alert ("Current and New password not be same")
            isValid = false;
        }else if (newPassword.length < 8) {
            this.setState({ newPasswordError: 'Password must be at least 8 characters long' });
            isValid = false;
        } else if (!/[A-Z]/.test(newPassword) || !/[a-z]/.test(newPassword) || !/\d/.test(newPassword) || !/[!@#$%]/.test(newPassword)) {
            this.setState({ newPasswordError: 'Your password must be at least eight characters, and should include a combination of numbers, uppercase, lowercase, and special characters(!@#$%).' });
            isValid = false;
        }
        if (newPassword !== confirmNewPassword) {
            this.setState({ confirmPasswordError: 'Passwords do not match' });
            isValid = false;
        }
        if (isValid) {
            let token = await StorageProvider.get("authToken");
            let formdata = new FormData();
            formdata.append("new_password", this.state.newPassword);
            formdata.append("current_password", this.state.currentPassword);
            formdata.append("new_password_confirmation", this.state.confirmNewPassword);

            this.apiGetAccessUpdateCallId = await this.apiCallJobSeeker({
                method: 'PUT',
                endPoint: `change_password?token=${token}`,
                body: formdata
            });
            this.setState({ currentPassError: "", newPasswordError: "", confirmPasswordError: "" })
        }
    }

    ChangePasswordSuccesscallBack = async (responce: any) => {
        console.log(responce, "ChangePasswordSuccesscallBack??")
        this.setState({ modalVisible: true })
    }
    // Customizable Area Start
    // Customizable Area End
}