//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

// Customizable Area Start
import StorageProvider from "../../../../framework/src/StorageProvider";
import { getStorageData, removeStorageData, setStorageData } from "../../../../framework/src/Utilities";
import { Alert } from "react-native";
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
  height: string,
  weight: string,
  bloodGroup: string,
  sex: any,
  boilerSuitSize: string,
  colorOfEyes: string,
  colorOfHair: string,
  cvId: any,
  editLoading: boolean;
  OfflineLoader:boolean;
  authToken: string,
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
  _unsubscribeEditCV7: any;
  updateProfileApiCallId: any;
  offlinePaymentsCallId:string=""
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      height: "",
      weight: "",
      bloodGroup: "",
      sex:0,
      boilerSuitSize: "",
      colorOfEyes: "",
      colorOfHair: "",
      cvId: null,
      editLoading: false,
      OfflineLoader:false,
      authToken: "",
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
  async receive(from: "", message: Message) {
    // Customizable Area Start
    if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const apiRequestCallId = message.getData(
        getName(MessageEnum.RestAPIResponceDataMessage)
      );

      let responseJson = message.getData(
        getName(MessageEnum.RestAPIResponceSuccessMessage)
      );
      if (responseJson && !responseJson.errors) {
        this.responseSucessCallApi(apiRequestCallId, responseJson)
      }
      else if (responseJson && responseJson.errors) {
        this.responseErrorsCellApi(apiRequestCallId, responseJson)
      }
    }
    // Customizable Area End
  }

  /* istanbul ignore next */
  async handleUpdateProfileResponse(responseJson) {
    const editCV = await getStorageData("editCV")
    const subscriptionId = await getStorageData("subscriptionId");
    const planName = await getStorageData("planName");
    const orderId = await getStorageData("orderId");
    if (responseJson.data) {
      if (editCV) {
        await removeStorageData("editCV")
        this.bottomTabNavigateScreen()
      }
      else {
          this.offlinePayments(subscriptionId,orderId,planName)
      }

    } else if (responseJson.errors) {
      Alert.alert("Error", responseJson.errors[0]);
    }
    this.setState({ editLoading: false })
  }

  async handleUpdateProfileFailure(error) {
    this.setState({ editLoading: false })
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getFormDataEditCV7();
    this._unsubscribeEditCV7 = this.props.navigation.addListener("focus", () => {
      this.getFormDataEditCV7();
    });
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  getFormDataEditCV7 = async () => {
    const preFillPersonalData = await getStorageData("CVData")
    if (preFillPersonalData) {
      this.fillUpPersonalData(JSON.parse(preFillPersonalData))
    }
  }
  /* istanbul ignore next */
  fillUpPersonalData = (preFillPersonalData: any) => {
    const { gender, height, weight, blood_group, boiler_suit_size, eyes_color, hair_color } = preFillPersonalData.data.data.attributes
    height !== null && this.setState({ height: height.toString() })
    weight !== null && this.setState({ weight: weight.toString() })
    blood_group !== null && this.setState({ bloodGroup: blood_group })
    boiler_suit_size !== null && this.setState({ boilerSuitSize: boiler_suit_size })
    gender !== null && this.setState({ sex: gender })
    eyes_color !== null && this.setState({ colorOfEyes: eyes_color })
    hair_color !== null && this.setState({ colorOfHair: hair_color })
    const cvId = preFillPersonalData.data.data.id
    this.setState({ cvId })
  }

  /* istanbul ignore next */
  makeApiCall = async (data: any) => {
    const { contenttype, callMethod, apiEndPoint, httpBody, token } = data;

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
      apiEndPoint
    );
    apiRequestMessage.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      callMethod
    );
    httpBody &&
      apiRequestMessage.addData(
        getName(MessageEnum.RestAPIRequestBodyMessage),
        JSON.stringify(httpBody)
      );
    runEngine.sendMessage(apiRequestMessage.id, apiRequestMessage);
    return apiRequestMessage.messageId;
  };

  /* istanbul ignore next */
  createProfile = async (profileData: any, passPortAndVisaData: any, seamanBookData: any, professionalQualificationData: any, licenseData: any, stcwCoursesData: any, workExperienceData: any) => {
    const token = await StorageProvider.get("authToken");
    /* istanbul ignore next */
    const { height, weight, bloodGroup, sex, boilerSuitSize, colorOfEyes, colorOfHair } = this.state
    /* istanbul ignore next */
    let httpBody = {
      data: {
        attributes: {
          bio: profileData?.bio,
          first_name: profileData?.firstName,
          last_name: profileData?.lastName,
          middle_name: profileData?.middleName,
          email: profileData?.email,
          full_phone_number: profileData?.mobilePhone,
          availability_date: profileData?.dateOfAvailability,
          rank: profileData?.position,
          height: height,
          weight: weight,
          gender: sex,
          blood_group: bloodGroup,
          boiler_suit_size: boilerSuitSize,
          eyes_color: colorOfEyes,
          hair_color: colorOfHair,
          date_of_birth: profileData?.dateOfBirth,
          place_of_birth: profileData?.placeOfBirth,
          nationality: profileData?.nationality,
          city: profileData?.city,
          nearest_intl_airport: profileData?.nearest_intl_airport
        },
        passport_and_visa_detail_attributes: {
          sid: passPortAndVisaData?.sid,
          passport_number: passPortAndVisaData?.passport_number,
          us_visa: passPortAndVisaData?.us_visa,
          expiry_date: passPortAndVisaData?.expiry_date
        },
        seamen_book_numbers_attributes: seamanBookData.map(item => ({
          id: item.id,
          seamen_book_number: item.seamen_book_number,
          place_of_issue: item.place_of_issue,
          issue_date: item.issue_date,
          expiry_date: item.expiry_date,
          _destroy: item.distroy
        })),
        professional_acedemic_qualifications_attributes: professionalQualificationData.map(item => ({
          id: item.id,
          course: item.course,
          institution: item.institution,
          qualification: item.qualification,
          grade: item.grade,
          start_date: item.start_date,
          end_date: item.end_date,
          _destroy: item.distroy
        })),
        licence_certificates_of_competencies_attributes: licenseData.map(item => ({
          issue_authorithy: item.issue_authorithy,
          grade: item.grade,
          number: item.number,
          issue_date: item.issue_date,
          expiry_date: item.expiry_date,
          revalidate_date: item.revalidate_date,
          issue_country: item.issue_country,
          id: item.id,
          _destroy: item.distroy
        })),
        stcw_value_added_courses_attributes: stcwCoursesData.map(item => ({
          id: item.id,
          stcw_course: item.stcw_course,
          certificate_number: item.certificate_number,
          issue_date: item.issue_date,
          expiry_date: item.expiry_date,
          issuing_body: item.issuing_body,
          _destroy: item.distroy
        })),
        work_experiences_attributes: workExperienceData.map(item => ({
          id: item.id,
          company: item.company,
          vessel_name: item.vessel_name,
          vessel_type: item.vessel_type,
          vessel_dwt: item.vessel_dwt,
          vessel_imo: item.vessel_imo,
          vessel_position: item.vessel_position,
          start_date: item.start_date,
          end_date: item.end_date,
          _destroy: item.distroy
        }))
      }
    }
    this.updateProfileApiCallId = await this.makeApiCall({
      contenttype: "application/json",
      callMethod: "PUT",
      apiEndPoint: `cvs/${this.state.cvId}`,
      httpBody: httpBody,
      token
    })
  }

  onNextPress = async () => {
    this.setState({ editLoading: true })
    let profileData = this.props.route.params.profileData
    const passPortAndVisaData = this.props.route.params.passPortAndVisaData
    const seamanBookData = this.props.route.params.seamanBookData
    const professionalQualificationData = this.props.route.params.professionalQualificationData
    const licenseData = this.props.route.params.licenseData
    const stcwCoursesData = this.props.route.params.stcwCoursesData
    const workExperienceData = this.props.route.params.workExperienceData

    this.createProfile(profileData, passPortAndVisaData, seamanBookData, professionalQualificationData, licenseData, stcwCoursesData, workExperienceData)
  }

  offlinePayments = async (subscriptionId:number,orderId:string,planName:string) => {
    const authToken = await getStorageData("authToken");
    this.setState({ OfflineLoader: true })
    const header = {
      "Content-Type": "application/json",
      token:authToken,
    };

    const requestMessageOffline = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.offlinePaymentsCallId = requestMessageOffline.messageId;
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

  offlinePaymentsSuccessCallBack = async (responseJson: any) => {
    Alert.alert('', "Your account has been sent for verification. iSail team will contact you soon.", [
      { text: 'Ok', 
       onPress: () => this.loginPageNavigation()
     },
    ]);
    this.setState({ OfflineLoader: false })
  }

  offlinePaymentsFailureCallBack = async (responseJson: any) => {
    Alert.alert('', "Offline payment Failed", [
      { text: 'Ok', 
       onPress: () => this.loginPageNavigation()
     },
    ]);
    this.setState({ OfflineLoader: false })
  }

  loginPageNavigation =()=>{
    this.props.navigation.navigate("LoginScreen", {type: "oppurtunity"});
  }
  bottomTabNavigateScreen=()=>{
    const message = new Message(getName(MessageEnum.NavigationMessage));
        message.addData(getName(MessageEnum.NavigationTargetMessage), "BottomTabNavigatorScreen");
        message.addData(getName(MessageEnum.NavigationPropsMessage), this.props);
        this.send(message);
  }

  /* istanbul ignore next */
  saveInfoStorage = async (field: any, data: any) => {
    const formEditCV7 = await getStorageData("CVData")
    const formEditCV7Json = JSON.parse(formEditCV7)
    formEditCV7Json.data.data.attributes[field] = data
    await setStorageData("CVData", JSON.stringify(formEditCV7Json))
  }
  responseSucessCallApi = async (apiRequestCallId: any, responseJson: any) => {
     if (apiRequestCallId === this.updateProfileApiCallId) {
          this.handleUpdateProfileResponse(responseJson);
        }
        if (apiRequestCallId === this.offlinePaymentsCallId) {
          this.offlinePaymentsSuccessCallBack(responseJson);
        }
  }
  responseErrorsCellApi = async (apiRequestCallId: any, responseJson: any) => {
    if (apiRequestCallId === this.updateProfileApiCallId) {
          this.handleUpdateProfileFailure(responseJson);
        }
        if (apiRequestCallId === this.offlinePaymentsCallId) {
          this.offlinePaymentsFailureCallBack(responseJson);
        }
 }
  // Customizable Area End
}