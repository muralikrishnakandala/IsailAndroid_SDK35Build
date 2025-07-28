
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";


// Customizable Area Start
import {
    removeStorageData, getStorageData
} from "../../../../framework/src/Utilities";
import { Alert } from 'react-native';

// Customizable Area End


// Customizable Area Start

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
    subscriptions: any;
    first_Name: string;
    last_Name: string;
    profilePicRec: any;
    isLoading: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start

    // Customizable Area End
}
export default class RecruiterProfileScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiProfileNameCallId: any;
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
            subscriptions: {},
            first_Name: '',
            last_Name: "",
            profilePicRec: {},
            isLoading: false,
            // Customizable Area End
        };

        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    // Customizable Area Start

    handleRecruiterLogout = () => {
        /* istanbul ignore next */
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
                this.onLogoutRecruiterProfile()
              }
            }
          ],
          { cancelable: false }
        );
      };

    onLogoutRecruiterProfile = async () => {
        await removeStorageData("authToken");
        await removeStorageData("userEmail")
        await removeStorageData("userType")
        await removeStorageData("isLoggedIn")
        await removeStorageData("selectedCityRecruiter")
        await removeStorageData("selectedFrequencyName")
        await removeStorageData("jobTypeShipShore")
        this.props.navigation.replace("OnboardingScreen")
    }

    async componentDidMount() {
        // Customizable Area Start
        this._unsubscribe = this.props.navigation.addListener("focus", () => {
            this.getFullNameOfProfile();
        });
        // Customizable Area End
    }
    //============================== All API Recieve Function ==============================
    apiCallapiProfileName = async (data: any) => {
        const { contentType, methodProfileName, endPointProfileName, bodyProfileName, token } = data;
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
                endPointProfileName
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                methodProfileName
            );
            bodyProfileName &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodyProfileName)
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
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );

            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );
            if (responseJson) {

                if (apiRequestCallId === this.apiProfileNameCallId) {
                    this.getFullNameOfProfileSuccesscallBacks(responseJson);
                }
            } else if (responseJson && responseJson.errors) {
                if (apiRequestCallId === this.apiProfileNameCallId) {
                    this.getFullNameOfProfileFailurecallBacks(responseJson);
                }
            }
        }
        // Customizable Area End
    }

    getFullNameOfProfile = async () => {
        this.setState({ isLoading: true })
        let user_id = await getStorageData("userId");
        let authToken = await getStorageData("authToken");
        this.apiProfileNameCallId = await this.apiCallapiProfileName({
            contentType: "application/json",
            methodProfileName: "GET",
            endPointProfileName: `profile_bios/${user_id}/edit`,
            token: authToken,
        });
    }
    getFullNameOfProfileSuccesscallBacks = async (responce: any) => {
        console.log("getFullNameOfProfileSucc.", responce)
        const first_Name = responce.first_name
        const last_Name = responce.last_name
        const profilePicRec = responce.profile_pic
        this.setState({ first_Name: first_Name, last_Name: last_Name, profilePicRec: {url:profilePicRec}, isLoading: false })
    }
    getFullNameOfProfileFailurecallBacks = async (error: any) => {
        console.log("getFullNameOfProfileFailed")
    }
    // Customizable Area End
}