import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
    getName,
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import StorageProvider from "../../../framework/src/StorageProvider"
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
    // Customizable Area Start
    listLocation: any[];
    selectedLocation: any;
    selectedLocationOfRec: any;
    userType: any;
    searchCity: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class LocationScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    LocationApiCallId: any;
    LocationPatchApiCallId: any;
    timeout:any;
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            selectedLocation: "",
            selectedLocationOfRec: "",
            listLocation: [],
            userType: '',
            searchCity: null,
            // Customizable Area End
        };
        // Customizable Area Start
        this.subScribedMessages = [
            // Customizable Area Start
            getName(MessageEnum.RestAPIResponceMessage),
            getName(MessageEnum.ReciveUserCredentials),
            // Customizable Area End
        ];

        this.receive = this.receive.bind(this);

        // Customizable Area Start
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        const userType = await StorageProvider.get("userType");
        console.log("userType=========>", userType)
        this.setState({ userType: userType })
        this.LocationApiCall('');
        this.loadSelectedCity();
        // Customizable Area End
    }
    // Customizable Area Start

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        }
        // Customizable Area End

        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

        if (responseJson) {
            this.handleApiSuccessCallback(apiRequestCallId, responseJson);
        } else if (responseJson && responseJson.errors) {
            this.handleApiErrorCallback(apiRequestCallId, responseJson);
        }
    }

    handleApiSuccessCallback(apiRequestCallId: string, responseJson: any) {
        // Customizable Area Start
        const callbackMap = new Map<string, (responseJson: any) => void>();
        callbackMap.set(this.LocationApiCallId, this.LocationSuccefullCallBack);
        callbackMap.set(this.LocationPatchApiCallId, this.LocationPatchSuccefullCallBack);
        callbackMap.set(this.LocationApiCallId, this.LocationSearchSuccefullCallBack);

        const callback = callbackMap.get(apiRequestCallId);
        if (callback) {
            callback(responseJson);
        }
        // Customizable Area End
    }

    handleApiErrorCallback(apiRequestCallId: string, responseJson: any) {
        // Customizable Area Start
        if (apiRequestCallId === this.LocationApiCallId) {
            this.LocationErrorCallBack(responseJson);
        }
        // Customizable Area End
    }

    makeApiCallLocation = async (data: any) => {
        const { contenttype, callMethod, LocationEndPoint, LocationBody, token } = data;
        const header = {
            "Content-Type": contenttype,
            token
        };
        const apiRequestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );
        apiRequestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );
        apiRequestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            LocationEndPoint
        );
        apiRequestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            callMethod
        );
        LocationBody &&
            apiRequestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                LocationBody
            );
        runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
        return apiRequestMessage.messageId;
    };

    LocationApiCall = async (text: string) => {
        const token = await StorageProvider.get("authToken");
        let endPointSearchUrl = `get_locations?only_city=false`
        if (text) endPointSearchUrl = `get_locations?location=${text}&only_city=false`

        this.LocationApiCallId = await this.makeApiCallLocation({
            callMethod: "GET",
            LocationEndPoint:endPointSearchUrl,
            token: token
        })
    }
    LocationSuccefullCallBack = (responseJson: any) => {
        console.log("LocationSuccefullCallBack", responseJson)
        const listLocation = responseJson?.locations
        this.setState({ listLocation: listLocation })
    }
    LocationErrorCallBack = (errors: any) => {
        console.log("LocationErrorCallBack", errors)
    }
    /* istanbul ignore next */
    LocationPatchApiCall = async (item: any) => {
        const token = await StorageProvider.get("authToken");
        if (this.state.userType === "oppurtunity") {
            this.setState({ selectedLocation: item })
        } else {
            this.setState({ selectedLocationOfRec: item })
        }
        this.LocationPatchApiCallId = await this.makeApiCallLocation({
            callMethod: "PATCH",
            LocationEndPoint: `update_location?new_location=${item}`,
            token: token
        })
        try {
            if (this.state.userType === "oppurtunity") {
                await StorageProvider.set('selectedCity', item);
            } else {
                await StorageProvider.set('selectedCityRecruiter', item);
            }
        } catch (error) {
            console.error('Error saving selected city to AsyncStorage', error);
        }
    }

    LocationPatchSuccefullCallBack = (responseJson: any) => {
        console.log("LocationPatchSuccefullCallBack", responseJson)

    }
    LocationSearchSuccefullCallBack = (responseJson: any) => {
        console.log("LocationSearchSuccefullCallBack", responseJson)
        if (responseJson?.error) {
            Alert.alert(responseJson?.error)
            return;
        }
        const listLocation = responseJson?.locations
        this.setState({ listLocation: listLocation })
    }

    loadSelectedCity = async () => {
        try {
            const storedCity = await StorageProvider.get('selectedCity');
            const storedCityOfRec = await StorageProvider.get('selectedCityRecruiter');
            if (storedCity && this.state.userType === "oppurtunity") {
                this.setState({ selectedLocation: storedCity });
            } else {
                this.setState({ selectedLocationOfRec: storedCityOfRec });
            }
        } catch (error) {
            console.log('Error loading selected city from AsyncStorage', error);
        }
    };
    searchLocation = (text: string) => {
        // console.log(text, "textttttttttt")
        // this.setState({ searchCity: text },()=>{
        //     if(this.state.searchCity.length >= 3){
        //         this.LocationApiCall(this.state.searchCity)
        //     }
        // })
    console.log(text, "textttttttttt");
    this.setState({ searchCity: text }, () => {
      if (this.state.searchCity.length >= 3) {
        clearTimeout(this.timeout);
        this.timeout = setTimeout(() => {
          this.LocationApiCall(this.state.searchCity);
        }, 500);
      }
    });
    };
    // Customizable Area End
}
