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
import * as IMG_CONST from "./assets";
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
    VerticalDataArray: any;
    search: string;
    horizontalFilters: Array<any>;
    filterData: any;
    modalVisible: boolean;
    sortBy: number;
    fieldType: any;
    Duration: any;
    rangeLow: any;
    rangeHigh: any;
    buttonSelected: boolean;
    filters: any;
    selectedItem: any;
    isFetching: boolean;
    pageIndex: number,
    canLoadMore: boolean,
    isLoadMore: boolean
    // Customizable Area End
}

interface SS {
    id: any;
    // Customizable Area Start
    // Customizable Area End
}

export default class SearchScreenController extends BlockComponent<
    Props,
    S,
    SS
> {
    // Customizable Area Start
    apiGetAccessUpdateCallId: any;
    apiGetFilterCallId: any;
    applyFilterApiCallId: any;
    apiGetMorePageCallId: any;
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
            VerticalDataArray: '',
            search: '',
            isFetching: false,
            horizontalFilters: [
                {
                    id: 1,
                    imaged: IMG_CONST.filterImage,
                },
                {
                    id: 2,
                    title: 'Additional Master',
                    selected: false,
                },
                {
                    id: 3,
                    title: 'Bulk Carrier',
                    selected: false,
                },
                {
                    id: 4,
                    title: '45k-50k',
                    selected: false,
                },
                {
                    id: 5,
                    title: 'Contractual',
                    selected: false,
                }
            ],
            filterData: "",
            modalVisible: false,
            sortBy: 0,
            fieldType: [
                {
                    id: 1,
                    name: "Designer"
                },
                {
                    id: 2,
                    name: 'Engineer',
                },
                {
                    id: 3,
                    name: 'Mechanics',
                },
                {
                    id: 4,
                    name: 'Handler',
                },
                {
                    id: 5,
                    name: 'Caption',
                },
                {
                    id: 6,
                    name: "software"
                }
            ],
            rangeLow: "",
            rangeHigh: "",
            buttonSelected: false,
            filters: {
                openPositions: {
                    type: 'Open Positions',
                    filters: [
                        { key: 1, name: 'Able Bodied Seaman' },
                        { key: 2, name: 'Additional 3rd Officer' },
                        { key: 3, name: 'Additional Master' },
                        { key: 4, name: 'Additional Second Engineer' },
                        { key: 5, name: 'Anchor Handler' },
                        { key: 6, name: 'Bosun' },
                        { key: 7, name: 'Chief Cook' },
                        { key: 8, name: 'Chief Engineer' },
                        { key: 9, name: 'Chief Officer' },
                        { key: 10, name: 'Crew' },
                        { key: 11, name: 'Crew Officer' },
                        { key: 12, name: 'Deck Cadet' },
                        { key: 13, name: 'Deck Fitter' },
                        { key: 14, name: 'Accounts Executive' },
                        { key: 15, name: 'Accounts Manager' },
                        { key: 16, name: 'Accounts Officer' },
                        { key: 17, name: 'Accounts Payable Executive' },
                        { key: 18, name: 'Accounts Receivable Executive' },
                        { key: 19, name: 'Ashore Company Security Officer' },
                        { key: 20, name: 'Commercial Director' },
                        { key: 21, name: 'Commercial Manager' },
                        { key: 22, name: 'Company Information Security Officer' },
                        { key: 23, name: 'Compliance Manager' },
                        { key: 24, name: 'Crewing Director' },
                        { key: 25, name: 'Crewing Executive' },
                        { key: 26, name: 'Crewing Manager' },
                        { key: 27, name: 'Designated Person' },
                        { key: 28, name: 'Documentation Executive' },
                        { key: 29, name: 'Environment Manager' },
                        { key: 30, name: 'Environmental Superintendent' },
                        { key: 31, name: 'Finance Director' },
                        { key: 32, name: 'Finance Manager' },
                        { key: 33, name: 'Fleet Manager' },
                        { key: 34, name: 'Fleet Personnel Manager' },
                        { key: 35, name: 'Fleet Personnel Officer' },
                        { key: 36, name: 'HR Executive' },
                        { key: 37, name: 'HR Manager' },
                        { key: 38, name: 'HR Officer' },
                        { key: 39, name: 'Invoices Manager' },
                        { key: 40, name: 'ISO Certification Manager' },
                        { key: 41, name: 'IT Manager' },
                        { key: 42, name: 'IT Officer' },
                        { key: 43, name: 'Managing Director' },
                        { key: 44, name: 'Marine Director' },
                        { key: 45, name: 'Marine Executive' },
                        { key: 46, name: 'Marine Manager' },
                        { key: 47, name: 'Marine Superintendent' },
                        { key: 48, name: 'MLC Officer' },
                        { key: 49, name: 'Office Assistant' },
                        { key: 50, name: 'Office Manager' },
                        { key: 51, name: 'Payroll Manager' },
                        { key: 52, name: 'Personnel Manager' },
                        { key: 53, name: 'Planned Maintenance Manager' },
                        { key: 54, name: 'Planned Maintenance Officer' },
                        { key: 55, name: 'Purchase Executive' },
                        { key: 56, name: 'Purchase Manager' },
                        { key: 57, name: 'QHSE Executive' },
                        { key: 58, name: 'QHSE Manager' },
                        { key: 59, name: 'Receptionist' },
                        { key: 60, name: 'Technical Director' },
                        { key: 61, name: 'Technical Executive' },
                        { key: 62, name: 'Technical Manager' },
                        { key: 63, name: 'Technical Superintendent' },
                        { key: 64, name: 'Training Director' },
                        { key: 65, name: 'Training Executive' },
                        { key: 66, name: 'Training Manager' },
                        { key: 67, name: 'Training Superintendent' },
                        { key: 68, name: 'Vessel Accountant' },
                        { key: 69, name: 'Vessel Accounts Manager' },
                        { key: 70, name: 'Vessel Manager' },
                        { key: 71, name: 'Vessel Operator' },
                        { key: 72, name: 'Voyage Analyst' },
                        { key: 73, name: 'Voyage Manager' },
                    ],
                    selectedFilter: "",
                },
                shipType: {
                    type: 'Ship Type',
                    filters: [
                        { key: 101, name: 'ASPHALT / BITUMEN Tanker' },
                        { key: 102, name: 'Bulk Carrier' },
                        { key: 103, name: 'Chemical Tanker' },
                        { key: 104, name: 'Container' },
                        { key: 105, name: 'GEN Cargo / Multi-Purpose Vessel' },
                        { key: 106, name: 'LNG Carrier' },
                        { key: 107, name: 'LPG Carrier' },
                        { key: 108, name: 'Offshore Vessel' },
                        { key: 109, name: 'Oil / Chemical Tanker' },
                        { key: 110, name: 'Oil Tanker - Barge' },
                        { key: 111, name: 'Oil Tanker' },
                        { key: 112, name: 'Other' },
                        { key: 113, name: 'Supply Vessel / Tug Boat / AHTS' },
                    ],
                    selectedFilter: "",
                },
                salaryRange: {
                    filters: { minSalary: 0, maxSalary: 10000 },
                    selectedFilter: { minSalary: 0, maxSalary: 10000 },
                },
                positionLevel: {
                    type: 'Position',
                    filters: [
                        { key: 201, name: 'Contractual' },
                        { key: 202, name: 'Temporary' },
                        { key: 203, name: 'Permanent' },
                    ],
                    selectedFilter: "",
                },
            },
            selectedItem: "",
            pageIndex: 1,
            canLoadMore: true,
            isLoadMore: false
            // Customizable Area End
        };
        runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);

        // Customizable Area Start
        // Customizable Area End
    }

    async componentDidMount() {
        // Customizable Area Start
        this.jobListingData()
        // Customizable Area End
    }

    searchFilterFunction = (text) => {
        /* istanbul ignore next */
        this.setState({ search: text })
        console.log(text, "searchData")
        this.jobListingData()
    };

    //============================== All API Recieve Function ==============================
     /* istanbul ignore next */
    apiCall = async (data: any) => {
        const { contentType, method, endPoint, body } = data;
        /* istanbul ignore next */
        {
            const token = await StorageProvider.get("authToken");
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
            body &&
                requestMessage.addData(
                    getName(MessageEnum.RestAPIRequestBodyMessage),
                    JSON.stringify(body)
                    // body
                );
            runEngine.sendMessage(requestMessage?.id, requestMessage);
            return requestMessage.messageId;
        }
    };

    //============================== API Call Function ==============================
 /* istanbul ignore next */
    async receive(from, message) {
        // Customizable Area Start
        /* istanbul ignore next */
        if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
            const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
            let responseJson = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

            switch (apiRequestCallId) {
                case this.apiGetAccessUpdateCallId:
                    this.handleGetAccess(responseJson)
                    break;
                case this.apiGetFilterCallId:
                    this.handleGetFilter(responseJson)
                    break;
                case this.applyFilterApiCallId:
                    this.applyFilterResponse(responseJson)
                    break;
                case this.apiGetMorePageCallId:
                    if (!responseJson.errors) {
                        this.UpdateDataMoreSuccesscallBack(responseJson)
                    } else {
                        this.UpdateDataMoreFailcallBack(responseJson)
                    }
                    break;
                default:
                    // Handle any other cases if needed
                    break;
            }
        }
        // Customizable Area End
    }


    // ========================== Get Acess Token API ===============================
    /* istanbul ignore next */
    jobListingData = async () => {
        const token = await StorageProvider.get("authToken");
        const query = this.state.search
        this.apiGetAccessUpdateCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings?token=${token}&query=${query}&page=1&per=1000`,
        });
    }

    /* istanbul ignore next */
    checkFilterItemId = (item) => {
        if (item.id === 2) {
            return `&job_title=${item.title}`;
        }
        else if (item.id === 3) {
            return `&vessel_type=${item.title}`
        }
        if (item.id === 4) {
            return `&upper_salary_range=50000&lower_salary_range=45000}`;
        }
        if (item.id === 5) {
            return `&positions[]=${item.title}`
        }
        return "";
    }

    /* istanbul ignore next */
    jobListingFilterData = async (item) => {
        const token = await StorageProvider.get("authToken");
        let cpyFilterArr = [...this.state.horizontalFilters];
        const indexItem = cpyFilterArr.findIndex((itemFilter) => itemFilter.id === item.id)

        if (indexItem !== -1) {
            cpyFilterArr[indexItem] = { ...cpyFilterArr[indexItem], selected: !item?.selected };
            this.setState({ horizontalFilters: cpyFilterArr });
        }

        let endPointFilterJob = `filter_joblisting?token=${token}&page=1&per=1000`

        const newStr = cpyFilterArr.filter((filterItem) => filterItem.id !== 1).map((filterItem) => {
            return filterItem.selected ? this.checkFilterItemId(filterItem) : "";
        })

        for (let str of newStr) {
            endPointFilterJob = endPointFilterJob + str
        }

        console.log("endPointFilterJob", endPointFilterJob);

        this.apiGetFilterCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: endPointFilterJob,
        });
    }
/* istanbul ignore next */
    UpdateDataSuccesscallBack = async (responce: any) => {
        this.setState({ isFetching: false });
        console.log(JSON.stringify(responce), "responce0")
        const VerticalDataArray = responce.joblistings.data
        this.setState({ VerticalDataArray: VerticalDataArray })
    }
/* istanbul ignore next */
    UpdateDataFailurecallBack = async (error: any) => {
        console.log(error, "error0")
    };

    /* istanbul ignore next */
    FilterDataSuccesscallBack = async (responce: any) => {
        this.setState({ isFetching: false });
        console.log(responce, "responce1")
        const filterData = responce.joblistings.data
        this.setState({ VerticalDataArray: filterData })
    }
/* istanbul ignore next */
    FilterDataFailurecallBack = async (error: any) => {
        console.log(error, "error1")
    };

    // Customizable Area Start
    /* istanbul ignore next */
    applyFilter = async () => {

        const token = await StorageProvider.get("authToken");
        let endPointSearchUrl = `filter_joblisting?token=${token}&page=1&per=1000`

        let jobTitle = this.state.filters['openPositions'].selectedFilter.name
        if (jobTitle) endPointSearchUrl = endPointSearchUrl + `&job_title=${jobTitle}`

        let vessel_type = this.state.filters['shipType'].selectedFilter.name
        if (vessel_type) endPointSearchUrl = endPointSearchUrl + `&vessel_type=${vessel_type}`

        let positions = this.state.filters['positionLevel'].selectedFilter.name
        if (positions) endPointSearchUrl = endPointSearchUrl + `&positions[]=${positions}`

        let salaryRangeMin = this.state.filters['salaryRange'].selectedFilter.minSalary
        if (salaryRangeMin) endPointSearchUrl = endPointSearchUrl + `&lower_salary_range=${salaryRangeMin * 1000}`

        let salaryRangeMax = this.state.filters['salaryRange'].selectedFilter.maxSalary
        if (salaryRangeMax) endPointSearchUrl = endPointSearchUrl + `&upper_salary_range=${salaryRangeMax * 1000}`;

        this.applyFilterApiCallId = await this.apiCall({
            contentType: "multipart/form-data",
            method: "GET",
            endPoint: endPointSearchUrl,
        });

    }
/* istanbul ignore next */
    applyFilterSuccesscallBack = async (responce: any) => {
        this.setState({ isFetching: false });
        console.log(responce, "applyFilterSuccesscallBack")
        this.setState({ VerticalDataArray: responce.joblistings.data })
    }
/* istanbul ignore next */
    applyFilterFailurecallBack = async (error: any) => {
        console.log(error, "applyFilterFailurecallBack")

    };

    /* istanbul ignore next */
    sortJobListingData = async (sortMethod: string) => {
        const tokenSort = await StorageProvider.get("authToken");
        this.apiGetAccessUpdateCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings?token=${tokenSort}&sort_by=${sortMethod}&page=1&per=1000`,
        });
    }

    /* istanbul ignore next */
    loadMore = () => {
        if (this.state.canLoadMore) {
            this.setState((prevState) => ({
                pageIndex: prevState.pageIndex + 1,
                isLoadMore: true
            }));
            this.loadMorePageAPICall(this.state.pageIndex + 1)
        }
    };

    /* istanbul ignore next */
    loadMorePageAPICall = async (page: number) => {
        const token = await StorageProvider.get("authToken");
        const query = this.state.search
        this.apiGetMorePageCallId = await this.apiCall({
            contentType: "application/json",
            method: "GET",
            endPoint: `joblistings?token=${token}&query=${query}&page=${page}&per=1000`,
        });
    }
    /* istanbul ignore next */
    handleGetAccess = (response: any) => {
        if (response) {
            this.UpdateDataSuccesscallBack(response);
        } else {
            this.UpdateDataFailurecallBack(response);
        }
    }

    /* istanbul ignore next */
    handleGetFilter = (response: any) => {
        if (response) {
            this.FilterDataSuccesscallBack(response);
        } else {
            this.FilterDataFailurecallBack(response);
        }
    }

    /* istanbul ignore next */
    applyFilterResponse = (response: any) => {
        if (response) {
            this.applyFilterSuccesscallBack(response);
        } else {
            this.applyFilterFailurecallBack(response);
        }
    }

    /* istanbul ignore next */
    UpdateDataMoreSuccesscallBack = async (responce: any) => {
        const listMoreItem = responce.joblistings.data
        this.setState((prevState) => ({
            VerticalDataArray: [...prevState.VerticalDataArray, ...listMoreItem],
            isLoadMore: false
        }));
    }

    /* istanbul ignore next */
    UpdateDataMoreFailcallBack = async (responce: any) => {
        this.setState({ canLoadMore: false, isLoadMore: false });
        console.log("ERROR load more", responce)
    }

    // Customizable Area End
}