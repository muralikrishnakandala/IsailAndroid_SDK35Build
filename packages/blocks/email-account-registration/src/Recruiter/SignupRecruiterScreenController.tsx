import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";


// Customizable Area Start
import messaging from "@react-native-firebase/messaging";
import { Alert } from "react-native";
import {
  getStorageData,
  removeStorageData,
  setStorageData,
} from "../../../../framework/src/Utilities";
interface Data {
  data: Subscription[];
}
interface Subscription {
  id: string;
  type: string;
  attributes: {
    name: string;
    price: string;
    description: {
      [key: string]: string;
    };
    valid_for: number;
    advertisement_type: boolean;
    max_advertisements: number | null;
    active: boolean;
    for_recruiter: boolean;
    expired: string | null;
    image_link: string | null;
    subscribed: boolean;
    next_billing_date: string | null;
  };
}
// Customizable Area End
export const configJSON = require("../config")
export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  route: any
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  location: string,
  company: string,
  authToken: string,
  Country: string,
  isValid: boolean,
  isLoading: any;
  deviceTokenRecSign: any;
  countryList: any[];
  countrySearch: string;
  subscriptionId:number;
  subscriptionPrice:string;
  planName:string;
  isRecruiter:boolean;
  orderId: string;
  OfflineLoader:boolean;
  subscriptions: Data,
  activeSlide: any,
  token:string;
  // Customizable Area End
}
interface SS {
  id: any;
  // Customizable Area Start

  // Customizable Area End
}

