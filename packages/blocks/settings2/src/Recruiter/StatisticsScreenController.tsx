// @ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import MessageEnum, {
    getName
} from "../../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

// Customizable Area Start
import { getStorageData } from "../../../../framework/src/Utilities";
// Customizable Area End
export const configJSON = require("../config");

export interface Props {
    navigation: any;
    id: string;
    // Customizable Area Start
    // Customizable Area End
}

interface S {
    // Customizable Area Start
    txtInputValue: string;
    enableField: boolean;
    isFetching: boolean;
    txtSavedValue: string;
    isEnabled: boolean;
    clickedGraphPoints: {
        value: number;
    }[];
    viewedGraphPoints: {
        value: number;
    }[];
    totalClickedInYear:number;
    totalViewedInYear:number;
    arrayWithLargestCount :number
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

// Customizable Area Start
// Customizable Area End
export default class StatisticsScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    getStatisticsApiCallId:any
    // Customizable Area End

    constructor(props: Props) {
        super(props);


        this.state = {
            // Customizable Area Start
            isFetching: false,
            clickedGraphPoints: null,
            viewedGraphPoints: null,
            totalClickedInYear:0,
            totalViewedInYear:0,
            arrayWithLargestCount :0,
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

    //============================== API Call Function ==============================
    async componentDidMount() {
        // Customizable Area Start
        this.getStatisticsData()
        // Customizable Area End
    }
    // Customizable Area Start

    async receive(from: string, message: Message) {
        // Customizable Area Start
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(
                getName(MessageEnum.RestAPIResponceDataMessage)
            );
            let responseJson = message.getData(
                getName(MessageEnum.RestAPIResponceSuccessMessage)
            );

            if (responseJson && !responseJson.errors) {      
                if (apiRequestCallId ===  this.getStatisticsApiCallId) { 
                    this.getStatisticsSuccessCallBack(responseJson)
                }
            } else if (responseJson && responseJson.errors) {
                if (apiRequestCallId === this.getStatisticsApiCallId) {
                    this.getStatisticsFailCallBack(responseJson);
                }
            }
        }

        // Customizable Area End
    }

    // Customizable Area Start
    getStatisticsApiCall = async (data: any) => {
        const { contentType, method, endPoint, body } = data;

        const header = {
            "Content-Type": contentType,
        };

        const getStatisticsRequestMessage = new Message(
            getName(MessageEnum.RestAPIRequestMessage)
        );
        getStatisticsRequestMessage.addData(
            getName(MessageEnum.RestAPIRequestHeaderMessage),
            JSON.stringify(header)
        );
        getStatisticsRequestMessage.addData(
            getName(MessageEnum.RestAPIResponceEndPointMessage),
            endPoint
        );
        getStatisticsRequestMessage.addData(
            getName(MessageEnum.RestAPIRequestMethodMessage),
            method
        );
        body &&
            getStatisticsRequestMessage.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(body)
            );
        runEngine.sendMessage(getStatisticsRequestMessage.id, getStatisticsRequestMessage);
        return getStatisticsRequestMessage.messageId;
    };
      xAxisLabel= ["1","2","3","4","5","6","7","8","9","10","11","12"]  
    getStatisticsSuccessCallBack = (responseJSON: any) => {
        
        const clickedCounts = responseJSON.monthly_clicked_count;
        const viewedCounts = responseJSON.monthly_viewed_count;
        const clickedCountArray =  Object.values(clickedCounts);
        const viewedCountArray =  Object.values(viewedCounts);
        const largestClickedCount = Math.max(...clickedCountArray);
        const largestViewCount =Math.max(...viewedCountArray);

        let graphPointArray:{value: number}[]= [];
        let viewGraphPointArray:{value: number}[]= [];
        for (let i=0;i<clickedCountArray.length;i++)
            {
                graphPointArray.push({value: clickedCountArray[i]})  
                viewGraphPointArray.push({value: viewedCountArray[i]})   
            }  

        this.setState({
            clickedGraphPoints: graphPointArray,
            viewedGraphPoints: viewGraphPointArray,
            totalViewedInYear: responseJSON.total_viewed_in_this_year,
            totalClickedInYear:responseJSON.total_clicked_in_this_year,
            arrayWithLargestCount:largestViewCount> largestClickedCount?0:1,
            isFetching: false,
        })
        

    }

    getStatisticsFailCallBack = (responseJSON: any) => {
        console.log("Statistics ====> ", JSON.stringify(responseJSON))
    }

    getStatisticsData = async () => {
        const token = await getStorageData('authToken')
        this.setState({ isFetching: true });
        this.getStatisticsApiCallId = await this.getStatisticsApiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `get_viewed_and_clicked_count?token=${token}`,
        });
    }

    // Customizable Area End
}