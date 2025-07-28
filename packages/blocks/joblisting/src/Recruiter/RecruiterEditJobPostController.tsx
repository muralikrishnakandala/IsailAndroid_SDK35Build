//@ts-nocheck
import React from 'react'
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { Alert } from "react-native";
import Cheerio from 'react-native-cheerio';
import ImagePicker from 'react-native-image-crop-picker';
export interface IjobType {
  id: string;
  label: string;
  value: string
}
// Customizable Area End

export const configJSON = require("../config");

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  jobsEditIconsFile: any;
  jobsEditIconsimage: any;
  openPosition: string;
  typeOfShip: string;
  location: string;
  jobDesc: string;
  jobRequeremets: string;
  startDate: string;
  salary: string;
  jobDuretion: string;
  jtypecontract: boolean;
  jtypefullTime: boolean;
  jtypepartTime: boolean;
  jtypeonDemond: boolean;
  enableCatEdit: boolean;
  jobType: string;
  jobCategories: Array;
  jobCategory: string;
  categoryTitle: string;
  jobCategoryId: any;
  postId: any;
  pickDate: boolean,
  modalVisible: boolean,
  currencies: Array;
  currency: string;
  shipTypeEditList: any[],
  openPositionEditList: any[],
  jobTypeArray: Array<IjobType>;
  category_ids: string;
  shipTypeOtherEdit: string;
  openPosOtherEdit: string;
  isEditorReady:boolean
  openTypePosition:string
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class RecruiterEditJobPostController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  getCategoriesApiCallId: any;
  getCategoryApiCallId: any;
  getSubCategoriesApiCallId: any;
  updateJobApiCallId: any;
  _editorNew1: any;
  _editorNew: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this._editorNew1 = React.createRef();
    this._editorNew = React.createRef();

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      jobsEditIconsFile: '',
      jobsEditIconsimage: {
        type: "",
        uri: "",
        name: "",
      },
      timeout: 3000,
      openPosition: "",
      typeOfShip: "",
      location: "",
      jobDesc: "",
      jobRequeremets: "",
      startDate: "",
      salary: "",
      jobDuretion: "",
      jtypecontract: false,
      jtypefullTime: false,
      jtypepartTime: false,
      jtypeonDemond: false,
      jobType: "",
      enableCatEdit: false,
      jobCategories: [],
      jobCategory: "",
      categoryTitle: "",
      jobCategoryId: null,
      postId: "",
      pickDate: false,
      modalVisible: false,
      category_ids: "",
      jobTypeArray: [
        {
          id: '1',
          label: 'Contractual',
          value: 'Contractual'
        },
        {
          id: '2',
          label: 'Temporary',
          value: 'Temporary'
        },
        {
          id: '3',
          label: 'Permanent',
          value: 'Permanent'
        },
      ],
      currencies: [
        { code: 'AED', symbol: 'د.إ' },
        { code: 'AFN', symbol: '؋' },
        { code: 'ALL', symbol: 'L' },
        { code: 'AMD', symbol: '֏' },
        { code: 'ANG', symbol: 'ƒ' },
        { code: 'AOA', symbol: 'Kz' },
        { code: 'ARS', symbol: '$' },
        { code: 'AUD', symbol: 'A$' },
        { code: 'AWG', symbol: 'ƒ' },
        { code: 'AZN', symbol: '₼' },
        { code: 'BAM', symbol: 'KM' },
        { code: 'BBD', symbol: '$' },
        { code: 'BDT', symbol: '৳' },
        { code: 'BGN', symbol: 'лв' },
        { code: 'BHD', symbol: '.د.ب' },
        { code: 'BIF', symbol: 'FBu' },
        { code: 'BMD', symbol: '$' },
        { code: 'BND', symbol: '$' },
        { code: 'BOB', symbol: 'Bs.' },
        { code: 'BRL', symbol: 'R$' },
        { code: 'BSD', symbol: '$' },
        { code: 'BTN', symbol: 'Nu.' },
        { code: 'BWP', symbol: 'P' },
        { code: 'BYN', symbol: 'Br' },
        { code: 'BZD', symbol: '$' },
        { code: 'CAD', symbol: 'CA$' },
        { code: 'CDF', symbol: 'FC' },
        { code: 'CHF', symbol: 'CHF' },
        { code: 'CLP', symbol: '$' },
        { code: 'CNY', symbol: 'CN¥' },
        { code: 'COP', symbol: '$' },
        { code: 'CRC', symbol: '₡' },
        { code: 'CUP', symbol: '₱' },
        { code: 'CVE', symbol: '$' },
        { code: 'CZK', symbol: 'Kč' },
        { code: 'DJF', symbol: 'Fdj' },
        { code: 'DKK', symbol: 'kr' },
        { code: 'DOP', symbol: 'RD$' },
        { code: 'DZD', symbol: 'دج' },
        { code: 'EGP', symbol: '£' },
        { code: 'ERN', symbol: 'Nfk' },
        { code: 'ETB', symbol: 'Br' },
        { code: 'EUR', symbol: '€' },
        { code: 'FJD', symbol: '$' },
        { code: 'FKP', symbol: '£' },
        { code: 'FOK', symbol: 'kr' },
        { code: 'GBP', symbol: '£' },
        { code: 'GEL', symbol: '₾' },
        { code: 'GGP', symbol: '£' },
        { code: 'GHS', symbol: '₵' },
        { code: 'GIP', symbol: '£' },
        { code: 'GMD', symbol: 'D' },
        { code: 'GNF', symbol: 'FG' },
        { code: 'GTQ', symbol: 'Q' },
        { code: 'GYD', symbol: '$' },
        { code: 'HKD', symbol: 'HK$' },
        { code: 'HNL', symbol: 'L' },
        { code: 'HRK', symbol: 'kn' },
        { code: 'HTG', symbol: 'G' },
        { code: 'HUF', symbol: 'Ft' },
        { code: 'IDR', symbol: 'Rp' },
        { code: 'ILS', symbol: '₪' },
        { code: 'IMP', symbol: '£' },
        { code: 'INR', symbol: '₹' },
        { code: 'IQD', symbol: 'ع.د' },
        { code: 'IRR', symbol: '﷼' },
        { code: 'ISK', symbol: 'kr' },
        { code: 'JEP', symbol: '£' },
        { code: 'JMD', symbol: '$' },
        { code: 'JOD', symbol: 'د.ا' },
        { code: 'JPY', symbol: '¥' },
        { code: 'KES', symbol: 'KSh' },
        { code: 'KGS', symbol: 'сом' },
        { code: 'KHR', symbol: '៛' },
        { code: 'KID', symbol: '$' },
        { code: 'KMF', symbol: 'CF' },
        { code: 'KPW', symbol: '₩' },
        { code: 'KRW', symbol: '₩' },
        { code: 'KWD', symbol: 'د.ك' },
        { code: 'KYD', symbol: '$' },
        { code: 'KZT', symbol: '₸' },
        { code: 'LAK', symbol: '₭' },
        { code: 'LBP', symbol: 'ل.ل' },
        { code: 'LKR', symbol: 'Rs' },
        { code: 'LRD', symbol: '$' },
        { code: 'LSL', symbol: 'L' },
        { code: 'LYD', symbol: 'ل.د' },
        { code: 'MAD', symbol: 'د.م.' },
        { code: 'MDL', symbol: 'L' },
        { code: 'MGA', symbol: 'Ar' },
        { code: 'MKD', symbol: 'ден' },
        { code: 'MMK', symbol: 'Ks' },
        { code: 'MNT', symbol: '₮' },
        { code: 'MOP', symbol: 'P' },
        { code: 'MRU', symbol: 'UM' },
        { code: 'MRW', symbol: 'UM' },
        { code: 'MUR', symbol: 'Rs' },
        { code: 'MVR', symbol: 'Rf' },
        { code: 'MWK', symbol: 'MK' },
        { code: 'MXN', symbol: '$' },
        { code: 'MYR', symbol: 'RM' },
        { code: 'MZN', symbol: 'MT' },
        { code: 'NAD', symbol: '$' },
        { code: 'NGN', symbol: '₦' },
        { code: 'NIO', symbol: 'C$' },
        { code: 'NOK', symbol: 'kr' },
        { code: 'NPR', symbol: 'Rs' },
        { code: 'NZD', symbol: 'NZ$' },
        { code: 'OMR', symbol: '﷼' },
        { code: 'PAB', symbol: 'B/.' },
        { code: 'PEN', symbol: 'S/' },
        { code: 'PGK', symbol: 'K' },
        { code: 'PHP', symbol: '₱' },
        { code: 'PKR', symbol: '₨' },
        { code: 'PLN', symbol: 'zł' },
        { code: 'PYG', symbol: '₲' },
        { code: 'QAR', symbol: '﷼' },
        { code: 'RON', symbol: 'lei' },
        { code: 'RSD', symbol: 'дин.' },
        { code: 'RUB', symbol: '₽' },
        { code: 'RWF', symbol: 'RF' },
        { code: 'SAR', symbol: '﷼' },
        { code: 'SBD', symbol: '$' },
        { code: 'SCR', symbol: 'Rs' },
        { code: 'SDG', symbol: '£' },
        { code: 'SEK', symbol: 'kr' },
        { code: 'SGD', symbol: 'S$' },
        { code: 'SHP', symbol: '£' },
        { code: 'SLL', symbol: 'Le' },
        { code: 'SOS', symbol: 'Sh' },
        { code: 'SRD', symbol: '$' },
        { code: 'SSP', symbol: '£' },
        { code: 'STN', symbol: 'Db' },
        { code: 'SYP', symbol: '£' },
        { code: 'SZL', symbol: 'L' },
        { code: 'THB', symbol: '฿' },
        { code: 'TJS', symbol: 'ЅМ' },
        { code: 'TMT', symbol: 'm' },
        { code: 'TND', symbol: 'د.ت' },
        { code: 'TOP', symbol: 'T$' },
        { code: 'TRY', symbol: '₺' },
        { code: 'TTD', symbol: 'TT$' },
        { code: 'TWD', symbol: 'NT$' },
        { code: 'TZS', symbol: 'TSh' },
        { code: 'UAH', symbol: '₴' },
        { code: 'UGX', symbol: 'USh' },
        { code: 'USD', symbol: '$' },
        { code: 'UYU', symbol: '$U' },
        { code: 'UZS', symbol: 'лв' },
        { code: 'VES', symbol: 'Bs.' },
        { code: 'VND', symbol: '₫' },
        { code: 'VUV', symbol: 'VT' },
        { code: 'WST', symbol: 'WS$' },
        { code: 'XAF', symbol: 'FCFA' },
        { code: 'XCD', symbol: '$' },
        { code: 'XDR', symbol: 'SDR' },
        { code: 'XOF', symbol: 'CFA' },
        { code: 'XPF', symbol: '₣' },
        { code: 'YER', symbol: '﷼' },
        { code: 'ZAR', symbol: 'R' },
        { code: 'ZMW', symbol: 'ZK' },
        { code: 'ZWL', symbol: '$' },
      ],
      currency: '',
      shipTypeEditList: [
        { label: "ASPHALT / BITUMEN Tanker", value: "ASPHALT / BITUMEN Tanker" },
        { label: "Bulk Carrier", value: "Bulk Carrier" },
        { label: "Chemical Tanker", value: "Chemical Tanker" },
        { label: "Container", value: "Container" },
        { label: "GEN Cargo / Multi-Purpose Vessel", value: "GEN Cargo / Multi-Purpose Vessel" },
        { label: "LNG Carrier", value: "LNG Carrier" },
        { label: "LPG Carrier", value: "LPG Carrier" },
        { label: "Offshore Vessel", value: "Offshore Vessel" },
        { label: "Oil / Chemical Tanker", value: "Oil / Chemical Tanker" },
        { label: "Oil Tanker - Barge", value: "Oil Tanker - Barge" },
        { label: "Oil Tanker", value: "Oil Tanker" },
        { label: "Supply Vessel / Tug Boat / AHTS", value: "Supply Vessel / Tug Boat / AHTS" },
        { label: "Other", value: "Other" }
      ],
      openPositionEditList: [
          { value: "Able Bodied Seaman", label: "Able Bodied Seaman" },
          { value: "Accounts Executive", label: "Accounts Executive" },
          { value: "Accounts Manager", label: "Accounts Manager" },
          { value: "Accounts Officer", label: "Accounts Officer" },
          { value: "Accounts Payable Executive", label: "Accounts Payable Executive" },
          { value: "Accounts Receivable Executive", label: "Accounts Receivable Executive" },
          { value: "Additional 3rd Officer", label: "Additional 3rd Officer" },
          { value: "Additional Master", label: "Additional Master" },
          { value: "Additional Second Engineer", label: "Additional Second Engineer" },
          { value: "Anchor Handler", label: "Anchor Handler" },
          { value: "Ashore Company Security Officer", label: "Ashore Company Security Officer" },
          { value: "Bosun", label: "Bosun" },
          { value: "Chief Cook", label: "Chief Cook" },
          { value: "Chief Engineer", label: "Chief Engineer" },
          { value: "Chief Officer", label: "Chief Officer" },
          { value: "Commercial Director", label: "Commercial Director" },
          { value: "Commercial Manager", label: "Commercial Manager" },
          { value: "Company Information Security Officer", label: "Company Information Security Officer" },
          { value: "Compliance Manager", label: "Compliance Manager" },
          { value: "Crew", label: "Crew" },
          { value: "Crew Officer", label: "Crew Officer" },
          { value: "Crewing Director", label: "Crewing Director" },
          { value: "Crewing Executive", label: "Crewing Executive" },
          { value: "Crewing manager", label: "Crewing manager" },
          { value: "Deck Cadet", label: "Deck Cadet" },
          { value: "Deck Fitter", label: "Deck Fitter" },
          { value: "Designated Person", label: "Designated Person" },
          { value: "Documentation executive", label: "Documentation executive" },
          { value: "Electrical Cadet", label: "Electrical Cadet" },
          { value: "Electrical Officer", label: "Electrical Officer" },
          { value: "Electrician", label: "Electrician" },
          { value: "Electro Technical Officer", label: "Electro Technical Officer" },
          { value: "Electro Technical Rating", label: "Electro Technical Rating" },
          { value: "Environment Manager", label: "Environment Manager" },
          { value: "Environmental Superintendent", label: "Environmental Superintendent" },
          { value: "Fitter", label: "Fitter" },
          { value: "Finance Director", label: "Finance Director" },
          { value: "Finance Manager", label: "Finance Manager" },
          { value: "Fleet Manager", label: "Fleet Manager" },
          { value: "Fleet Personnel manager", label: "Fleet Personnel manager" },
          { value: "Fleet Personnel officer", label: "Fleet Personnel officer" },
          { value: "Fourth Engineer", label: "Fourth Engineer" },
          { value: "Gas Engineer", label: "Gas Engineer" },
          { value: "General Steward", label: "General Steward" },
          { value: "GME Engineer", label: "GME Engineer" },
          { value: "HR Executive", label: "HR Executive" },
          { value: "HR Manager", label: "HR Manager" },
          { value: "HR Officer", label: "HR Officer" },
          { value: "Invoices Manager", label: "Invoices Manager" },
          { value: "ISO Certification Manager", label: "ISO Certification Manager" },
          { value: "IT Manager", label: "IT Manager" },
          { value: "IT Officer", label: "IT Officer" },
          { value: "Junior Engineer", label: "Junior Engineer" },
          { value: "Junior Gas Engineer", label: "Junior Gas Engineer" },
          { value: "Junior Third Officer", label: "Junior Third Officer" },
          { value: "Junior Watchkeeping Officer", label: "Junior Watchkeeping Officer" },
          { value: "Managing Director", label: "Managing Director" },
          { value: "Marine Director", label: "Marine Director" },
          { value: "Marine Executive", label: "Marine Executive" },
          { value: "Marine Manager", label: "Marine Manager" },
          { value: "Marine Superintendent", label: "Marine Superintendent" },
          { value: "Master", label: "Master" },
          { value: "Messboy", label: "Messboy" },
          { value: "Messman", label: "Messman" },
          { value: "MLC Officer", label: "MLC Officer" },
          { value: "Motorman", label: "Motorman" },
          { value: "Office Assistant", label: "Office Assistant" },
          { value: "Office Manager", label: "Office Manager" },
          { value: "Payroll Manager", label: "Payroll Manager" },
          { value: "Personnel Manager", label: "Personnel Manager" },
          { value: "Planned Maintenance Manager", label: "Planned Maintenance Manager" },
          { value: "Planned Maintenance Officer", label: "Planned Maintenance Officer" },
          { value: "Pumpman", label: "Pumpman" },
          { value: "Purchase Executive", label: "Purchase Executive" },
          { value: "Purchase Manager", label: "Purchase Manager" },
          { value: "QHSE Executive", label: "QHSE Executive" },
          { value: "QHSE Manager", label: "QHSE Manager" },
          { value: "Receptionist", label: "Receptionist" },
          { value: "Second Officer", label: "Second Officer" },
          { value: "Technical Director", label: "Technical Director" },
          { value: "Technical Executive", label: "Technical Executive" },
          { value: "Technical Manager", label: "Technical Manager" },
          { value: "Technical Superintendent", label: "Technical Superintendent" },
          { value: "Third Engineer", label: "Third Engineer" },
          { value: "Third Officer", label: "Third Officer" },
          { value: "Trainee Electrical Officer", label: "Trainee Electrical Officer" },
          { value: "Trainee Fitter", label: "Trainee Fitter" },
          { value: "Trainee Gas Engineer", label: "Trainee Gas Engineer" },
          { value: "Trainee General Steward", label: "Trainee General Steward" },
          { value: "Trainee Marine Engineer", label: "Trainee Marine Engineer" },
          { value: "Trainee Master", label: "Trainee Master" },
          { value: "Trainee Ordinary Seamen", label: "Trainee Ordinary Seamen" },
          { value: "Trainee Pumpman", label: "Trainee Pumpman" },
          { value: "Trainee Radio Officer", label: "Trainee Radio Officer" },
          { value: "Trainee Wiper", label: "Trainee Wiper" },
          { value: "Training Director", label: "Training Director" },
          { value: "Training Executive", label: "Training Executive" },
          { value: "Training Manager", label: "Training Manager" },
          { value: "Training Superintendent", label: "Training Superintendent" },
          { value: "Vessel Accountant", label: "Vessel Accountant" },
          { value: "Vessel Accounts Manager", label: "Vessel Accounts Manager" },
          { value: "Vessel Manager", label: "Vessel Manager" },
          { value: "Vessel Operator", label: "Vessel Operator" },
          { value: "Voyage analyst", label: "Voyage analyst" },
          { value: "Voyage Manager", label: "Voyage Manager" },
          { value: "Wiper", label: "Wiper" },
          { value: "Other", label: "Other" }
      ],
      shipTypeOtherEdit: "",
      openPosOtherEdit: "",
      isEditorReady:false,
      openTypePosition:""
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.SessionResponseMessage),
      getName(MessageEnum.RestAPIResponceMessage),
    ];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }
  /* istanbul ignore next */
  async componentDidMount() {
    // Customizable Area Start
    const dataofCurrency = this.state.currencies.map((item: {code:string, symbol:string}) => ({
      label: `${item.code}-${item.symbol}`,
      value: item.id
    }));
    this.delayfunction()
    this.setState({ currencies : dataofCurrency });    
    let propsDetailId = this.props?.route?.params?.listId
    this.setState({ postId: propsDetailId })
    this.jobDetailData(propsDetailId)
    // this.getCategoriesData()
    // Customizable Area End
  }

  // Customizable Area Start
  apiCallEditJob = async (data: any) => {
    const { contentType, methodRecEditJob, endPointRecEditJob, bodyRecEditJob, type } = data;
    /* istanbul ignore next */
    {
      const token = await StorageProvider.get("authToken");
      let header;
      if (type == "formData") {
        header = {
          "Content-Type": contentType,
          token
        };
      } else {
        header = {
          "Content-Type": contentType,
        };
      }
      const requestMessage = new Message(
        getName(MessageEnum.RestAPIRequestMessage)
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestHeaderMessage),
        JSON.stringify(header)
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIResponceEndPointMessage),
        endPointRecEditJob
      );
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestMethodMessage),
        methodRecEditJob
      );
      bodyRecEditJob && type != 'formData' ?
        requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          JSON.stringify(bodyRecEditJob)
        )
        : requestMessage.addData(
          getName(MessageEnum.RestAPIRequestBodyMessage),
          bodyRecEditJob
        );
      runEngine.sendMessage(requestMessage?.id, requestMessage);
      return requestMessage.messageId;
    }
  };


  async receive(from: "", message: Message) {
    // Customizable Area Start
    /* istanbul ignore next */
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if (responseJson && responseJson.data) {
        switch (apiRequestCallId) {
          case this.getCategoriesApiCallId:
            this.jobDetailSuccesscallBack(responseJson)
            break;
          case this.getCategoryApiCallId:
            this.getCategoriesSuccefullCallBack(responseJson)
            break;
          case this.updateJobApiCallId:
            this.updatePostSuccesscallBack(responseJson)
            break;
          default:
            break;
        }
      } else if (responseJson && responseJson.errors) {
        if (apiRequestCallId === this.getCategoriesApiCallId) {
          this.jobDetailFailurecallBack(responseJson)
        }
      }
    }

    // Customizable Area End
  }
  /* istanbul ignore next */
  updateCategoryValue = (itemValue: string) => {
    if (this.state.enableCatEdit) {
      this.setState({
        categoryTitle: itemValue
      })
    }
    this.setState({
      enableCatEdit: true
    })
  }

  toggleRadioButton = (jobItem: any) => {
    this.setState({ jobTypeId: jobItem.id, jobType: jobItem.value })
  }

  /* istanbul ignore next */
  getCategoryApiData = async (data: any) => {
    const { contenttype, callMethod, apiRecEndPoint, httpRecBody } = data;
    const header = {
      "Content-Type": contenttype,
    };
    const getCategoryRequestMessage = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    getCategoryRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );
    getCategoryRequestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      apiRecEndPoint
    );
    getCategoryRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpRecBody &&
      getCategoryRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        httpRecBody
      );
    runEngine.sendMessage(getCategoryRequestMessage.id, getCategoryRequestMessage);
    return getCategoryRequestMessage.messageId;
  };


  /* istanbul ignore next */
  getCategoriesData = async () => {
    const token = await StorageProvider.get("authToken");

    this.getCategoryApiCallId = await this.getCategoryApiData({
      callMethod: "GET",
      apiRecEndPoint: `categories?token=${token}`,
    })
  }
  /* istanbul ignore next */
  getCategoriesSuccefullCallBack = (response: any) => {
    const categories = response.data


    const updatedCategories = categories.map(item => ({
      id: item.attributes.id,
      name: item.attributes.name
    }));
    this.setState({ jobCategories: updatedCategories })
  }
  /* istanbul ignore next */
  jobDetailData = async (listItemId) => {
    const token = await StorageProvider.get("authToken");
    this.getCategoriesApiCallId = await this.apiCallEditJob({
      contentType: "application/json",
      methodRecEditJob: "GET",
      endPointRecEditJob: `joblistings/${listItemId}?token=${token}`,
    });
  }
  /* istanbul ignore next */
  jobDetailSuccesscallBack = async (responce: any) => {

    const openPosition = responce?.data?.attributes?.job_title
    const jobDesc = responce?.data?.attributes?.job_description
    const jobRequeremets = responce?.data?.attributes?.responsibilities
    const location = responce?.data?.attributes?.location
    const typeOfShip = responce?.data?.attributes?.vessel_type
    const startDate = responce?.data?.attributes?.starting_condition
    const salary = responce?.data?.attributes?.salary_range.toString()
    const currency = responce?.data?.attributes?.currency
    const jobDuretion = responce?.data?.attributes?.duration_of_position
    const postId = responce?.data?.id
    const jobType = responce?.data?.attributes?.positions[0]
    const open_position = responce?.data?.attributes?.open_position
    // const category = responce?.data?.attributes?.categories[0].name

    if (!this.state.openPositionEditList.find((item: any) => item.value === openPosition)) {
      this.setState({
        openPosition: "Other",
        openPosOtherEdit: openPosition,
        location,
        startDate,
        // categoryTitle:category,
        currency,
        jobType: jobType,
        // category_ids: category,
        jobDuretion:jobDuretion,
        jobDesc:jobDesc,
        jobRequeremets: jobRequeremets,
        salary,
        openTypePosition:open_position
      })
    } else {
      this.setState({
        openPosition: openPosition,
        location,
        startDate,
        // categoryTitle:category,
        currency,
        jobType: jobType,
        // category_ids: category,
jobDuretion:jobDuretion,
jobDesc:jobDesc,
jobRequeremets: jobRequeremets,
salary,
openTypePosition:open_position
      })
    }

    if (this.state.shipTypeEditList.every((item: any) => item.value !== typeOfShip)) {
      this.setState({
        typeOfShip: "Other",
        shipTypeOtherEdit: typeOfShip
      })
    } else {
      this.setState({
        typeOfShip: typeOfShip
      })
    }
    if (this._editorNew && this._editorNew1) {
      const $jobReq = Cheerio.load(jobRequeremets);
      const text1 = $jobReq.html().trim(); 
  
      const $jobDesc = Cheerio.load(jobDesc);
      const text2 = $jobDesc.text().trim(); 
if(this._editorNew1.current){

  this._editorNew1.current?.setHtml(text2);
  this._editorNew.current?.setHtml(text1);
}
  }

    this.setState({
 
      jobDesc:jobDesc,
      jobRequeremets: jobRequeremets,
      location: location,
      startDate: startDate,
      salary: salary,
      currency: currency,
      jobDuretion: jobDuretion,
      jobType: jobType,
      // category_ids: category,
      // categoryTitle: category,
      postId,
      openTypePosition:open_position
     

    })
  }
  delayfunction=()=>{
    setTimeout(() => {
      this.setState({ isEditorReady: true });
    }, 500);
  }
  /* istanbul ignore next */
  jobDetailFailurecallBack = async (error: any) => {
  };

  /* istanbul ignore next */
  updatePostSuccesscallBack = async (responce: any) => {

    Alert.alert(
      'iSail',
      'Job Post Updated Successfully',
      [
        { text: 'OK', onPress: () => this.props.navigation.goBack() },
      ]
    )
  }
 /* istanbul ignore next */
  isPastDate(selectedDate) {
    const currentDate = new Date();
    return selectedDate < currentDate;
  }

  /* istanbul ignore next */
  updatePost = async () => {
    if (this.state.openPosition == ""
      || this.state.salary == ""
      || this.state.typeOfShip == ""
      || this.state.location == ""
      || this.state.startDate == ""
      || this.state.jobDesc == ""
      || this.state.jobRequeremets == ""
      || this.state.jobType == ""
      // || this.state.category_ids == ""
      || this.state.currency == ""
    ) {
      Alert.alert("Please fill in the mandatory fields")
    } else {
      const { startDate } = this.state;
      const selectedDate = new Date(startDate.split('/').reverse().join('/'));
       if (this.isPastDate(selectedDate)) {
           Alert.alert("Your job has already started. Please update the start date to resume again.");
         return; 
       }
      let authToken = await StorageProvider.get("authToken");
      let formData = new FormData();

      formData.append("data[attributes][job_title]", this.state.openPosition === "Other" ? this.state.openPosOtherEdit : this.state.openPosition);
      formData.append("data[attributes][salary_range]", this.state.salary);
      formData.append("data[attributes][currency]", this.state.currency);
      formData.append("data[attributes][duration_of_position]", this.state.jobDuretion);
      formData.append("data[attributes][vessel_type]", this.state.typeOfShip === "Other" ? this.state.shipTypeOtherEdit : this.state.typeOfShip);
      formData.append("data[attributes][location]", this.state.location);
      formData.append("data[attributes][starting_condition]", this.state.startDate);
      formData.append("data[attributes][positions][]", this.state.jobType);
      // formData.append("joblisting_categories[attributes][category_ids][]", (this.state.jobCategories.find(item => item.name === this.state.categoryTitle))?.id);
      formData.append("data[attributes][job_description]", this.state.jobDesc);
      formData.append("data[attributes][responsibilities]", this.state.jobRequeremets);
      this.state.jobsEditIconsimage.uri && formData.append("data[attributes][joblisting_icon]", this.state.jobsEditIconsimage);
      this.updateJobApiCallId = await this.apiCallEditJob({
        contentType: "multipart/form-data",
        methodRecEditJob: "PUT",
        endPointRecEditJob: `joblistings/${this.state.postId}`,
        bodyRecEditJob: formData,
        token: authToken,
        type: "formData"
      });
    }
  }

  /* istanbul ignore next */
  handlesEditJobPostDateChange = (date: any) => {
    const editJobyear = date.getFullYear();
    const editJobmonth = String(date.getMonth() + 1).padStart(2, '0');
    const editJobday = String(date.getDate()).padStart(2, '0');
    const dateString = `${editJobday}/${editJobmonth}/${editJobyear}`;
    this.setState({ pickDate: false })
    this.setState({ startDate: dateString })
  }

  handleCurrencyChange = (selectedCurrency) => {
    this.setState({ currency: selectedCurrency })
  };

  handleEditJobFail = (responseJson: any) => {
  }
  /* istanbul ignore next */
  uplodeJobsIconsFile = async () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      mediaType: 'photo'
    }).then(image => {

      let filename = Platform.OS == "android" ? image.path.substring(image.path.lastIndexOf('/') + 1) : image.filename

      const EditjobsIconsImageFile = {
        type: image.mime,
        uri: image.path,
        name: filename,
      }
      this.setState({ jobsEditIconsimage: EditjobsIconsImageFile, jobsEditIconsFile: filename }, () => {
      })
    });
  }

  handleCurrancy = (item: {label: string} ) =>{
    this.setState({ currency: item.label});
};

handlejobCategories = (item: {id:string} ) => {
    this.setState({categoryTitle: item.name });
};
  
  // Customizable Area End
}