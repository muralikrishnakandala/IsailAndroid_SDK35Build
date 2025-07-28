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
    searchFeature: string;
    isFetching: boolean;
    listJob: any;
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class FeatureJobScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetListFeatureJob: any;
    _unsubscribeJobSeekerJobListing: any;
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
            searchFeature: '',
            isFetching: false,
            listJob: [],
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        this.featureJobData()
        // Customizable Area Start
        // Customizable Area End
    }

  /* istanbul ignore next */
  searchFilterFeatureJob = (text) => {
    const textDataFeature = text
    this.setState({ searchFeature: textDataFeature})
};

    //============================== All API Recieve Function ==============================
    /* istanbul ignore next */
    apiCallFeatureJob = async (data: any) => {
        const { contentTypeFeature, methodFeature, endPointFeature, bodyFeature } = data;

        {
            const headerFeature = {
                "Content-Type": contentTypeFeature,
            };
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIRequestMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestHeaderMessage),
                JSON.stringify(headerFeature)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceEndPointMessage),
                endPointFeature
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIRequestMethodMessage),
                methodFeature
            );
            bodyFeature &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(bodyFeature)
                );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================
    /* istanbul ignore next */
    async receive(from: string, message: Message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) !== message.id) {
            return;
        }
        
        const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
        const responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

        if (responseJson) {
            if (apiRequestCallId === this.apiGetListFeatureJob) {
                this.UpdateDataSuccesscallBack(responseJson);
            }
        } else if (responseJson && (responseJson.errors || responseJson.error)) {
            if (apiRequestCallId === this.apiGetListFeatureJob) {
                this.UpdateDataFailurecallBack(responseJson);
            }
        }
        // Customizable Area End
    }

    // ========================== Get Acess Token API ===============================

    /* istanbul ignore next */
    featureJobData = async () => {
        this.setState({ isFetching: true });
        const token = await StorageProvider.get("authToken");
        this.apiGetListFeatureJob = await this.apiCallFeatureJob({
            contentTypeFeature: "application/json",
            methodFeature: "GET",
            endPointFeature: `advertisements?token=${token}`,
        });
    }

    /* istanbul ignore next */
    UpdateDataSuccesscallBack = async (responce: any) => {
        this.setState({ isFetching: false });
        const joblistings = responce.data;
        this.setState({ listJob: joblistings })
    }

    UpdateDataFailurecallBack = async (errorRecent: any) => {
        this.setState({ isFetching: false })
    };
    // Customizable Area Start
    // Customizable Area End
}