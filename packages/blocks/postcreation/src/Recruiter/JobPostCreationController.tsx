//@ts-nocheck
import React from "react";
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { Alert } from "react-native";
import ImagePicker from "react-native-image-crop-picker";
import { getStorageData } from "../../../../framework/src/Utilities"

export interface IjobTypeItem {
  id: string;
  label: string;
  value: string;
}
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
  jobsIconsFile: any;
  jobsIconsimage: string;
  timeout: any;
  openPosition: string;
  typeOfShip: string;
  startDate: string;
  salary: string;
  jobDuration: string;
  location: string;
  jobDesc: string;
  jobRequeremets: string;
  jtypeonDemond: boolean;
  jobType: string;
  jobTypeId: string;
  jtypecontract: boolean;
  jtypefullTime: boolean;
  jtypepartTime: boolean;
  jobCategories: Array;
  jobCategory: string;
  modalVisible: boolean;
  jobCategoryId: any;
  pickDate: boolean;

  category_ids: any;
  currenciesJobPost: Array<any>;
  currencyJobPost: string;

  jobTypeArr: Array<IjobTypeItem>;
  isLoadingText: any;
  shipTypeList: any[];
  openPosList: any[];
  shipTypeOther: string;
  openPosOther: string;
  editedText: string;
  category: string;
  currencyTextPost: string;
  jobDesHtmlChangeContent: any;
  jobtype: string;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class JobPostCreationController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  getCategoriesApiCallId: any;
  getSubCategoriesApiCallId: any;
  getPostApiCallId: any;
  _editor: any;
  _editor1: any;
  _unsubscribeJobPostCreate: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);
    this._editor = React.createRef();
    this._editor1 = React.createRef();

    this.state = {
      // Customizable Area Start
      jobsIconsFile: "",
      jobsIconsimage: "",
      timeout: 3000,
      openPosition: "",
      typeOfShip: "",
      startDate: "",
      salary: "",
      jobDuration: "",
      location: "",
      jobDesc: "",
      jobRequeremets: "",
      jtypecontract: false,
      jtypeonDemond: false,
      jtypefullTime: false,
      jtypepartTime: false,
      category: "",
      jobType: "",
      jobTypeId: "",
      jobCategory: "",
      jobCategories: [],
      jobCategoryId: null,
      modalVisible: false,
      pickDate: false,
      category_ids: "",
      currencyTextPost: "",
      jobTypeArr: [
        {
          id: "1", // acts as primary key, should be unique and non-empty string
          label: "Contractual",
          value: "Contractual",
        },
        {
          id: "2",
          label: "Temporary",
          value: "Temporary",
        },
        {
          id: "3",
          label: "Permanent",
          value: "Permanent",
        },
      ],
      jobtype: this.props?.route?.params?.jobtype,
      isLoadingText: false,
      currenciesJobPost: [
        { code: "AED", symbol: "د.إ" },
        { code: "AFN", symbol: "؋" },
        { code: "ALL", symbol: "L" },
        { code: "AMD", symbol: "֏" },
        { code: "ANG", symbol: "ƒ" },
        { code: "AOA", symbol: "Kz" },
        { code: "ARS", symbol: "$" },
        { code: "AUD", symbol: "A$" },
        { code: "AWG", symbol: "ƒ" },
        { code: "AZN", symbol: "₼" },
        { code: "BAM", symbol: "KM" },
        { code: "BBD", symbol: "$" },
        { code: "BDT", symbol: "৳" },
        { code: "BGN", symbol: "лв" },
        { code: "BHD", symbol: ".د.ب" },
        { code: "BIF", symbol: "FBu" },
        { code: "BMD", symbol: "$" },
        { code: "BND", symbol: "$" },
        { code: "BOB", symbol: "Bs." },
        { code: "BRL", symbol: "R$" },
        { code: "BSD", symbol: "$" },
        { code: "BTN", symbol: "Nu." },
        { code: "BWP", symbol: "P" },
        { code: "BYN", symbol: "Br" },
        { code: "BZD", symbol: "$" },
        { code: "CAD", symbol: "CA$" },
        { code: "CDF", symbol: "FC" },
        { code: "CHF", symbol: "CHF" },
        { code: "CLP", symbol: "$" },
        { code: "CNY", symbol: "CN¥" },
        { code: "COP", symbol: "$" },
        { code: "CRC", symbol: "₡" },
        { code: "CUP", symbol: "₱" },
        { code: "CVE", symbol: "$" },
        { code: "CZK", symbol: "Kč" },
        { code: "DJF", symbol: "Fdj" },
        { code: "DKK", symbol: "kr" },
        { code: "DOP", symbol: "RD$" },
        { code: "DZD", symbol: "دج" },
        { code: "EGP", symbol: "£" },
        { code: "ERN", symbol: "Nfk" },
        { code: "ETB", symbol: "Br" },
        { code: "EUR", symbol: "€" },
        { code: "FJD", symbol: "$" },
        { code: "FKP", symbol: "£" },
        { code: "FOK", symbol: "kr" },
        { code: "GBP", symbol: "£" },
        { code: "GEL", symbol: "₾" },
        { code: "GGP", symbol: "£" },
        { code: "GHS", symbol: "₵" },
        { code: "GIP", symbol: "£" },
        { code: "GMD", symbol: "D" },
        { code: "GNF", symbol: "FG" },
        { code: "GTQ", symbol: "Q" },
        { code: "GYD", symbol: "$" },
        { code: "HKD", symbol: "HK$" },
        { code: "HNL", symbol: "L" },
        { code: "HRK", symbol: "kn" },
        { code: "HTG", symbol: "G" },
        { code: "HUF", symbol: "Ft" },
        { code: "IDR", symbol: "Rp" },
        { code: "ILS", symbol: "₪" },
        { code: "IMP", symbol: "£" },
        { code: "INR", symbol: "₹" },
        { code: "IQD", symbol: "ع.د" },
        { code: "IRR", symbol: "﷼" },
        { code: "ISK", symbol: "kr" },
        { code: "JEP", symbol: "£" },
        { code: "JMD", symbol: "$" },
        { code: "JOD", symbol: "د.ا" },
        { code: "JPY", symbol: "¥" },
        { code: "KES", symbol: "KSh" },
        { code: "KGS", symbol: "сом" },
        { code: "KHR", symbol: "៛" },
        { code: "KID", symbol: "$" },
        { code: "KMF", symbol: "CF" },
        { code: "KPW", symbol: "₩" },
        { code: "KRW", symbol: "₩" },
        { code: "KWD", symbol: "د.ك" },
        { code: "KYD", symbol: "$" },
        { code: "KZT", symbol: "₸" },
        { code: "LAK", symbol: "₭" },
        { code: "LBP", symbol: "ل.ل" },
        { code: "LKR", symbol: "Rs" },
        { code: "LRD", symbol: "$" },
        { code: "LSL", symbol: "L" },
        { code: "LYD", symbol: "ل.د" },
        { code: "MAD", symbol: "د.م." },
        { code: "MDL", symbol: "L" },
        { code: "MGA", symbol: "Ar" },
        { code: "MKD", symbol: "ден" },
        { code: "MMK", symbol: "Ks" },
        { code: "MNT", symbol: "₮" },
        { code: "MOP", symbol: "P" },
        { code: "MRU", symbol: "UM" },
        { code: "MRW", symbol: "UM" },
        { code: "MUR", symbol: "Rs" },
        { code: "MVR", symbol: "Rf" },
        { code: "MWK", symbol: "MK" },
        { code: "MXN", symbol: "$" },
        { code: "MYR", symbol: "RM" },
        { code: "MZN", symbol: "MT" },
        { code: "NAD", symbol: "$" },
        { code: "NGN", symbol: "₦" },
        { code: "NIO", symbol: "C$" },
        { code: "NOK", symbol: "kr" },
        { code: "NPR", symbol: "Rs" },
        { code: "NZD", symbol: "NZ$" },
        { code: "OMR", symbol: "﷼" },
        { code: "PAB", symbol: "B/." },
        { code: "PEN", symbol: "S/" },
        { code: "PGK", symbol: "K" },
        { code: "PHP", symbol: "₱" },
        { code: "PKR", symbol: "₨" },
        { code: "PLN", symbol: "zł" },
        { code: "PYG", symbol: "₲" },
        { code: "QAR", symbol: "﷼" },
        { code: "RON", symbol: "lei" },
        { code: "RSD", symbol: "дин." },
        { code: "RUB", symbol: "₽" },
        { code: "RWF", symbol: "RF" },
        { code: "SAR", symbol: "﷼" },
        { code: "SBD", symbol: "$" },
        { code: "SCR", symbol: "Rs" },
        { code: "SDG", symbol: "£" },
        { code: "SEK", symbol: "kr" },
        { code: "SGD", symbol: "S$" },
        { code: "SHP", symbol: "£" },
        { code: "SLL", symbol: "Le" },
        { code: "SOS", symbol: "Sh" },
        { code: "SRD", symbol: "$" },
        { code: "SSP", symbol: "£" },
        { code: "STN", symbol: "Db" },
        { code: "SYP", symbol: "£" },
        { code: "SZL", symbol: "L" },
        { code: "THB", symbol: "฿" },
        { code: "TJS", symbol: "ЅМ" },
        { code: "TMT", symbol: "m" },
        { code: "TND", symbol: "د.ت" },
        { code: "TOP", symbol: "T$" },
        { code: "TRY", symbol: "₺" },
        { code: "TTD", symbol: "TT$" },
        { code: "TWD", symbol: "NT$" },
        { code: "TZS", symbol: "TSh" },
        { code: "UAH", symbol: "₴" },
        { code: "UGX", symbol: "USh" },
        { code: "USD", symbol: "$" },
        { code: "UYU", symbol: "$U" },
        { code: "UZS", symbol: "лв" },
        { code: "VES", symbol: "Bs." },
        { code: "VND", symbol: "₫" },
        { code: "VUV", symbol: "VT" },
        { code: "WST", symbol: "WS$" },
        { code: "XAF", symbol: "FCFA" },
        { code: "XCD", symbol: "$" },
        { code: "XDR", symbol: "SDR" },
        { code: "XOF", symbol: "CFA" },
        { code: "XPF", symbol: "₣" },
        { code: "YER", symbol: "﷼" },
        { code: "ZAR", symbol: "R" },
        { code: "ZMW", symbol: "ZK" },
        { code: "ZWL", symbol: "$" },
      ],
      currencyJobPost: "",
      shipTypeList: [
        {
          label: "ASPHALT / BITUMEN Tanker",
          value: "ASPHALT / BITUMEN Tanker",
        },
        { label: "Bulk Carrier", value: "Bulk Carrier" },
        { label: "Chemical Tanker", value: "Chemical Tanker" },
        { label: "Container", value: "Container" },
        {
          label: "GEN Cargo / Multi-Purpose Vessel",
          value: "GEN Cargo / Multi-Purpose Vessel",
        },
        { label: "LNG Carrier", value: "LNG Carrier" },
        { label: "LPG Carrier", value: "LPG Carrier" },
        { label: "Offshore Vessel", value: "Offshore Vessel" },
        { label: "Oil / Chemical Tanker", value: "Oil / Chemical Tanker" },
        { label: "Oil Tanker - Barge", value: "Oil Tanker - Barge" },
        { label: "Oil Tanker", value: "Oil Tanker" },
        {
          label: "Supply Vessel / Tug Boat / AHTS",
          value: "Supply Vessel / Tug Boat / AHTS",
        },
        { label: "Other", value: "Other" },
      ],
      openPosList: [
        { value: "Able Bodied Seaman", label: "Able Bodied Seaman" },
        { value: "Accounts Executive", label: "Accounts Executive" },
        { value: "Accounts Manager", label: "Accounts Manager" },
        { value: "Accounts Officer", label: "Accounts Officer" },
        {
          value: "Accounts Payable Executive",
          label: "Accounts Payable Executive",
        },
        {
          value: "Accounts Receivable Executive",
          label: "Accounts Receivable Executive",
        },
        { value: "Additional 3rd Officer", label: "Additional 3rd Officer" },
        { value: "Additional Master", label: "Additional Master" },
        {
          value: "Additional Second Engineer",
          label: "Additional Second Engineer",
        },
        { value: "Anchor Handler", label: "Anchor Handler" },
        {
          value: "Ashore Company Security Officer",
          label: "Ashore Company Security Officer",
        },
        { value: "Bosun", label: "Bosun" },
        { value: "Chief Cook", label: "Chief Cook" },
        { value: "Chief Engineer", label: "Chief Engineer" },
        { value: "Chief Officer", label: "Chief Officer" },
        { value: "Commercial Director", label: "Commercial Director" },
        { value: "Commercial Manager", label: "Commercial Manager" },
        {
          value: "Company Information Security Officer",
          label: "Company Information Security Officer",
        },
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
        {
          value: "Electro Technical Officer",
          label: "Electro Technical Officer",
        },
        {
          value: "Electro Technical Rating",
          label: "Electro Technical Rating",
        },
        { value: "Environment Manager", label: "Environment Manager" },
        {
          value: "Environmental Superintendent",
          label: "Environmental Superintendent",
        },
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
        {
          value: "ISO Certification Manager",
          label: "ISO Certification Manager",
        },
        { value: "IT Manager", label: "IT Manager" },
        { value: "IT Officer", label: "IT Officer" },
        { value: "Junior Engineer", label: "Junior Engineer" },
        { value: "Junior Gas Engineer", label: "Junior Gas Engineer" },
        { value: "Junior Third Officer", label: "Junior Third Officer" },
        {
          value: "Junior Watchkeeping Officer",
          label: "Junior Watchkeeping Officer",
        },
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
        {
          value: "Planned Maintenance Manager",
          label: "Planned Maintenance Manager",
        },
        {
          value: "Planned Maintenance Officer",
          label: "Planned Maintenance Officer",
        },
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
        {
          value: "Technical Superintendent",
          label: "Technical Superintendent",
        },
        { value: "Third Engineer", label: "Third Engineer" },
        { value: "Third Officer", label: "Third Officer" },
        {
          value: "Trainee Electrical Officer",
          label: "Trainee Electrical Officer",
        },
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
        { value: "Other", label: "Other" },
      ],
      shipTypeOther: "",
      openPosOther: "",
      editedText: "",
      jobDesHtmlChangeContent: "",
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

  async componentDidMount() {
    // Customizable Area Start
    this.getCategories();
    const dataofCurrency = this.state.currenciesJobPost.map(
      (item: { code: string; symbol: string }) => ({
        label: `${item.code}-${item.symbol}`,
        value: item.code,
      })
    );
    this.setState({ currenciesJobPost: dataofCurrency });
    this._unsubscribeJobPostCreate = this.props.navigation.addListener(
      "focus",
      () => {
        this.removeAllField();
      }
    );
    // Customizable Area End
  }
  /* istanbul ignore next */
  async componentDidUpdate() {
    // Customizable Area Start
    this.timeOutFunction();
    // Customizable Area End
  }

  /* istanbul ignore next */
  async receive(from: "", message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );

      if (responseJson && responseJson.data) {
        this.handleSuccessAPI(responseJson, apiRequestCallId);
      } else {
        this.handleFailureAPI(responseJson, apiRequestCallId);
      }
    }

    // Customizable Area End
  }

  // Customizable Area Start
  getCategoriesSuccefullCallBack = (response: any) => {
    const categories = response.data;
    const categoryData = categories.map((item) => ({
      label: item.attributes.name,
      value: item.id,
    }));
    this.setState({ jobCategories: categoryData });
  };
  /* istanbul ignore next */
  makeApiCallRecJobCreation = async (data: any) => {
    const { contenttype, callMethod, apiRecEndPoint, httpRecBody, token } =
      data;
    const header = {
      "Content-Type": contenttype,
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
      apiRecEndPoint
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpRecBody &&
      apiRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        httpRecBody
      );
    runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
    return apiRequestMessage.messageId;
  };

  /* istanbul ignore next */
  getCategories = async () => {
    const token = await StorageProvider.get("authToken");

    this.getCategoriesApiCallId = await this.makeApiCallRecJobCreation({
      callMethod: "GET",
      apiRecEndPoint: `categories?token=${token}`,
    });
  };
  /* istanbul ignore next */
  getSubCategories = async () => {
    const token = await StorageProvider.get("authToken");
    const category_id = this.state.jobCategoryId;
    this.getSubCategoriesApiCallId = await this.makeApiCallRecJobCreation({
      callMethod: "GET",
      apiRecEndPoint: "get_sub_categories",
      token,
      category_id,
    });
  };

  handleCurrancy = (item: { value: number; label: string }) => {
    this.setState({
      currencyJobPost: item.value,
      currencyTextPost: item.label,
    });
  };

  handleCategory = (item: { value: string }) => {
    this.setState({ category: item.value });
  };

  /* istanbul ignore next */
  getPostJobButton = async () => {
    if (
      this.state.openPosition == "" ||
      this.state.salary == "" ||
      //this.state.typeOfShip == "" ||
      this.state.location == "" ||
      this.state.startDate == "" ||
      this.state.jobDesc == "" ||
      this.state.jobRequeremets == "" ||
      this.state.jobType == "" ||
      // this.state.category == "" ||
      this.state.currencyTextPost == ""
    ) {
      Alert.alert("Please fill in the mandatory fields");
    } else {
      // if (
      //   this.state.typeOfShip === "Other" &&
      //   this.state.shipTypeOther.length === 0
      // ) {
      //   Alert.alert("Please enter other type of ship");
      // }
      if (
        this.state.openPosition === "Other" &&
        this.state.openPosOther.length === 0
      ) {
        Alert.alert("Please enter other open position");
      } else {
        this.setState({ isLoadingText: true });
        let formdata = new FormData();
        formdata.append(
          "data[attributes][job_title]",
          this.state.openPosition === "Other"
            ? this.state.openPosOther
            : this.state.openPosition
        );
        formdata.append("data[attributes][salary_range]", this.state.salary);
        formdata.append(
          "data[attributes][currency]",
          this.state.currencyTextPost
        );
        formdata.append(
          "data[attributes][duration_of_position]",
          this.state.jobDuration
        );
        formdata.append(
          "data[attributes][vessel_type]",
          this.state.typeOfShip === "Other"
            ? this.state.shipTypeOther
            : this.state.typeOfShip
        );
        formdata.append("data[attributes][location]", this.state.location);
        formdata.append(
          "data[attributes][starting_condition]",
          this.state.startDate
        );
        formdata.append("data[attributes][positions][]", this.state.jobType);
        formdata.append("data[attributes][open_position]", this.state.jobtype);
        formdata.append(
          "joblisting_categories[attributes][category_ids][]",
          this.state.category
        );
        formdata.append(
          "data[attributes][job_description]",
          this.state.jobDesc
        );
        formdata.append(
          "data[attributes][responsibilities]",
          this.state.jobRequeremets
        );
        formdata.append(
          "data[attributes][joblisting_icon]",
          this.state.jobsIconsimage as never
        );

        const token = await StorageProvider.get("authToken");
        this.getPostApiCallId = await this.makeApiCallRecJobCreation({
          contentType: "multipart/form-data",
          callMethod: "POST",
          apiRecEndPoint: `joblistings?token=${token}`,
          httpRecBody: formdata,
          type: "formData",
        });
      }
    }
  };

  /* istanbul ignore next */
  getPostDataSuccesscallBack = async (responce: any) => {
    this.setState({
      modalVisible: true,
      openPosition: "",
      salary: "",
      jobDuration: "",
      typeOfShip: "",
      location: "",
      startDate: "",
      category_ids: "",
      jobDesc: "",
      jobRequeremets: "",
      jobType: "",
      jobTypeId: "",
      isLoadingText: false,
      currencyJobPost: "",
      openPosOther: "",
      shipTypeOther: "",
      jobsIconsimage: "",
      jobsIconsFile: "",
    });
    this._editor.current.setText(this.state.jobDesc);
    this._editor1.current.setText(this.state.jobRequeremets);
  };

  timeOutNavigationFunction = () => {
    this.setState({ modalVisible: false });
    this.props.navigation.navigate("RecruiterListedJob");
  };
  /* istanbul ignore next */
  timeOutFunction = async () => {
    if (this.state.modalVisible) {
      setTimeout(() => {
        this.timeOutNavigationFunction();
      }, 3000);
    }
  };
  /* istanbul ignore next */
  onPostJob = () => {
    this.getPostJobButton();
  };

  /* istanbul ignore next */
  handlesJobPostDateChange = (date: any) => {
    if (date >= new Date()) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const dateString = `${day}/${month}/${year}`;
      this.setState({ startDate: dateString });
    }
    this.setState({ pickDate: false });
  };

  handleCurrencyJobPostChange = (selectedCurrency) => {
    this.setState({ currencyJobPost: selectedCurrency });
  };

  /* istanbul ignore next */
  handleFailureAPI = (responseJson: any, apiRequestCallId: any) => {
    if (apiRequestCallId === this.getPostApiCallId) {
      this.setState({ isLoadingText: false });
      this.removeAllField();
      if (responseJson.error === "Your Signup Plan has expired.") {
        this.showAlert("alert", responseJson.error);
        const message: Message = new Message(
          getName(MessageEnum.NavigationMessage)
        );
        message.addData(
          getName(MessageEnum.NavigationTargetMessage),
          "RecruiterSettingsScreen"
        );
        message.addData(
          getName(MessageEnum.NavigationPropsMessage),
          this.props
        );
        this.send(message);
      } else if (
        responseJson.error === "You don't have access to perform this action"
      ) {
        this.showAlert(
          "alert",
          "Your subscription plan has been expired please take a signup subscription plan to proceed"
        );
        const message: Message = new Message(
          getName(MessageEnum.NavigationMessage)
        );
        message.addData(
          getName(MessageEnum.NavigationTargetMessage),
          "RecruiterSettingsScreen"
        );
        message.addData(
          getName(MessageEnum.NavigationPropsMessage),
          this.props
        );
        this.send(message);
      }
    }
  };

  /* istanbul ignore next */
  handleSuccessAPI = (responseJson: any, apiRequestCallId: any) => {
    if (apiRequestCallId === this.getCategoriesApiCallId) {
      this.getCategoriesSuccefullCallBack(responseJson);
    }

    if (apiRequestCallId === this.getSubCategoriesApiCallId) {
    }

    if (apiRequestCallId === this.getPostApiCallId) {
      this.getPostDataSuccesscallBack(responseJson);
    }
  };

  removeAllField = () => {
    this.setState({
      openPosition: "",
      salary: "",
      jobDuration: "",
      typeOfShip: "",
      location: "",
      startDate: "",
      category_ids: "",
      jobDesc: "",
      jobRequeremets: "",
      jobType: "",
      jobTypeId: "",
      openPosOther: "",
      shipTypeOther: "",
      currencyJobPost: "",
      jobsIconsimage: "",
      jobsIconsFile: "",
    },async()=>{
           const typofJob = await getStorageData("jobTypeShipShore")
    this.setState({jobtype: typofJob})
    });
    if (this._editor?.current) {
      this._editor.current.setText("");
    }
  
    if (this._editor1?.current) {
      this._editor1.current.setText("");
    }
  };
  handleJobDuration = (text: strng) => {
    this.setState({ jobDuration: text });
  };
  /* istanbul ignore next */
  uploadJobsIconsFile = async () => {
    try {
      const image = await ImagePicker.openPicker({
        width: 300,
        height: 400,
        cropping: true,
        mediaType: "photo",
      });
      let filename =
        Platform.OS === "android"
          ? image.path.substring(image.path.lastIndexOf("/") + 1)
          : image.filename;
      const jobsIconsImageFile = {
        type: image.mime,
        uri: image.path,
        name: filename,
      };
      this.setState(
        { jobsIconsimage: jobsIconsImageFile, jobsIconsFile: filename },
        () => {}
      );
    } catch (error) {}
  };
  // Customizable Area End
}
