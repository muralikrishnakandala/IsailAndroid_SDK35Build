//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import { pick, types } from '@react-native-documents/picker';
import { getStorageData, removeStorageData, setStorageData } from "../../../../framework/src/Utilities";
import ImagePicker from 'react-native-image-crop-picker';
import { Alert, AppState, Platform } from "react-native";
import messaging from "@react-native-firebase/messaging";
import StorageProvider from "../../../../framework/src/StorageProvider";
import RNFS from 'react-native-fs';
interface CertificateFile {
  type: string;
  uri: string;
  name: string;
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
  firstName: string,
  lastName: string,
  email: any,
  phone: string,
  shore: boolean,
  ship: boolean,
  seamanBook: string,
  avilable: boolean,
  notAvailable: boolean,
  linkedin: string,
  salary: string,
  airport: any,
  date: string,
  signup1: boolean,
  signup2: boolean,
  signup: boolean,
  contract: boolean,
  fullTime: boolean,
  onDemond: boolean,
  partTime: boolean,
  authToken: string,
  covidCertificate: string;
  covidCertificateFile: any,
  profile: any,
  profileFile: any,
  passprotCertificate: string,
  passprotCertificateFile: any,
  jobType: string,
  healthCertificate: any,
  healthCertificateFile: any,
  cvCertificate: string,
  cvCertificateFile: any,
  STCWCertificate: Array<CertificateFile>;
  STCWCertificateFile: string;
  trainingCertificate: Array<CertificateFile>;
  trainingCertificateFile: string;
  availability: string,
  isValid: boolean,
  isValidUrl: boolean,
  openDatePicker: boolean,
  dateInputIdentifier: string,
  dateOfAvailability: any,
  isLoading: any,
  airportList: any;
  videoFile: any;
  videoName: string;
  deviceId: any;
  showUpload: boolean;
  currenciesSignup: Array<any>;
  currencySignUp: string;
  noExpinYear: number,
  activeSlide:any
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SignupDetailScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  createProfileApiCallId: any;
  confirmAccountApiCallId: any;
  deviceIdSignUpApiCallId: any;
  airportListApiCallId: any;
  apiDeleteAccountUpdate:string="";
  getSubscriptionApiCall:string="";
  CreateOrderCallId:string="";
  appStateChangeListener:any = ""
  // Customizable Area End
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    this.receive = this.receive.bind(this);
    this.subScribedMessages = [
      getName(MessageEnum.RestAPIResponceMessage),
      getName(MessageEnum.ReciveUserCredentials),
    ];
    // Customizable Area End
    this.state = {
      // Customizable Area Start
      noExpinYear: 0,
      timeout: 3000,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      shore: false,
      ship: false,
      seamanBook: "",
      avilable: false,
      notAvailable: false,
      linkedin: "",
      salary: "",
      airport: null,
      date: "",
      signup1: true,
      signup2: false,
      signup: false,
      contract: false,
      fullTime: false,
      onDemond: false,
      partTime: false,
      authToken: '',
      covidCertificate: '',
      covidCertificateFile: '',
      profile: '',
      profileFile: '',
      passprotCertificate: '',
      passprotCertificateFile: '',
      jobType: '',
      healthCertificate: [],
      healthCertificateFile: '',
      cvCertificate: '',
      cvCertificateFile: '',
      STCWCertificate: [],
      STCWCertificateFile: '',
      trainingCertificate: [],
      trainingCertificateFile: '',
      availability: '',
      isValid: true,
      isValidUrl: false,
      openDatePicker: false,
      dateInputIdentifier: "",
      dateOfAvailability: "",
      isLoading: false,
      airportList: [],
      videoFile: "",
      videoName: "",
      deviceId: "",
      activeSlide:0,
      showUpload: false,
      currencySignUp: '',
      currenciesSignup: [
        { code: 'AED', symbol: 'AED-د.إ' },
        { code: 'AFN', symbol: 'AFN-؋' },
        { code: 'ALL', symbol: 'ALL-L' },
        { code: 'AMD', symbol: 'AMD-֏' },
        { code: 'ANG', symbol: 'ANG-ƒ' },
        { code: 'AOA', symbol: 'AOA-Kz' },
        { code: 'ARS', symbol: 'ARS-$' },
        { code: 'AUD', symbol: 'AUD-A$' },
        { code: 'AWG', symbol: 'AWG-ƒ' },
        { code: 'AZN', symbol: 'AZN-₼' },
        { code: 'BAM', symbol: 'BAM-KM' },
        { code: 'BBD', symbol: 'BBD-$' },
        { code: 'BDT', symbol: 'BDT-৳' },
        { code: 'BGN', symbol: 'BGN-лв' },
        { code: 'BHD', symbol: 'BHD-.د.ب' },
        { code: 'BIF', symbol: 'BIF-FBu' },
        { code: 'BMD', symbol: 'BMD-$' },
        { code: 'BND', symbol: 'BND-$' },
        { code: 'BOB', symbol: 'BOB-Bs.' },
        { code: 'BRL', symbol: 'BRL-R$' },
        { code: 'BSD', symbol: 'BSD-$' },
        { code: 'BTN', symbol: 'BTN-Nu.' },
        { code: 'BWP', symbol: 'BWP-P' },
        { code: 'BYN', symbol: 'BYN-Br' },
        { code: 'BZD', symbol: 'BZD-$' },
        { code: 'CAD', symbol: 'CAD-CA$' },
        { code: 'CDF', symbol: 'CDF-FC' },
        { code: 'CHF', symbol: 'CHF-CHF' },
        { code: 'CLP', symbol: 'CLP-$' },
        { code: 'CNY', symbol: 'CNY-CN¥' },
        { code: 'COP', symbol: 'COP-$' },
        { code: 'CRC', symbol: 'CRC-₡' },
        { code: 'CUP', symbol: 'CUP-₱' },
        { code: 'CVE', symbol: 'CVE-$' },
        { code: 'CZK', symbol: 'CZK-Kč' },
        { code: 'DJF', symbol: 'DJF-Fdj' },
        { code: 'DKK', symbol: 'DKK-kr' },
        { code: 'DOP', symbol: 'DOP-RD$' },
        { code: 'DZD', symbol: 'DZD-دج' },
        { code: 'EGP', symbol: 'EGP-£' },
        { code: 'ERN', symbol: 'ERN-Nfk' },
        { code: 'ETB', symbol: 'ETB-Br' },
        { code: 'EUR', symbol: 'EUR-€' },
        { code: 'FJD', symbol: 'FJD-$' },
        { code: 'FKP', symbol: 'FKP-£' },
        { code: 'FOK', symbol: 'FOK-kr' },
        { code: 'GBP', symbol: 'GBP-£' },
        { code: 'GEL', symbol: 'GEL-₾' },
        { code: 'GGP', symbol: 'GGP-£' },
        { code: 'GHS', symbol: 'GHS-₵' },
        { code: 'GIP', symbol: 'GIP-£' },
        { code: 'GMD', symbol: 'GMD-D' },
        { code: 'GNF', symbol: 'GNF-FG' },
        { code: 'GTQ', symbol: 'GTQ-Q' },
        { code: 'GYD', symbol: 'GYD-$' },
        { code: 'HKD', symbol: 'HKD-HK$' },
        { code: 'HNL', symbol: 'HNL-L' },
        { code: 'HRK', symbol: 'HRK-kn' },
        { code: 'HTG', symbol: 'HTG-G' },
        { code: 'HUF', symbol: 'HUF-Ft' },
        { code: 'IDR', symbol: 'IDR-Rp' },
        { code: 'ILS', symbol: 'ILS-₪' },
        { code: 'IMP', symbol: 'IMP-£' },
        { code: 'INR', symbol: 'INR-₹' },
        { code: 'IQD', symbol: 'IQD-ع.د' },
        { code: 'IRR', symbol: 'IRR-﷼' },
        { code: 'ISK', symbol: 'ISK-kr' },
        { code: 'JEP', symbol: 'JEP-£' },
        { code: 'JMD', symbol: 'JMD-$' },
        { code: 'JOD', symbol: 'JOD-د.ا' },
        { code: 'JPY', symbol: 'JPY-¥' },
        { code: 'KES', symbol: 'KES-KSh' },
        { code: 'KGS', symbol: 'KGS-сом' },
        { code: 'KHR', symbol: 'KHR-៛' },
        { code: 'KID', symbol: 'KID-$' },
        { code: 'KMF', symbol: 'KMF-CF' },
        { code: 'KPW', symbol: 'KPW-₩' },
        { code: 'KRW', symbol: 'KRW-₩' },
        { code: 'KWD', symbol: 'KWD-د.ك' },
        { code: 'KYD', symbol: 'KYD-$' },
        { code: 'KZT', symbol: 'KZT-₸' },
        { code: 'LAK', symbol: 'LAK-₭' },
        { code: 'LBP', symbol: 'LBP-ل.ل' },
        { code: 'LKR', symbol: 'LKR-Rs' },
        { code: 'LRD', symbol: 'LRD-$' },
        { code: 'LSL', symbol: 'LSL-L' },
        { code: 'LYD', symbol: 'LYD-ل.د' },
        { code: 'MAD', symbol: 'MAD-د.م.' },
        { code: 'MDL', symbol: 'MDL-L' },
        { code: 'MGA', symbol: 'MGA-Ar' },
        { code: 'MKD', symbol: 'MKD-ден' },
        { code: 'MMK', symbol: 'MMK-Ks' },
        { code: 'MNT', symbol: 'MNT-₮' },
        { code: 'MOP', symbol: 'MOP-P' },
        { code: 'MRU', symbol: 'MRU-UM' },
        { code: 'MRW', symbol: 'MRW-UM' },
        { code: 'MUR', symbol: 'MUR-Rs' },
        { code: 'MVR', symbol: 'MVR-Rf' },
        { code: 'MWK', symbol: 'MWK-MK' },
        { code: 'MXN', symbol: 'MXN-$' },
        { code: 'MYR', symbol: 'MYR-RM' },
        { code: 'MZN', symbol: 'MZN-MT' },
        { code: 'NAD', symbol: 'NAD-$' },
        { code: 'NGN', symbol: 'NGN-₦' },
        { code: 'NIO', symbol: 'NIO-C$' },
        { code: 'NOK', symbol: 'NOK-kr' },
        { code: 'NPR', symbol: 'NPR-Rs' },
        { code: 'NZD', symbol: 'NZD-NZ$' },
        { code: 'OMR', symbol: 'OMR-﷼' },
        { code: 'PAB', symbol: 'PAB-B/.' },
        { code: 'PEN', symbol: 'PEN-S/' },
        { code: 'PGK', symbol: 'PGK-K' },
        { code: 'PHP', symbol: 'PHP-₱' },
        { code: 'PKR', symbol: 'PKR-₨' },
        { code: 'PLN', symbol: 'PLN-zł' },
        { code: 'PYG', symbol: 'PYG-₲' },
        { code: 'QAR', symbol: 'QAR-﷼' },
        { code: 'RON', symbol: 'RON-lei' },
        { code: 'RSD', symbol: 'RSD-дин.' },
        { code: 'RUB', symbol: 'RUB-₽' },
        { code: 'RWF', symbol: 'RWF-RF' },
        { code: 'SAR', symbol: 'SAR-﷼' },
        { code: 'SBD', symbol: 'SBD-$' },
        { code: 'SCR', symbol: 'SCR-Rs' },
        { code: 'SDG', symbol: 'SDG-£' },
        { code: 'SEK', symbol: 'SEK-kr' },
        { code: 'SGD', symbol: 'SGD-S$' },
        { code: 'SHP', symbol: 'SHP-£' },
        { code: 'SLL', symbol: 'SLL-Le' },
        { code: 'SOS', symbol: 'SOS-Sh' },
        { code: 'SRD', symbol: 'SRD-$' },
        { code: 'SSP', symbol: 'SSP-£' },
        { code: 'STN', symbol: 'STN-Db' },
        { code: 'SYP', symbol: 'SYP-£' },
        { code: 'SZL', symbol: 'SZL-L' },
        { code: 'THB', symbol: 'THB-฿' },
        { code: 'TJS', symbol: 'TJS-ЅМ' },
        { code: 'TMT', symbol: 'TMT-m' },
        { code: 'TND', symbol: 'TND-د.ت' },
        { code: 'TOP', symbol: 'TOP-T$' },
        { code: 'TRY', symbol: 'TRY-₺' },
        { code: 'TTD', symbol: 'TTD-TT$' },
        { code: 'TWD', symbol: 'TWD-NT$' },
        { code: 'TZS', symbol: 'TZS-TSh' },
        { code: 'UAH', symbol: 'UAH-₴' },
        { code: 'UGX', symbol: 'UGX-USh' },
        { code: 'USD', symbol: 'USD-$' },
        { code: 'UYU', symbol: 'UYU-$U' },
        { code: 'UZS', symbol: 'UZS-лв' },
        { code: 'VES', symbol: 'VES-Bs.' },
        { code: 'VND', symbol: 'VND-₫' },
        { code: 'VUV', symbol: 'VUV-VT' },
        { code: 'WST', symbol: 'WST-WS$' },
        { code: 'XAF', symbol: 'XAF-FCFA' },
        { code: 'XCD', symbol: 'XCD-$' },
        { code: 'XDR', symbol: 'XDR-SDR' },
        { code: 'XOF', symbol: 'XOF-CFA' },
        { code: 'XPF', symbol: 'XPF-₣' },
        { code: 'YER', symbol: 'YER-﷼' },
        { code: 'ZAR', symbol: 'ZAR-R' },
        { code: 'ZMW', symbol: 'ZMW-ZK' },
        { code: 'ZWL', symbol: 'ZWL-$' },
      ]
      // Customizable Area End
    };
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }
  /* istanbul ignore next */
  async componentDidMount() {
    // Customizable Area Start
    appStateChangeListener = AppState.addEventListener('change', this.handleAppStateChange)
    let authToken = await getStorageData("authToken");
    let userEmail = await getStorageData("userEmail");
    this.setState({ authToken: authToken, email: userEmail })
    this.requestUserPermission();
    this.notificationListner();
     this.saveStorageScreen();
    this.getAirPortListApi();
    this.getSubscriptionsApi()
    // Customizable Area End
  }
  /* istanbul ignore next */
  uploadCovidCer = async () => {
    try {
      const pickerResult = await pick({
        type: [types.pdf],
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
      })
      const covidFile = {
        type: pickerResult[0].type,
        uri: pickerResult[0].uri,
        name: pickerResult[0].name,
      }
      //@ts-ignore
      this.setState({ covidCertificateFile: pickerResult[0].name, covidCertificate: covidFile })
    } catch (e) {
      console.log("error==========", e)
    }
  }

  /* istanbul ignore next */
  uploadPhoto = () => {
    this.setState({ showUpload: true })
  }

  closeUpload = () => {
    this.setState({ showUpload: false })
  }

  /* istanbul ignore next */
  uploadPhotoCamera = () => {
    //@ts-ignore
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
      mediaType: 'photo'
    }).then(image => {
      let filename = Platform.OS == "android" ? image.path.substring(image.path.lastIndexOf('/') + 1) : image.filename
      const ImageFile = {
        type: image.mime,
        uri: Platform.OS === "android" ? image.path : image.uri,
        name: filename,
      }
      //@ts-ignore
      this.setState({ profile: ImageFile, profileFile: filename, showUpload: false })
    }).catch((error: any) => {
    });
  }

  /* istanbul ignore next */
  uploadPhotoGalery = () => {
    //@ts-ignore
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      mediaType: 'photo'
    }).then(imageGallery => {
      let fileGaleryname = Platform.OS == "android" ? imageGallery.path.substring(imageGallery.path.lastIndexOf('/') + 1) : imageGallery.filename
      const ImageFile = {
        type: imageGallery.mime,
        uri: imageGallery.path,
        name: fileGaleryname,
      }
      //@ts-ignore
      this.setState({ profile: ImageFile, profileFile: fileGaleryname, showUpload: false })
    }).catch((error: any) => {
      console.log("ERROR LIB", error)
    });
  }

  /* istanbul ignore next */
  uplodePassportCert = async () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
      mediaType: 'photo'
    }).then(image => {

      let filename = Platform.OS == "android" ? image.path.substring(image.path.lastIndexOf('/') + 1) : image.filename

      const passportFile = {
        type: image.mime,
        uri: image.path,
        name: filename,
      }
      //@ts-ignore
      this.setState({ passprotCertificate: passportFile, passprotCertificateFile: filename }, () => {
      })
    });
  }
  /* istanbul ignore next */
  uploadHealthCert = async () => {
    try {
      const pickerResult = await pick({
        type: [types.pdf],
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
      })
      const healthFile = {
        type: pickerResult[0].type,
        uri: pickerResult[0].uri,
        name: pickerResult[0].name,
      }
      //@ts-ignore
      this.setState(prevState => ({
        healthCertificate: [...prevState.healthCertificate, healthFile,]
      }));
    } catch (e) {
      console.log("error==========", e)
    }
  }
  /* istanbul ignore next */
  deleteItem = (index) => {
    const newData = [...this.state.healthCertificate.slice(0, index), ...this.state.healthCertificate.slice(index + 1)];
    this.setState({ healthCertificate: newData });
  }
  /* istanbul ignore next */
  uploadCVCert = async () => {
    try {
      const pickerResult = await pick({
        type: [types.pdf],
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
      })
      const cvFile = {
        type: pickerResult[0].type,
        uri: pickerResult[0].uri,
        name: pickerResult[0].name,
      }
      //@ts-ignore
      this.setState({ cvCertificate: cvFile, cvCertificateFile: pickerResult[0].name })
    } catch (e) {
      console.log("error==========", e)
    }

  }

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

      let errorReponse = message.getData(
        getName(MessageEnum.RestAPIResponceErrorMessage)
      );
      if (responseJson && !responseJson.errors) {
        this.responseSucessCall(apiRequestCallId, responseJson)
      } else if (responseJson && responseJson.errors) {
        this.responseErrorsCell(apiRequestCallId, responseJson)
      } else {
        this.parseApiCatchErrorResponse(errorReponse);
      }
      if(apiRequestCallId===this.apiDeleteAccountUpdate){
        this.handeleRemoveemail(message)
       }

    }

    // Customizable Area End
  }
  // Customizable Area Start
  getSubscriptionsApi = async () => {
    const token = await getStorageData("authToken");
    this.setState({ isLoading: true })
    this.getSubscriptionApiCall = await this.apiCall({
      method: "GET",
      endPoint: `subscriptions?token=${token}`,
      token: token
    });
  }
  getSubscriptionsSuccessCallBack = async (responseJson: Data) => {
    const subscriptionId=responseJson.data[this.state.activeSlide]?.id;
    const subscriptionPrice=responseJson.data[this.state.activeSlide]?.attributes?.price;
    await setStorageData("subscriptionId", responseJson.data[this.state.activeSlide]?.id);
    await setStorageData("subscriptionPrice", responseJson.data[this.state.activeSlide]?.attributes?.price);
    await setStorageData("planName", responseJson.data[this.state.activeSlide]?.attributes?.name,);
    this.ApiToCreateOrder(subscriptionId,subscriptionPrice)
  }
  getSubscriptionsFailCallBack = async (responseJson: any) => {
    this.setState({ isLoading: false })
  }
  ApiToCreateOrder = async (subscriptionId:number,subscriptionPrice:string) => {
    const token = await getStorageData("authToken");
    
    const header = {
      "Content-Type": "application/json",
      token: token,
    };

    const requestMessageCreate = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );
    this.CreateOrderCallId = requestMessageCreate.messageId;
    requestMessageCreate.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `orders?amount=${subscriptionPrice}&subscription_id=${subscriptionId}`
      
    );
   
    requestMessageCreate.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessageCreate.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "POST"
    );

    runEngine.sendMessage(requestMessageCreate.id, requestMessageCreate);

  }
  CreateOrderSuccessCallBack = async (responseJson: any) => {
    if (responseJson.data) {
      await setStorageData("orderId",responseJson?.data?.order?.data?.id );
    } 
    else {
      Alert.alert("responseJson?.error")
    }
  }
  CreateOrderFailureCallBack = async (errorResponse: any) => {
    Alert.alert("Order Failed")
  }
  handeleRemoveemail=async(message:Message)=>{
    let responseJson = message.getData(
      getName(MessageEnum.RestAPIResponceSuccessMessage)
    );

    if(responseJson){
      await StorageProvider.remove("authToken");
      await StorageProvider.remove("screenName")
      this.props.navigation.replace("LoginScreen", {
        type: "oppurtunity"
      });
    }else{
      this.showAlert("alert","something went wrong please try again")
    }
  }
  /* istanbul ignore next */
  createProfileSuccessCallBack = async (responseJson: any) => {
    this.confirmAccountApi();
    this.setState({ isLoading: false })
    this.deviceIdSignUpFunction()
  };

  /* istanbul ignore next */
  createProfileFailureCallBack = (error: any) => {
    this.setState({ isLoading: false })
    if (error.errors[0].account) {
      Alert.alert("iSail", error.errors[0].account)
    }
    else if (error.errors?.[0]?.[0]) {
      Alert.alert("iSail", error.errors?.[0]?.[0])
    } else if (error.errors[0]) {
      Alert.alert("iSail", error.errors[0])
    } else {
      Alert.alert("iSail", JSON.stringify(error))
    }
  };

  confirmAccountSuccessCallBack = async (responseJson: any) => {
    await removeStorageData("screenName")
    this.setState({ isLoading: false })
    this.props.navigation.navigate("JobSeekerCV")
  }
  confirmAccountFailureCallBack = (error: any) => {
    this.setState({ isLoading: false })
  }
  /* istanbul ignore next */
  apiCall = async (data: any) => {
    const { contentType, method, endPoint, body, type } = data;
    let header;
    if (type == "formData") {
      header = {
        "Content-Type": contentType,
      };
    } else {
      header = {
        "Content-Type": contentType,
        token: this.state.authToken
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
      endPoint
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    body && type != 'formData' ?
      requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(body)
      )

      : requestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        body
      );
    runEngine.sendMessage(requestMessage.id, requestMessage);
    return requestMessage.messageId;
  };
  /* istanbul ignore next */
  continue1 = () => {
    if (this.state.firstName === '') {
      Alert.alert("Please enter first name")
      return;
    }
    if (this.state.lastName === '') {
      Alert.alert("Please enter last name")
      return;
    }
    if (!/^\+\d{1,3}\d{7,14}$/.test(this.state.phone)) {
      Alert.alert("Please enter a valid phone number with country code, e.g. +XXXXXXXXXXXX")
      return;
    }
    else {
      this.setState({ signup1: false, signup2: true })
    }
  }

  /* istanbul ignore next */
  continue2 = () => {
    if (this.state.jobType === '') {
      Alert.alert("Please select job type")
      return;
    }
    if (this.state.profile === '') {
      Alert.alert("Please upload photo")
      return;
    }
    if (this.state.passprotCertificate === '') {
      Alert.alert("Please upload passport certificate")
    }
    else {
      this.setState({ signup2: false, signup: true })
    }
  }
  /* istanbul ignore next */
  signupButton = async () => {
    if (this.state.availability === '') {
      Alert.alert("Please select availability")
      return;
    }
    if (this.state.cvCertificate === '') {
      Alert.alert("Please upload CV certificate")
      return;
    }
    else {
      let formData = new FormData();
      formData.append("account_data[attributes][first_name]", this.state.firstName);
      formData.append("account_data[attributes][last_name]", this.state.lastName);
      formData.append("account_data[attributes][email]", this.state.email);
      formData.append("account_data[attributes][full_phone_number]", this.state.phone);
      this.state.shore === true && formData.append("data[attributes][interested_in][]", "Shore")
      this.state.ship === true && formData.append("data[attributes][interested_in][]", "Ship")
      formData.append("data[attributes][seamen_book_number]", this.state.seamanBook);
      formData.append("data[attributes][covid_19_certificate]", this.state.covidCertificate);
      formData.append("data[attributes][selfie_picture]", this.state.profile as never);
      formData.append("data[attributes][total_work_experience]", this.state.noExpinYear);
      this.state.healthCertificate.forEach((healthFile, index) => {
        formData.append("data[attributes][health_record][]", healthFile as never);
      });
      formData.append("data[attributes][passport_picture]", this.state.passprotCertificate);
      formData.append("data[attributes][linkedin_url]", this.state.linkedin);
      formData.append("data[attributes][open_for]", "Full-Time");
      if (this.state.salary) {
        formData.append("data[attributes][salary_range_usd]", this.state.salary);
      }
      if (this.state.currencySignUp) {
        formData.append("data[attributes][currency]", this.state.currencySignUp);
      }
      formData.append("data[attributes][nearest_intl_airport]", this.state.airport);
      formData.append("data[attributes][available?]", "true");
      formData.append("data[attributes][training_and_certifications?]", "");
      formData.append("data[attributes][unavailable_from]", "12/10/2023");
      formData.append("data[attributes][unavailable_till]", this.state.dateOfAvailability ?? "12/10/2023");
      formData.append("data[attributes][resume]", this.state.cvCertificate);
      this.state.STCWCertificate.forEach((fileData, index) => {
        formData.append("data[attributes][stcw][]", fileData as never);
      });
      this.state.trainingCertificate.forEach((fileData, index) => {
        formData.append("data[attributes][training_and_certificate][]", fileData);
      });
      formData.append("data[attributes][video_cv]", this.state.videoFile);
      this.createProfileApiCallId = await this.apiCall({

        contentType: "multipart/form-data",
        method: "POST",
        endPoint: `profile_bios?token=${this.state.authToken}`,
        body: formData,
        type: "formData"
      });
      this.setState({ isLoading: true })
    }

  }

  /* istanbul ignore next */
  confirmAccountApi = async () => {
    this.setState({ isLoading: true })
    this.confirmAccountApiCallId = await this.apiCall({
      contentType: "application/json",
      method: "GET",
      endPoint: `email_confirmation?token=${this.state.authToken}`,
    })
  }
  /* istanbul ignore next */
  responseSucessCall = async (apiRequestCallId: any, responseJson: any) => {
    if (apiRequestCallId === this.createProfileApiCallId) {
      this.createProfileSuccessCallBack(responseJson);
    }
    if (apiRequestCallId === this.confirmAccountApiCallId) {
      this.confirmAccountSuccessCallBack(responseJson);
    }
    if (apiRequestCallId === this.airportListApiCallId) {
      this.airportListSuccessCallBack(responseJson)
    }
    if (apiRequestCallId === this.getSubscriptionApiCall) {
      this.getSubscriptionsSuccessCallBack(responseJson);
    }
    if (apiRequestCallId === this.CreateOrderCallId) {
      this.CreateOrderSuccessCallBack(responseJson);
    }
  }
  /* istanbul ignore next */
  responseErrorsCell = async (apiRequestCallId: any, responseJson: any) => {
    if (apiRequestCallId === this.createProfileApiCallId) {
      this.createProfileFailureCallBack(responseJson);
    }

    if (apiRequestCallId === this.confirmAccountApiCallId) {
      this.confirmAccountFailureCallBack(responseJson);
    }

    if (apiRequestCallId === this.airportListApiCallId) {
      this.airportListFailureCallBack(responseJson)
    }
    if (apiRequestCallId === this.getSubscriptionApiCall) {
      this.getSubscriptionsFailCallBack(responseJson);
    }
    if (apiRequestCallId === this.CreateOrderCallId) {
      this.CreateOrderFailureCallBack(responseJson);
    }
  }
  /* istanbul ignore next */
  navigateLogin = async () => {
    this.removeAccount()
  }


  /* istanbul ignore next */
  openAlert = () => {
    Alert.alert('Your signup process is Incomplete', "Do you want to delete the credential of signup which you filled on first Step ?", [
      {
        text: 'No',
        style: 'cancel',
      },
      { text: 'Yes', onPress: () => this.navigateLogin() },
    ]);
  }

  availableBtn = () => {
    this.setState({ avilable: true, notAvailable: false, availability: 'Avilabale' })
  }
  notAvailableBtn = () => {
    this.setState({ avilable: false, notAvailable: true, availability: 'Not Avilabale' })
  }

  /* istanbul ignore next */
  btnBack = () => {
    if (this.state.signup2) {
      this.setState({ signup1: true, signup2: false })
    }
    if (this.state.signup) {
      this.setState({ signup2: true, signup: false })
    }
    if (this.state.signup1) {
      this.props.navigation.goBack()
    }
  }

  openBtn = () => {
    this.setState({ contract: true, fullTime: false, partTime: false, onDemond: false, jobType: 'Contract' })
  }

  contract = () => {
    this.setState({ contract: false, fullTime: true, partTime: false, onDemond: false, jobType: 'Full-time' })
  }

  handleLinkedInURLChange = (text: string) => {

    this.setState({ linkedin: text })

  };
  onDemandHandle = () => {
    this.setState({ contract: false, fullTime: false, partTime: false, onDemond: true, jobType: 'On-Demand' })
  }
  partTimeJobHandle = () => {
    this.setState({ contract: false, fullTime: false, partTime: true, onDemond: false, jobType: 'Part-time' })
  }
  handlePhoneNumberChange = (text: string) => {
    this.setState({ phone: text, });
  };
  handleDateChange = (date: any) => {
    const { dateInputIdentifier } = this.state;
    const today = new Date();
    if (date < today) {
      Alert.alert("iSail", "Please choose a date that hasn't passed.");
      this.setState({ openDatePicker: false });
    } else {
      this.setState({ openDatePicker: false });

      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      const dateString = `${year}-${month}-${day}`;

      if (dateInputIdentifier === "availability") {
        this.setState({ dateOfAvailability: dateString });
      }
    }
  }
  getCalendarLimit = () => {
    const { dateInputIdentifier } = this.state;
    let maximumDate: any = null;
    let minimumDate: any = null;

    if (dateInputIdentifier === "availability") {
      minimumDate = new Date();
    }

    return { maximumDate, minimumDate };
  };
  componentWillUnmount() {
     if (this.appStateChangeListener && this.appStateChangeListener.remove) {
  this.appStateChangeListener.remove();
}
    // AppState.removeEventListener('change', this.handleAppStateChange);
  }
  handleAppStateChange = async (nextAppState) => {
    if (nextAppState === 'inactive') {
      await setStorageData("screenName", "OnboardingScreen")
    }
  }

  /* istanbul ignore next */
  saveStorageScreen = async () => {
    await setStorageData("screenName", "OnboardingScreen")
  }

  /* istanbul ignore next */
  uploadVideo = async () => {
    try {
      const videoUpload1 = await ImagePicker.openPicker({
        mediaType: 'video',
        cropping: false,
      });
      const fileSizeInBytes1 = await RNFS.stat(videoUpload1.path).then((stats) => stats.size);
      const fileSizeInMB = fileSizeInBytes1 / (1024 * 1024);

      if (fileSizeInMB > 3) {
        alert('The selected video exceeds the maximum size limit of 3 MB.');
        return;
      }
      let filename = Platform.OS == "android" ? videoUpload1.path.substring(videoUpload1.path.lastIndexOf('/') + 1) : videoUpload1.filename

      const videoFileUpload = {
        type: videoUpload1.mime,
        uri: videoUpload1.path,
        name: filename,
      }
      //@ts-ignore
      this.setState({ videoFile: videoFileUpload, videoName: filename }, () => {
      })
    } catch (error) {
    }
  }
  /* istanbul ignore next */
  requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      this.getFCMToken();
    }
  }

  /* istanbul ignore next */
  notificationListner = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state:',
        remoteMessage.notification,
      );
    });

    messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
        }
      });
    messaging().onMessage(async remoteMessage => {
      console.log("notification on frogroud state.....", remoteMessage)
    })
  }

  /* istanbul ignore next */
  getFCMToken = async () => {
    try {
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      if (token) {
        const deviceId = token
        this.setState({ deviceId: deviceId })
      }
    } catch (error) {
      console.error("Error getting FCM token:", error);
    }
  };


  deviceIdSignUpFunction = async () => {
    this.deviceIdSignUpApiCallId = await this.apiCall({
      contentType: "application/json",
      method: "POST",
      endPoint: `save_device_token?device_id=${this.state.deviceId}`,
      token: this.state.authToken
    });
  }


  handleCurrencySignupChange = (selectedCurrency) => {
    this.setState({ currencySignUp: selectedCurrency })
  };

  getAirPortListApi = async () => {
    this.setState({ isLoading: true })
    this.airportListApiCallId = await this.apiCall({
      contentType: "application/json",
      method: "GET",
      endPoint: `airport_list?token=${this.state.authToken}`,
    })
  }

  airportListSuccessCallBack = async (responseJson: any) => {
    this.setState({ isLoading: false })
    if (responseJson.airports) {
      this.setState({
        airportList: responseJson.airports.map((item) => ({ value: item, name: item }))
      })
    }
  }

  airportListFailureCallBack = (error: any) => {
    this.setState({ isLoading: false })
  }

  uploadSTCWCert = async () => {
    try {
      const pickerResult = await pick({
        type: [types.pdf],
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
      });

      const STCWFile = {
        type: pickerResult[0].type,
        uri: pickerResult[0].uri,
        name: pickerResult[0].name,
      };

      this.setState({ STCWCertificate: [STCWFile], STCWCertificateFile: pickerResult[0].name });
    } catch (e) {
    }
  };

  uploadTrainingCertificates = async () => {
    try {
      const pickerResult = await pick({
        type: [types.pdf],
        presentationStyle: 'fullScreen',
        copyTo: 'cachesDirectory',
      })

      const certificateFiles = {
        type: pickerResult[0].type,
        uri: pickerResult[0].uri,
        name: pickerResult[0].name,
      }
      this.setState(prevState => ({
        trainingCertificate: [...prevState.trainingCertificate, certificateFiles]
      }))
    }
     catch (e) {
    }
  };

  handleNoExpInYear=(text:number|string)=>{
    if(text<99&&text.length<=4){
    this.setState({ noExpinYear: text })
    }else{
     this.showAlert("alert","please enter correct duration")
   }
 }

 removeAccount=()=>{
  const header={
        "Content-Type": "application/json",
         token: this.state.authToken 
   }
   const requestMessage = new Message(
     getName(MessageEnum.RestAPIRequestMessage)
   );
   requestMessage.addData(
     getName(MessageEnum.RestAPIRequestHeaderMessage),
     JSON.stringify(header)
   );
   this.apiDeleteAccountUpdate = requestMessage.messageId;
   requestMessage.addData(
     getName(MessageEnum.RestAPIResponceEndPointMessage),
     `accounts?token=${this.state.authToken}`
   );
   requestMessage.addData(
     getName(MessageEnum.RestAPIRequestMethodMessage),
     'DELETE'
   );
   runEngine.sendMessage(requestMessage.id, requestMessage);
   return requestMessage.messageId;
 
  }

  deleteUploadedtrainingCertificate = (index) => {
    const updatedCertificates = [...this.state.trainingCertificate];
    updatedCertificates.splice(index, 1);
    this.setState({ trainingCertificate: updatedCertificates });
  }
  // Customizable Area End
}