export default class SignupRecruiterScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  signupRecruiterApiCall: any;
  confirmRecruiterAccountApiCallId: any;
  deviceTokenRecSignApiCallId: any;
  OfflinePaymentApiCallId:string="";
  getCountryListApiCallId: any;
  apiDeleteRecruiterAccountUpdate:string="";
  getSubscriptionApiCallId: string = "";
  CreateOrderApiCallId: string = "";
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
      timeout: 3000,
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      location: "",
      company: "",
      authToken: "",
      Country: "",
      isValid: true,
      isLoading: false,
      deviceTokenRecSign: '',
      countryList: [
        { name: 'Afghanistan', code: 'Afghanistan' },
        { name: 'Åland Islands', code: 'Åland Islands' },
        { name: 'Albania', code: 'Albania' },
        { name: 'Algeria', code: 'Algeria' },
        { name: 'American Samoa', code: 'American Samoa' },
        { name: 'AndorrA', code: 'AndorrA' },
        { name: 'Angola', code: 'Angola' },
        { name: 'Anguilla', code: 'Anguilla' },
        { name: 'Antarctica', code: 'Antarctica' },
        { name: 'Antigua and Barbuda', code: 'Antigua and Barbuda' },
        { name: 'Argentina', code: 'Argentina' },
        { name: 'Armenia', code: 'Armenia' },
        { name: 'Aruba', code: 'Aruba' },
        { name: 'Australia', code: 'Australia' },
        { name: 'Austria', code: 'Austria' },
        { name: 'Azerbaijan', code: 'Azerbaijan' },
        { name: 'Bahamas', code: 'Bahamas' },
        { name: 'Bahrain', code: 'Bahrain' },
        { name: 'Bangladesh', code: 'Bangladesh' },
        { name: 'Barbados', code: 'Barbados' },
        { name: 'Belarus', code: 'Belarus' },
        { name: 'Belgium', code: 'Belgium' },
        { name: 'Belize', code: 'Belize' },
        { name: 'Benin', code: 'Benin' },
        { name: 'Bermuda', code: 'Bermuda' },
        { name: 'Bhutan', code: 'Bhutan' },
        { name: 'Bolivia', code: 'Bolivia' },
        { name: 'Bosnia and Herzegovina', code: 'Bosnia and Herzegovina' },
        { name: 'Botswana', code: 'Botswana' },
        { name: 'Bouvet Island', code: 'Bouvet Island' },
        { name: 'Brazil', code: 'Brazil' },
        { name: 'British Indian Ocean Territory', code: 'British Indian Ocean Territory' },
        { name: 'Brunei Darussalam', code: 'Brunei DarussalamBN' },
        { name: 'Bulgaria', code: 'Bulgaria' },
        { name: 'Burkina Faso', code: 'Burkina Faso' },
        { name: 'Burundi', code: 'Burundi' },
        { name: 'Cambodia', code: 'Cambodia' },
        { name: 'Cameroon', code: 'Cameroon' },
        { name: 'Canada', code: 'Canada' },
        { name: 'Cape Verde', code: 'Cape Verde' },
        { name: 'Cayman Islands', code: 'Cayman Islands' },
        { name: 'Central African Republic', code: 'Central African Republic' },
        { name: 'Chad', code: 'Chad' },
        { name: 'Chile', code: 'Chile' },
        { name: 'China', code: 'China' },
        { name: 'Christmas Island', code: 'Christmas Island' },
        { name: 'Cocos (Keeling) Islands', code: 'Cocos (Keeling) Islands' },
        { name: 'Colombia', code: 'Colombia' },
        { name: 'Comoros', code: 'Comoros' },
        { name: 'Congo', code: 'Congo' },
        { name: 'Congo, The Democratic Republic of the', code: 'Congo, The Democratic Republic of the' },
        { name: 'Cook Islands', code: 'Cook Islands' },
        { name: 'Costa Rica', code: 'Costa Rica' },
        { name: 'Cote D\'Ivoire', code: 'Cote D\'Ivoire' },
        { name: 'Croatia', code: 'Croatia' },
        { name: 'Cuba', code: 'Cuba' },
        { name: 'Cyprus', code: 'Cyprus' },
        { name: 'Czech Republic', code: 'Czech Republic' },
        { name: 'Denmark', code: 'Denmark' },
        { name: 'Djibouti', code: 'Djibouti' },
        { name: 'Dominica', code: 'Dominica' },
        { name: 'Dominican Republic', code: 'Dominican Republic' },
        { name: 'Ecuador', code: 'Ecuador' },
        { name: 'Egypt', code: 'Egypt' },
        { name: 'El Salvador', code: 'El Salvador' },
        { name: 'Equatorial Guinea', code: 'Equatorial Guinea' },
        { name: 'Eritrea', code: 'Eritrea' },
        { name: 'Estonia', code: 'Estonia' },
        { name: 'Ethiopia', code: 'Ethiopia' },
        { name: 'Falkland Islands (Malvinas)', code: 'Falkland Islands (Malvinas)' },
        { name: 'Faroe Islands', code: 'Faroe Islands' },
        { name: 'Fiji', code: 'Fiji' },
        { name: 'Finland', code: 'Finland' },
        { name: 'France', code: 'France' },
        { name: 'French Guiana', code: 'French Guiana' },
        { name: 'French Polynesia', code: 'French Polynesia' },
        { name: 'French Southern Territories', code: 'French Southern Territories' },
        { name: 'Gabon', code: 'Gabon' },
        { name: 'Gambia', code: 'Gambia' },
        { name: 'Georgia', code: 'Georgia' },
        { name: 'Germany', code: 'Germany' },
        { name: 'Ghana', code: 'Ghana' },
        { name: 'Gibraltar', code: 'Gibraltar' },
        { name: 'Greece', code: 'Greece' },
        { name: 'Greenland', code: 'Greenland' },
        { name: 'Grenada', code: 'Grenada' },
        { name: 'Guadeloupe', code: 'Guadeloupe' },
        { name: 'Guam', code: 'Guam' },
        { name: 'Guatemala', code: 'Guatemala' },
        { name: 'Guernsey', code: 'Guernsey' },
        { name: 'Guinea', code: 'Guinea' },
        { name: 'Guinea-Bissau', code: 'Guinea-Bissau' },
        { name: 'Guyana', code: 'Guyana' },
        { name: 'Haiti', code: 'Haiti' },
        { name: 'Heard Island and Mcdonald Islands', code: 'Heard Island and Mcdonald Islands' },
        { name: 'Holy See (Vatican City State)', code: 'Holy See (Vatican City State)' },
        { name: 'Honduras', code: 'Honduras' },
        { name: 'Hong Kong', code: 'Hong Kong' },
        { name: 'Hungary', code: 'Hungary' },
        { name: 'Iceland', code: 'Iceland' },
        { name: 'India', code: 'India' },
        { name: 'Indonesia', code: 'Indonesia' },
        { name: 'Iran, Islamic Republic Of', code: 'Iran, Islamic Republic Of' },
        { name: 'Iraq', code: 'Iraq' },
        { name: 'Ireland', code: 'Ireland' },
        { name: 'Isle of Man', code: 'Isle of Man' },
        { name: 'Israel', code: 'Israel' },
        { name: 'Italy', code: 'Italy' },
        { name: 'Jamaica', code: 'Jamaica' },
        { name: 'Japan', code: 'Japan' },
        { name: 'Jersey', code: 'Jersey' },
        { name: 'Jordan', code: 'Jordan' },
        { name: 'Kazakhstan', code: 'Kazakhstan' },
        { name: 'Kenya', code: 'Kenya' },
        { name: 'Kiribati', code: 'Kiribati' },
        { name: 'Korea, Democratic People\'S Republic of', code: 'Korea, Democratic People\'S Republic of' },
        { name: 'Korea, Republic of', code: 'Korea, Republic of' },
        { name: 'Kuwait', code: 'Kuwait' },
        { name: 'Kyrgyzstan', code: 'Kyrgyzstan' },
        { name: 'Lao People\'S Democratic Republic', code: 'Lao People\'S Democratic Republic' },
        { name: 'Latvia', code: 'Latvia' },
        { name: 'Lebanon', code: 'Lebanon' },
        { name: 'Lesotho', code: 'Lesotho' },
        { name: 'Liberia', code: 'Liberia' },
        { name: 'Libyan Arab Jamahiriya', code: 'Libyan Arab Jamahiriya' },
        { name: 'Liechtenstein', code: 'Liechtenstein' },
        { name: 'Lithuania', code: 'Lithuania' },
        { name: 'Luxembourg', code: 'Luxembourg' },
        { name: 'Macao', code: 'Macao' },
        { name: 'Macedonia, The Former Yugoslav Republic of', code: 'Macedonia, The Former Yugoslav Republic of' },
        { name: 'Madagascar', code: 'Madagascar' },
        { name: 'Malawi', code: 'Malawi' },
        { name: 'Malaysia', code: 'Malaysia' },
        { name: 'Maldives', code: 'Maldives' },
        { name: 'Mali', code: 'Mali' },
        { name: 'Malta', code: 'Malta' },
        { name: 'Marshall Islands', code: 'Marshall Islands' },
        { name: 'Martinique', code: 'Martinique' },
        { name: 'Mauritania', code: 'Mauritania' },
        { name: 'Mauritius', code: 'Mauritius' },
        { name: 'Mayotte', code: 'Mayotte' },
        { name: 'Mexico', code: 'Mexico' },
        { name: 'Micronesia, Federated States of', code: 'Micronesia, Federated States of' },
        { name: 'Moldova, Republic of', code: 'Moldova, Republic of' },
        { name: 'Monaco', code: 'Monaco' },
        { name: 'Mongolia', code: 'Mongolia' },
        { name: 'Montserrat', code: 'Montserrat' },
        { name: 'Morocco', code: 'Morocco' },
        { name: 'Mozambique', code: 'Mozambique' },
        { name: 'Myanmar', code: 'Myanmar' },
        { name: 'Namibia', code: 'Namibia' },
        { name: 'Nauru', code: 'Nauru' },
        { name: 'Nepal', code: 'Nepal' },
        { name: 'Netherlands', code: 'Netherlands' },
        { name: 'Netherlands Antilles', code: 'Netherlands Antilles' },
        { name: 'New Caledonia', code: 'New Caledonia' },
        { name: 'New Zealand', code: 'New Zealand' },
        { name: 'Nicaragua', code: 'Nicaragua' },
        { name: 'Niger', code: 'Niger' },
        { name: 'Nigeria', code: 'Nigeria' },
        { name: 'Niue', code: 'Niue' },
        { name: 'Norfolk Island', code: 'Norfolk Island' },
        { name: 'Northern Mariana Islands', code: 'Northern Mariana Islands' },
        { name: 'Norway', code: 'Norway' },
        { name: 'Oman', code: 'Oman' },
        { name: 'Pakistan', code: 'Pakistan' },
        { name: 'Palau', code: 'Palau' },
        { name: 'Palestinian Territory, Occupied', code: 'Palestinian Territory, Occupied' },
        { name: 'Panama', code: 'Panama' },
        { name: 'Papua New Guinea', code: 'Papua New Guinea' },
        { name: 'Paraguay', code: 'PYParaguay' },
        { name: 'Peru', code: 'Peru' },
        { name: 'Philippines', code: 'Philippines' },
        { name: 'Pitcairn', code: 'Pitcairn' },
        { name: 'Poland', code: 'Poland' },
        { name: 'Portugal', code: 'Portugal' },
        { name: 'Puerto Rico', code: 'Puerto Rico' },
        { name: 'Qatar', code: 'Qatar' },
        { name: 'Reunion', code: 'Reunion' },
        { name: 'Romania', code: 'Romania' },
        { name: 'Russian Federation', code: 'Russian Federation' },
        { name: 'RWANDA', code: 'RWANDA' },
        { name: 'Saint Helena', code: 'Saint Helena' },
        { name: 'Saint Kitts and Nevis', code: 'Saint Kitts and Nevis' },
        { name: 'Saint Lucia', code: 'Saint Lucia' },
        { name: 'Saint Pierre and Miquelon', code: 'Saint Pierre and Miquelon' },
        { name: 'Saint Vincent and the Grenadines', code: 'Saint Vincent and the Grenadines' },
        { name: 'Samoa', code: 'Samoa' },
        { name: 'San Marino', code: 'San Marino' },
        { name: 'Sao Tome and Principe', code: 'Sao Tome and Principe' },
        { name: 'Saudi Arabia', code: 'Saudi Arabia' },
        { name: 'Senegal', code: 'Senegal' },
        { name: 'Serbia and Montenegro', code: 'Serbia and Montenegro' },
        { name: 'Seychelles', code: 'Seychelles' },
        { name: 'Sierra Leone', code: 'Sierra Leone' },
        { name: 'Singapore', code: 'Singapore' },
        { name: 'Slovakia', code: 'Slovakia' },
        { name: 'Slovenia', code: 'Slovenia' },
        { name: 'Solomon Islands', code: 'Solomon Islands' },
        { name: 'Somalia', code: 'Somalia' },
        { name: 'South Africa', code: 'South Africa' },
        { name: 'South Georgia and the South Sandwich Islands', code: 'South Georgia and the South Sandwich Islands' },
        { name: 'Spain', code: 'Spain' },
        { name: 'Sri Lanka', code: 'Sri Lanka' },
        { name: 'Sudan', code: 'Sudan' },
        { name: 'Suriname', code: 'Suriname' },
        { name: 'Svalbard and Jan Mayen', code: 'Svalbard and Jan Mayen' },
        { name: 'Swaziland', code: 'Swaziland' },
        { name: 'Sweden', code: 'Sweden' },
        { name: 'Switzerland', code: 'Switzerland' },
        { name: 'Syrian Arab Republic', code: 'Syrian Arab Republic' },
        { name: 'Taiwan, Province of China', code: 'Taiwan, Province of China' },
        { name: 'Tajikistan', code: 'Tajikistan' },
        { name: 'Tanzania, United Republic of', code: 'Tanzania, United Republic of' },
        { name: 'Thailand', code: 'Thailand' },
        { name: 'Timor-Leste', code: 'Timor-Leste' },
        { name: 'Togo', code: 'Togo' },
        { name: 'Tokelau', code: 'Tokelau' },
        { name: 'Tonga', code: 'Tonga' },
        { name: 'Trinidad and Tobago', code: 'Trinidad and Tobago' },
        { name: 'Tunisia', code: 'Tunisia' },
        { name: 'Turkey', code: 'Turkey' },
        { name: 'Turkmenistan', code: 'Turkmenistan' },
        { name: 'Turks and Caicos Islands', code: 'Turks and Caicos Islands' },
        { name: 'Tuvalu', code: 'Tuvalu' },
        { name: 'Uganda', code: 'Uganda' },
        { name: 'Ukraine', code: 'Ukraine' },
        { name: 'United Arab Emirates', code: 'United Arab Emirates' },
        { name: 'United Kingdom', code: 'United Kingdom' },
        { name: 'United States', code: 'United States' },
        { name: 'United States Minor Outlying Islands', code: 'United States Minor Outlying Islands' },
        { name: 'Uruguay', code: 'Uruguay' },
        { name: 'Uzbekistan', code: 'Uzbekistan' },
        { name: 'Vanuatu', code: 'Vanuatu' },
        { name: 'Venezuela', code: 'Venezuela' },
        { name: 'Viet Nam', code: 'Viet Nam' },
        { name: 'Virgin Islands, British', code: 'Virgin Islands, British' },
        { name: 'Virgin Islands, U.S.', code: 'Virgin Islands, U.S.' },
        { name: 'Wallis and Futuna', code: 'Wallis and Futuna' },
        { name: 'Western Sahara', code: 'Western Sahara' },
        { name: 'Yemen', code: 'Yemen' },
        { name: 'Zambia', code: 'Zambia' },
        { name: 'Zimbabwe', code: 'Zimbabwe' }
      ],
      countrySearch: "",
      subscriptionId:0,
      planName:"",
      subscriptions: {
        data: [
          {
            id: "",
            type: "",
            attributes: {
              name: "",
              price: "",
              description: {
                1: ""
              },
              valid_for: 12,
              advertisement_type: false,
              max_advertisements: null,
              active: true,
              for_recruiter: false,
              expired: null,
              image_link: null,
              subscribed: false,
              next_billing_date: null
            }
          }
        ]
      },
      subscriptionPrice:"",
      OfflineLoader:false,
      isRecruiter:false,
      orderId:"",
      activeSlide: 0,
      token:"",
      // Customizable Area End
    };

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  /*istanbul ignore next*/
  async componentDidMount() {
    // Customizable Area Start
    const authToken = await getStorageData("authToken");
    const userEmail = await getStorageData("userEmail");
    this.setState({ authToken: authToken ?? "", email: userEmail ?? "" })
    this.requestUserPermission();
    this.notificationListner();
    this.getSubscriptionsApi()
    await setStorageData("screenName", "SignupRecruiterScreen");
    // Customizable Area End
  }
  // Customizable Area Start
  //================== API Function Call ==================
  getSubscriptionsApi = async () => {
    const token = await getStorageData("authToken");
    this.setState({ isLoading: true })
    this.getSubscriptionApiCallId = await this.apiCall({
      method: "GET",
      endPoint: `subscriptions?token=${token}`,
      token: token
    });
  }
  getSubscriptionsSuccessCallBack = async (responseJson: Data) => {
    await setStorageData("subscriptionId", responseJson.data[this.state.activeSlide].id);
    await setStorageData("subscriptionPrice", responseJson.data[this.state.activeSlide].attributes.price);
    await setStorageData("planName", responseJson.data[this.state.activeSlide].attributes.name,);
    this.setState({ subscriptions: { data: responseJson.data }, isLoading: false });
  }

  getSubscriptionsFailCallBack = async (responseJson: any) => {
    this.setState({ isLoading: false })
  }
  /*istanbul ignore next*/
  apiCall = async (data: any) => {
    const { contentType, method, endPoint, body, type } = data;
    let header;
    if (type == "formData") {
      header = {
        "Content-Type": contentType,
      };
    }
    else {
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
      getName(MessageEnum.RestAPIRequestMethodMessage),
      method
    );
    requestMessage.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endPoint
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
  /*istanbul ignore next*/
  async receive(from: string, message: Message) {
    // Customizable Area Start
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
      if(this.apiDeleteRecruiterAccountUpdate===apiRequestCallId){
        this.handleDeleteRecruiter(message)
      }

      if (responseJson && !responseJson.errors) {
        this.responseSucessCall(apiRequestCallId, responseJson)
      } else if (responseJson && responseJson.errors) {
        this.responseErrorsCell(apiRequestCallId, responseJson)
      }
      else {
        this.parseApiCatchErrorResponse(errorReponse);
      }
    }
    // Customizable Area End
  }
  createProfileSuccessCallBack = async (responseJson: any) => {
    this.confirmAccountApi()
    this.setState({isLoading: false})
    this.deviceTokenRecSignApiFunction();
  };

  /*istanbul ignore next*/
  createProfileFailureCallBack = (error: any) => {
    this.setState({ isLoading: false })
    if (error.errors?.[0]?.[0]) {
      Alert.alert("iSail", error.errors?.[0]?.[0])
    }
    if (error?.errors[0]?.account) {
      Alert.alert(error?.errors[0]?.account)
    }
  };

  confirmAccountSuccessCallBack = async (responseJson: any) => {
    await removeStorageData("screenName")
    this.setState({ isLoading: false})
    const subscriptionId = await getStorageData("subscriptionId");
    const subscriptionPrice = await getStorageData("subscriptionPrice");
   this.ApiToCreateOrders(subscriptionId,subscriptionPrice)
  }
  ApiToCreateOrders = async (subscriptionId:number,subscriptionPrice:string,) => {
    const token = await getStorageData("authToken");
    const header = {
      "Content-Type": "application/json",
      token: token,
    };

    const requestMessageCreate = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.CreateOrderApiCallId = requestMessageCreate.messageId;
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

  CreateOrderSuccessApiCallBack = async (responseJson: any) => {
    const subscriptionId = await getStorageData("subscriptionId");
    const planName = await getStorageData("planName");
    if (responseJson.data) {
      const orderId = responseJson?.data?.order?.data?.id
      this.offlinePaymentApi(subscriptionId,orderId,planName) 
    } 
    else {
      Alert.alert(responseJson?.error)
    }
  }
  CreateOrderFailureApiCallBack = async (errorResponse: any) => {
    Alert.alert("Order Failed")
  }
  offlinePaymentApi = async (subscriptionId:number,orderId:string,planName:string) => {
    this.setState({ OfflineLoader: true })
    const header = {
      "Content-Type": "application/json",
      token: this.state.authToken,
    };

    const requestMessageOffline = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.OfflinePaymentApiCallId = requestMessageOffline.messageId;
    requestMessageOffline.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `offline_payment_request?order_management_order_id=${orderId}&subscription_id=${subscriptionId}&plan_type=signup`
    );
    requestMessageOffline.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessageOffline.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "POST"
    );

    runEngine.sendMessage(requestMessageOffline.id, requestMessageOffline);

  }

  OfflinePaymentSuccessCallApiBack = async (responseJson: any) => {
    Alert.alert('', "Your account has been sent for verification. iSail team will contact you soon.", [
      { text: 'Ok', 
       onPress: () => this.props.navigation.navigate("LoginScreen")
     },
    ]);
    this.setState({ OfflineLoader: false })
  }

  OfflinePaymentFailureCallApiBack = async (responseJson: any) => {
    Alert.alert('', "Offline payment Failed", [
      { text: 'Ok', 
       onPress: () => this.props.navigation.navigate("LoginScreen")
     },
    ]);
    this.setState({ OfflineLoader: false })
  }

  confirmAccountFailureCallBack = (error: any) => {
    this.setState({ isLoading: false })
  }
  /*istanbul ignore next*/
  apiRecruiterSignUptFunction = async () => {
    if (this.state.firstName === '') {
      alert("Please enter your first name")
      return;
    }
    if (this.state.lastName === '') {
      alert("Please enter your last name")
      return;
    }
    if (this.state.email === '') {
      alert("Please enter valid email ID")
      return;
    }
    if (this.state.company === '') {
      alert("Please enter Company Name")
      return;
    }
    if (this.state.Country === '') {
      alert("Please enter your location/Country")
      return;
    }
    if (this.state.phone === "") {
      alert("Please enter phone number")
      return;
    }
    else {
      this.setState({ isLoading: true })
      let formData = new FormData()
      formData.append("account_data[attributes][first_name]", this.state.firstName);
      formData.append("account_data[attributes][last_name]", this.state.lastName);
      formData.append("data[attributes][email]", this.state.email);
      formData.append("data[attributes][company_name]", this.state.company);
      formData.append("data[attributes][country]", this.state.Country);
      formData.append("account_data[attributes][full_phone_number]", this.state.phone);

      this.signupRecruiterApiCall = await this.apiCall({
        contentType: "multipart/form-data",
        method: "POST",
        endPoint: `profile_bios?token=${this.state.authToken}`,
        body: formData,
        type: "formData"
      });
    }
  }

  confirmAccountApi = async () => {
    this.confirmRecruiterAccountApiCallId = await this.apiCall({
      contentType: "application/json",
      method: "GET",
      endPoint: `email_confirmation?token=${this.state.authToken}`,
    })
  }

  responseSucessCall = async (apiRequestCallId: any, responseJson: any) => {
    if (apiRequestCallId === this.signupRecruiterApiCall) {
      this.createProfileSuccessCallBack(responseJson);
    }
    if (apiRequestCallId === this.confirmRecruiterAccountApiCallId) {
      this.confirmAccountSuccessCallBack(responseJson);
    } 
    if (apiRequestCallId === this.getSubscriptionApiCallId) {
      this.getSubscriptionsSuccessCallBack(responseJson);
    }
    if (apiRequestCallId === this.OfflinePaymentApiCallId) {
      this.OfflinePaymentSuccessCallApiBack(responseJson);
    }
    if (apiRequestCallId === this.CreateOrderApiCallId) {
      this.CreateOrderSuccessApiCallBack(responseJson);
    }
  }

  responseErrorsCell = async (apiRequestCallId: any, responseJson: any) => {
    if (apiRequestCallId === this.signupRecruiterApiCall) {
      this.createProfileFailureCallBack(responseJson);
    }

    if (apiRequestCallId === this.confirmRecruiterAccountApiCallId) {
      this.confirmAccountFailureCallBack(responseJson);
    }
    if (apiRequestCallId === this.OfflinePaymentApiCallId) {
      this.OfflinePaymentFailureCallApiBack(responseJson);
    }
    if (apiRequestCallId === this.CreateOrderApiCallId) {
      this.CreateOrderFailureApiCallBack(responseJson);
    }
    if (apiRequestCallId === this.getSubscriptionApiCallId) {
      this.getSubscriptionsFailCallBack(responseJson);
    }
  }
  // Customizable Area Start
  /* istanbul ignore next */
  requestUserPermission = async () => {
    const authStatus = await messaging().requestPermission();
    console.log("authstatus=========>",authStatus)
    const enabled =
      authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
      authStatus === messaging.AuthorizationStatus.PROVISIONAL;

    if (enabled) {
      this.getFCMTokenSignUpRecruiter();
    }
  }

  loginbtn = async () => {
    this.removeAccountRecruiter()
  }

  /* istanbul ignore next */
  notificationListner = () => {
    messaging().onNotificationOpenedApp(remoteMessage => {
      console.log(
        'Notification caused app to open from background state of SignUp Recruiter:',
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

  handleRecuiterPhoneNumberChange = (text: string) => {
    this.setState({ phone: text, });
  };

  deviceTokenRecSignApiFunction = async () => {
    this.deviceTokenRecSignApiCallId = await this.apiCall({
      contentType: "application/json",
      method: "POST",
      endPoint: `save_device_token?device_id=${this.state.deviceTokenRecSign}`,
      token: this.state.authToken
    });
  }

  /* istanbul ignore next */
  getFCMTokenSignUpRecruiter = async () => {
    try {
      await messaging().registerDeviceForRemoteMessages();
      const token = await messaging().getToken();
      console.log("FCM Token of SignUp Recruiter:=======>", token);
      if (token) {
        const deviceTokenRecSign = token
        this.setState({ deviceTokenRecSign: deviceTokenRecSign })
      } 
    } catch (error) {
      console.error("Error getting FCM token of SignUp Recruiter:", error);
    }
  };

 

  /* istanbul ignore next */
  openAlertRec = () => {
    Alert.alert('Your signup process is Incomplete', "Do you want to delete the credential of signup which you filled on first Step ?", [
      {
        text: 'No', 
        style: 'cancel',
      },
      { text: 'Yes', onPress: () => this.loginbtn() },
    ]);
  }

  removeAccountRecruiter=()=>{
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
     this.apiDeleteRecruiterAccountUpdate = requestMessage.messageId;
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
    handleDeleteRecruiter=async(message:Message)=>{
      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if(responseJson){
        await removeStorageData("authToken");
        await removeStorageData("userEmail");
        await removeStorageData("userId");
        await removeStorageData("screenName");
        const message = new Message(getName(MessageEnum.NavigationMessage));
        message.addData(getName(MessageEnum.NavigationTargetMessage), "LoginScreen");
        message.addData(getName(MessageEnum.NavigationPropsMessage), this.props);
        this.send(message);
      }else{
        this.showAlert("alert","something went wrong please try again")
      }
    }
  // Customizable Area End
}