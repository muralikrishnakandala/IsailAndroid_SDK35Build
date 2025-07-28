import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import { getStorageData, setStorageData } from "../../../../framework/src/Utilities";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import { Alert } from "react-native";

// Customizable Area Start

// Customizable Area End

export const configJSON = require("../config");
export let splashClientSDKObj: any = null;

export interface Props {
  navigation: any
  id: string
  route: any
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  bio: string,
  firstName: string,
  lastName: string,
  middleName: string,
  position: string,
  dateOfAvailability: any,
  openDatePicker: boolean,
  email: string,
  mobilePhone: string,
  dateOfBirth: string,
  nationality: string,
  city: string,
  nearest_intl_airport: any,
  placeOfBirth: string,
  dateInputIdentifier: string,
  errors: any,
  airportList: any;
  nationalityList: any;
  cityList: any;
  cityText: any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SignupEditCvScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  _unsubscribeEditCV1: any;
  getCityDataApiCallId: any;
  getAirPortListEditCVApiCallId: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);


    this.state = {
      // Customizable Area Start
      timeout: 3000,
      bio: "",
      firstName: "",
      lastName: "",
      middleName: "",
      position: "",
      dateOfAvailability: "",
      email: "",
      mobilePhone: "",
      dateOfBirth: "",
      nationality: "",
      city: "",
      nearest_intl_airport: null,
      placeOfBirth: "",
      openDatePicker: false,
      dateInputIdentifier: "",
      errors: {},
      airportList: [],
      nationalityList: [
        { value: 'Afghan', name: 'Afghan' },
        { value: 'Albanian', name: 'Albanian' },
        { value: 'Algerian', name: 'Algerian' },
        { value: 'American', name: 'American' },
        { value: 'Andorran', name: 'Andorran' },
        { value: 'Angolan', name: 'Angolan' },
        { value: 'Antiguan and Barbudan', name: 'Antiguan and Barbudan' },
        { value: 'Argentine', name: 'Argentine' },
        { value: 'Armenian', name: 'Armenian' },
        { value: 'Australian', name: 'Australian' },
        { value: 'Austrian', name: 'Austrian' },
        { value: 'Azerbaijani', name: 'Azerbaijani' },
        { value: 'Bahamian', name: 'Bahamian' },
        { value: 'Bahraini', name: 'Bahraini' },
        { value: 'Bangladeshi', name: 'Bangladeshi' },
        { value: 'Barbadian', name: 'Barbadian' },
        { value: 'Belarusian', name: 'Belarusian' },
        { value: 'Belgian', name: 'Belgian' },
        { value: 'Belizean', name: 'Belizean' },
        { value: 'Beninese', name: 'Beninese' },
        { value: 'Bhutanese', name: 'Bhutanese' },
        { value: 'Bolivian', name: 'Bolivian' },
        { value: 'Bosnian and Herzegovinian', name: 'Bosnian and Herzegovinian' },
        { value: 'Motswana (Botswanan)', name: 'Motswana (Botswanan)' },
        { value: 'Brazilian', name: 'Brazilian' },
        { value: 'British', name: 'British' },
        { value: 'Bruneian', name: 'Bruneian' },
        { value: 'Bulgarian', name: 'Bulgarian' },
        { value: 'Burkinabe', name: 'Burkinabe' },
        { value: 'Burundian', name: 'Burundian' },
        { value: 'Cambodian', name: 'Cambodian' },
        { value: 'Cameroonian', name: 'Cameroonian' },
        { value: 'Canadian', name: 'Canadian' },
        { value: 'Cape Verdean', name: 'Cape Verdean' },
        { value: 'Central African', name: 'Central African' },
        { value: 'Chadian', name: 'Chadian' },
        { value: 'Chilean', name: 'Chilean' },
        { value: 'Chinese', name: 'Chinese' },
        { value: 'Colombian', name: 'Colombian' },
        { value: 'Comoran', name: 'Comoran' },
        { value: 'Congolese', name: 'Congolese' },
        { value: 'Costa Rican', name: 'Costa Rican' },
        { value: 'Croatian', name: 'Croatian' },
        { value: 'Cuban', name: 'Cuban' },
        { value: 'Cypriot', name: 'Cypriot' },
        { value: 'Czech', name: 'Czech' },
        { value: 'Danish', name: 'Danish' },
        { value: 'Djiboutian', name: 'Djiboutian' },
        { value: 'Dominican', name: 'Dominican' },
        { value: 'East Timorese', name: 'East Timorese' },
        { value: 'Ecuadorean', name: 'Ecuadorean' },
        { value: 'Egyptian', name: 'Egyptian' },
        { value: 'Salvadoran', name: 'Salvadoran' },
        { value: 'Equatorial Guinean', name: 'Equatorial Guinean' },
        { value: 'Eritrean', name: 'Eritrean' },
        { value: 'Estonian', name: 'Estonian' },
        { value: 'Ethiopian', name: 'Ethiopian' },
        { value: 'Fijian', name: 'Fijian' },
        { value: 'Finnish', name: 'Finnish' },
        { value: 'French', name: 'French' },
        { value: 'Gabonese', name: 'Gabonese' },
        { value: 'Gambian', name: 'Gambian' },
        { value: 'Georgian', name: 'Georgian' },
        { value: 'German', name: 'German' },
        { value: 'Ghanaian', name: 'Ghanaian' },
        { value: 'Greek', name: 'Greek' },
        { value: 'Grenadian', name: 'Grenadian' },
        { value: 'Guatemalan', name: 'Guatemalan' },
        { value: 'Guinean', name: 'Guinean' },
        { value: 'Guinea-Bissauan', name: 'Guinea-Bissauan' },
        { value: 'Guyanese', name: 'Guyanese' },
        { value: 'Haitian', name: 'Haitian' },
        { value: 'Honduran', name: 'Honduran' },
        { value: 'Hungarian', name: 'Hungarian' },
        { value: 'Icelandic', name: 'Icelandic' },
        { value: 'Indian', name: 'Indian' },
        { value: 'Indonesian', name: 'Indonesian' },
        { value: 'Iranian', name: 'Iranian' },
        { value: 'Iraqi', name: 'Iraqi' },
        { value: 'Irish', name: 'Irish' },
        { value: 'Israeli', name: 'Israeli' },
        { value: 'Italian', name: 'Italian' },
        { value: 'Ivorian', name: 'Ivorian' },
        { value: 'Jamaican', name: 'Jamaican' },
        { value: 'Japanese', name: 'Japanese' },
        { value: 'Jordanian', name: 'Jordanian' },
        { value: 'Kazakhstani', name: 'Kazakhstani' },
        { value: 'Kenyan', name: 'Kenyan' },
        { value: 'Kittian and Nevisian', name: 'Kittian and Nevisian' },
        { value: 'Kuwaiti', name: 'Kuwaiti' },
        { value: 'Kyrgyz', name: 'Kyrgyz' },
        { value: 'Laotian', name: 'Laotian' },
        { value: 'Latvian', name: 'Latvian' },
        { value: 'Lebanese', name: 'Lebanese' },
        { value: 'Liberian', name: 'Liberian' },
        { value: 'Libyan', name: 'Libyan' },
        { value: 'Liechtensteiner', name: 'Liechtensteiner' },
        { value: 'Lithuanian', name: 'Lithuanian' },
        { value: 'Luxembourger', name: 'Luxembourger' },
        { value: 'Macedonian', name: 'Macedonian' },
        { value: 'Malagasy', name: 'Malagasy' },
        { value: 'Malawian', name: 'Malawian' },
        { value: 'Malaysian', name: 'Malaysian' },
        { value: 'Maldivian', name: 'Maldivian' },
        { value: 'Malian', name: 'Malian' },
        { value: 'Maltese', name: 'Maltese' },
        { value: 'Marshallese', name: 'Marshallese' },
        { value: 'Mauritanian', name: 'Mauritanian' },
        { value: 'Mauritian', name: 'Mauritian' },
        { value: 'Mexican', name: 'Mexican' },
        { value: 'Micronesian', name: 'Micronesian' },
        { value: 'Moldovan', name: 'Moldovan' },
        { value: 'Monacan', name: 'Monacan' },
        { value: 'Mongolian', name: 'Mongolian' },
        { value: 'Moroccan', name: 'Moroccan' },
        { value: 'Mosotho', name: 'Mosotho' },
        { value: 'Motswana', name: 'Motswana' },
        { value: 'Mozambican', name: 'Mozambican' },
        { value: 'Namibian', name: 'Namibian' },
        { value: 'Nauruan', name: 'Nauruan' },
        { value: 'Nepalese', name: 'Nepalese' },
        { value: 'New Zealander', name: 'New Zealander' },
        { value: 'Nicaraguan', name: 'Nicaraguan' },
        { value: 'Nigerian', name: 'Nigerian' },
        { value: 'Nigerien', name: 'Nigerien' },
        { value: 'North Korean', name: 'North Korean' },
        { value: 'Northern Irish', name: 'Northern Irish' },
        { value: 'Norwegian', name: 'Norwegian' },
        { value: 'Omani', name: 'Omani' },
        { value: 'Pakistani', name: 'Pakistani' },
        { value: 'Palauan', name: 'Palauan' },
        { value: 'Panamanian', name: 'Panamanian' },
        { value: 'Papua New Guinean', name: 'Papua New Guinean' },
        { value: 'Paraguayan', name: 'Paraguayan' },
        { value: 'Peruvian', name: 'Peruvian' },
        { value: 'Polish', name: 'Polish' },
        { value: 'Portuguese', name: 'Portuguese' },
        { value: 'Qatari', name: 'Qatari' },
        { value: 'Romanian', name: 'Romanian' },
        { value: 'Russian', name: 'Russian' },
        { value: 'Rwandan', name: 'Rwandan' },
        { value: 'Saint Lucian', name: 'Saint Lucian' },
        { value: 'Salvadoran', name: 'Salvadoran' },
        { value: 'Samoan', name: 'Samoan' },
        { value: 'San Marinese', name: 'San Marinese' },
        { value: 'Sao Tomean', name: 'Sao Tomean' },
        { value: 'Saudi', name: 'Saudi' },
        { value: 'Scottish', name: 'Scottish' },
        { value: 'Senegalese', name: 'Senegalese' },
        { value: 'Serbian', name: 'Serbian' },
        { value: 'Seychellois', name: 'Seychellois' },
        { value: 'Sierra Leonean', name: 'Sierra Leonean' },
        { value: 'Singaporean', name: 'Singaporean' },
        { value: 'Slovakian', name: 'Slovakian' },
        { value: 'Slovenian', name: 'Slovenian' },
        { value: 'Solomon Islander', name: 'Solomon Islander' },
        { value: 'Somali', name: 'Somali' },
        { value: 'South African', name: 'South African' },
        { value: 'South Korean', name: 'South Korean' },
        { value: 'Spanish', name: 'Spanish' },
        { value: 'Sri Lankan', name: 'Sri Lankan' },
        { value: 'Sudanese', name: 'Sudanese' },
        { value: 'Surinamer', name: 'Surinamer' },
        { value: 'Swazi', name: 'Swazi' },
        { value: 'Swedish', name: 'Swedish' },
        { value: 'Swiss', name: 'Swiss' },
        { value: 'Syrian', name: 'Syrian' },
        { value: 'Taiwanese', name: 'Taiwanese' },
        { value: 'Tajik', name: 'Tajik' },
        { value: 'Tanzanian', name: 'Tanzanian' },
        { value: 'Thai', name: 'Thai' },
        { value: 'Togolese', name: 'Togolese' },
        { value: 'Tongan', name: 'Tongan' },
        { value: 'Trinidadian or Tobagonian', name: 'Trinidadian or Tobagonian' },
        { value: 'Tunisian', name: 'Tunisian' },
        { value: 'Turkish', name: 'Turkish' },
        { value: 'Tuvaluan', name: 'Tuvaluan' },
        { value: 'Ugandan', name: 'Ugandan' },
        { value: 'Ukrainian', name: 'Ukrainian' },
        { value: 'Uruguayan', name: 'Uruguayan' },
        { value: 'Uzbekistani', name: 'Uzbekistani' },
        { value: 'Venezuelan', name: 'Venezuelan' },
        { value: 'Vietnamese', name: 'Vietnamese' },
        { value: 'Welsh', name: 'Welsh' },
        { value: 'Yemenite', name: 'Yemenite' },
        { value: 'Zambian', name: 'Zambian' },
        { value: 'Zimbabwean', name: 'Zimbabwean' },
      ],
      cityList: [],
      cityText: ''
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials),
    ];
    // Customizable Area End
    this.receive = this.receive.bind(this);
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getFormDataEditCV1()
    this.getCityApiData();
    this.getAirPortListEditCVApi();
    this._unsubscribeEditCV1 = this.props.navigation.addListener("focus", () => {
      this.getFormDataEditCV1();
      this.getAirPortListEditCVApi();
    });
    // Customizable Area End
  }

  getCVDataApiCall = async (data: any) => {
    const { method, endPoint, token, contenttype } = data;
    const header = {
      "Content-Type": contenttype,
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
    runEngine.sendMessage(requestMessage?.id, requestMessage);
    return requestMessage.messageId;
  };

  async receive(from: "", message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      /* istanbul ignore next */
      if (responseJson) {
        if (apiRequestCallId === this.getCityDataApiCallId) {
          this.CityDataSuccessResponce(responseJson)
        }
        if (apiRequestCallId === this.getAirPortListEditCVApiCallId) {
          this.airportListEditCVSuccessCallBack(responseJson)
        }
      } else {
        this.handleErrorEditCVAPI(apiRequestCallId, responseJson)
      }
    }
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  onNextPress = () => {
    const { bio, firstName, lastName, middleName, position, dateOfAvailability, dateOfBirth, placeOfBirth, email, mobilePhone, nationality, nearest_intl_airport, city } = this.state
    let errors = {
      bio: "",
      fname: "",
      lname: "",
      rank: "",
      email: "",
      mobile: "",
      dob: "",
      pob: "",
      nationality: "",
      city: "",
      airport: "",
    }
    if (!bio) {
      errors.bio = "Bio is required.";
    }
    if (!firstName) {
      errors.fname = "First Name is required.";
    }
    if (!lastName) {
      errors.lname = "Last Name is required.";
    }
    if (!position) {
      errors.rank = "Current Position/Rank is required.";
    }
    if (!email) {
      errors.email = "Email is required.";
    }
    if (!mobilePhone) {
      errors.mobile = "Mobile Phone is required.";
    }
    if (!dateOfBirth) {
      errors.dob = "Date of birth is required.";
    }
    if (!placeOfBirth) {
      errors.pob = "Place of birth is required.";
    }
    if (!nationality) {
      errors.nationality = "Nationality is required.";
    }
    if (!city) {
      errors.city = "Current location is required.";
    }
    if (!nearest_intl_airport) {
      errors.airport = "Nearest Int. Airport is required.";
    }
    let hasErrors = false;
    for (const field in errors) {
      if (errors[field as keyof typeof errors]) {
        hasErrors = true;
        break;
      }
    }

    if (hasErrors) {
      this.setState({ errors });
      return;
    }

    const profileData = {
      bio,
      firstName,
      lastName,
      middleName,
      position,
      dateOfAvailability,
      dateOfBirth,
      email,
      mobilePhone,
      placeOfBirth,
      nationality,
      city,
      nearest_intl_airport
    }
    this.props.navigation.navigate("SignupEditCvScreen2", { profileData: profileData })
  }
  /* istanbul ignore next */
  handleDateChange = (date: any) => {
    const { dateInputIdentifier } = this.state
    const currentDate = new Date();
    if (dateInputIdentifier === "availability" && date < currentDate) {
      Alert.alert("iSail", "Please choose a date that hasn't passed.");
      this.setState({ openDatePicker: false });
      return;
    }
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;
    this.setState({ openDatePicker: false })
    if (dateInputIdentifier === "availability") {
      this.setState({ dateOfAvailability: dateString })
      this.handleSaveEditCV1Storage('availability_date', dateString)
    }
    if (dateInputIdentifier === "dob") {
      this.setState({ dateOfBirth: dateString })
      this.handleSaveEditCV1Storage('date_of_birth', dateString)
    }
  }

  getFormDataEditCV1 = async () => {
    const prefilledData = await getStorageData("CVData")
    if (prefilledData) {
      this.fillFormData(JSON.parse(prefilledData))
    }
  }

  fillFormData = async (responseJson: any) => {
    const {last_name, bio, first_name, middle_name, rank, availability_date, email, full_phone_number, date_of_birth, place_of_birth, nationality, city, nearest_intl_airport } = responseJson.data.data.attributes
    bio !== null && this.setState({ bio })
    first_name !== null && this.setState({ firstName: first_name })
    last_name !== null && this.setState({ lastName: last_name })
    middle_name !== null && this.setState({ middleName: middle_name })
    rank !== null && this.setState({ position: rank })
    availability_date !== null && this.setState({ dateOfAvailability: availability_date })
    email !== null && this.setState({ email })
    date_of_birth !== null && this.setState({ dateOfBirth: date_of_birth })
    full_phone_number !== null && this.setState({ mobilePhone: full_phone_number })
    place_of_birth !== null && this.setState({ placeOfBirth: place_of_birth })
    nationality !== null && this.setState({ nationality })
   city !== null && this.setState({ city })
    nearest_intl_airport !== null && this.setState({ nearest_intl_airport })
  }

  handleGoBackEditCV1 = async () => {
    this.props.navigation.goBack()
  }

  getCityApiData = async () => {
    const token = await getStorageData("authToken")
    this.getCityDataApiCallId = await this.getCVDataApiCall({
      method: "GET",
      endPoint: `get_city_for_cv?location=${this.state.cityText}&only_city=true`,
      token: token
    });
  }

  CityDataSuccessResponce = async (responseJson: any) => {
    console.log(responseJson, "CityDataSuccessResponce????")
    const cityList = responseJson?.locations
    const cityListObjects = cityList.map((city: any) => ({ name: city, value: city }));
    this.setState({ cityList: cityListObjects })

  }

  /* istanbul ignore next */
  handleSaveEditCV1Storage = async (field: any, data: any) => {
    const editCV1Data1 = await getStorageData("CVData",true)
    if (editCV1Data1?.data) {
      editCV1Data1.data.data.attributes[field] = data
    }
    await setStorageData("CVData", JSON.stringify(editCV1Data1))
  }

  airportListEditCVSuccessCallBack = (responseJson: any) => {
    if (responseJson.airports) {
      const airportData = responseJson.airports;
      const airportListData = airportData.map((item: any) => ({ value: item, name: item }));
      this.setState({ airportList: airportListData })
    }
  }

  airportListEditCVFailureCallBack = (error: any) => {
    console.log("ERROR air port", error);
  }


  /* istanbul ignore next */
  getAirPortListEditCVApi = async () => {
    const token = await getStorageData("authToken")
    this.getAirPortListEditCVApiCallId = await this.getCVDataApiCall({
      method: "GET",
      endPoint: `airport_list?token=${token}`,
      token: token
    });
  }

  handleErrorEditCVAPI = (apiId: any, response: any) => {
    if (apiId === this.getCityDataApiCallId) {
      console.log(response, "getCityDataApiCallId.error")
    }
    if (apiId === this.getAirPortListEditCVApiCallId) {
      this.airportListEditCVFailureCallBack(response)
    }
  }

  saveStorageEditCV1Failure = (error: any) => {
    console.log("ERROR Save storage edit cv1", error);
  }
  // Customizable Area End
}