import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import { getStorageData, setStorageData } from "../../../framework/src/Utilities";
import MessageEnum, { getName } from "../../../framework/src/Messages/MessageEnum";
import { Alert } from "react-native";
import { CommonActions } from "@react-navigation/native";
export const configJSON = require("./config");
// Customizable Area End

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
  promoCode: string,
  name: string,
  nameError: boolean;
  cardNumber: string,
  mmyy: string,
  cvv: string,
  cardnumber: string,
  cVV: string,
  cardnumberError: boolean,
  cVVError: boolean,
  isDisabled: boolean,
  isPromoDisabled: boolean,
  errorMessage: string,
  couponError: boolean,
  isPromoApplied: boolean,
  showCoupenLoader: boolean,
  selectedDate: string,
  reducedAmountText: string,
  handleMonthChange: boolean,
  selectedMonthYear: string,
  token: string,
  paymentPickDate: boolean;
  monthApi: string;
  yearAPI: string;
  orderId: string;
  OfflineLoader: boolean;
  paymentStatus: string;
  cardSelectedArray: any;
  promocodeAmount: number;
  promocodeDiscount: string;
  discount_type: string;
  loaderCard: boolean;
  CardClickPayment: boolean;
  cardId: string;
  subscriptionId: string;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class MakePaymentScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  registerSubscriptionApiCallId: string = "registerSubscriptionApiCallId";
  verifyCoupenCallId: string = "verifyCoupenCallId";
  CreateOrderCallId: string = "CreateOrderCallId";
  OfflinePaymentCallId: string = "OfflinePaymentCallId";
  PaymentSuccessSentCallId: string = "PaymentSuccessSentCallId";
  makeCardPaymentCallId: string = "makeCardPaymentCallId";

  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      loaderCard: false,
      discount_type: "",
      promocodeAmount: 0,
      promocodeDiscount: "0",
      timeout: 3000,
      promoCode: "",
      name: "",
      nameError: false,
      cardNumber: "",
      mmyy: "",
      cvv: "",
      cardnumber: "",
      cVV: "",
      cardnumberError: false,
      cVVError: false,
      isDisabled: false,
      isPromoDisabled: true,
      errorMessage: "",
      couponError: false,
      reducedAmountText: "",
      isPromoApplied: false,
      showCoupenLoader: false,
      selectedDate: '',
      handleMonthChange: false,
      selectedMonthYear: "",
      token: "",
      paymentPickDate: false,
      monthApi: '',
      yearAPI: '',
      orderId: '',
      OfflineLoader: false,
      paymentStatus: '',
      cardSelectedArray: [],
      CardClickPayment: false,
      cardId: '',
      subscriptionId:this.props.route.params.subscriptionId || ''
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

  async receive(from: string, message: Message) {
    const apiRequestCallId = message.getData(getName(MessageEnum.RestAPIResponceDataMessage));
    const responseJsonMakePayment = message.getData(getName(MessageEnum.RestAPIResponceSuccessMessage));

    this.handleApiResponse(apiRequestCallId, responseJsonMakePayment);
  }

  handleApiResponse(apiRequestCallId: any, responseJsonMakePayment: any) {
    /* istanbul ignore next */
    this.setState({ loaderCard: false });
    this.handleResponse(this.registerSubscriptionApiCallId, apiRequestCallId, responseJsonMakePayment, this.registerSubscriptionsSuccessCallBack, this.registerSubscriptionsFailCallBack);
    this.handleResponse(this.verifyCoupenCallId, apiRequestCallId, responseJsonMakePayment, this.verifyCouponSuccessCallBack, this.verifyCouponFailCallBack);
    this.handleResponse(this.CreateOrderCallId, apiRequestCallId, responseJsonMakePayment, this.CreateOrderSuccessCallBack, this.CreateOrderFailureCallBack);
    this.handleResponse(this.OfflinePaymentCallId, apiRequestCallId, responseJsonMakePayment, this.OfflinePaymentSuccessCallBack, this.OfflinePaymentFailureCallBack);
    this.handleResponse(this.PaymentSuccessSentCallId, apiRequestCallId, responseJsonMakePayment, this.PaymentSuccessSentSuccessCallBack, this.PaymentSuccessSentFailureCallBack);
    this.handleResponse(this.makeCardPaymentCallId, apiRequestCallId, responseJsonMakePayment, this.makeCardPaymentSuccessCallBack, this.makeCardPaymentFailureCallBack);
  }

  handleResponse(expectedApiRequestId: any, apiRequestCallId: any, responseJsonMakePayment: any, successCallback: any, errorCallback: any) {
    if (apiRequestCallId === expectedApiRequestId) {
      if (responseJsonMakePayment && !responseJsonMakePayment.errors) {
        successCallback(responseJsonMakePayment);
      } else if (responseJsonMakePayment && responseJsonMakePayment.errors) {
        errorCallback(responseJsonMakePayment);
      }
    }
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getTokenPayment();
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  getTokenPayment = async () => {
    try {
      const token = await getStorageData("authToken");
      this.setState({ token: token ?? "" })
      this.makeCardPayment();
    }
    catch (error) {
      console.log(error);
    }
  }



  /* istanbul ignore next */
  applyPromoCode = async () => {
    this.setState({ showCoupenLoader: true })
    await this.verifyCoupenCode()
  }

  createOrder = async () => {
    await this.ApiToCreateOrder()
  }

  /* istanbul ignore next */
  makePayment = () => {
    const { cardNumber, cvv, name } = this.state
    if (name === "") {
      this.setState({ nameError: true })
    } else if (cardNumber === "") {
      this.setState({ cardnumberError: true })
    } else if (cardNumber.length > 0 && cardNumber.length > 16) {
      Alert.alert("Card Number minimum 16 characters is required")
    } else if (!this.state.mmyy) {
      Alert.alert("Please add an expiration date.")
    } else if (!this.state.CardClickPayment && cvv === "") {
      this.setState({ cVVError: true })
    } else if (!this.state.CardClickPayment && (cvv.length > 0 && cvv.length < 3)) {
      Alert.alert("CVV minimum 3 characters is required")
    } else {
      this.registerSubscriptionsPlan()
    }
  }

  updateCoupenText = (text: string) => {
    this.setState({ promoCode: text, isPromoDisabled: text === "" })
  }


  verifyCoupenCode = async () => {
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    const requestMessageVerifyCoupon = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.verifyCoupenCallId = requestMessageVerifyCoupon.messageId;
    requestMessageVerifyCoupon.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `apply_promo_code?code=${this.state.promoCode}`
    );

    requestMessageVerifyCoupon.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessageVerifyCoupon.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "GET"
    );

    runEngine.sendMessage(requestMessageVerifyCoupon.id, requestMessageVerifyCoupon);

  }

  registerSubscriptionsPlan = async () => {
    this.setState({ loaderCard: true })
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    const requestMessageMakePayment = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.registerSubscriptionApiCallId = requestMessageMakePayment.messageId;
    /* istanbul ignore next */
    requestMessageMakePayment.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      this.state.CardClickPayment ? `payments?payment[order_id]=${this.state.orderId}&payment[subscription_id]=${this.props.route?.params?.subscriptionId}&payment_method[number]=${this.state.cardNumber}&payment_method[exp_month]=${this.state.monthApi}&payment_method[exp_year]=${this.state.yearAPI}&payment_method[cvc]=${this.state.cvv}&payment[payment_method_id]=${this.state.cardId}&details[name]=${this.state.name}`
        : `payments?payment[order_id]=${this.state.orderId}&payment[subscription_id]=${this.props.route?.params?.subscriptionId}&payment_method[number]=${this.state.cardNumber}&payment_method[exp_month]=${this.state.monthApi}&payment_method[exp_year]=${this.state.yearAPI}&payment_method[cvc]=${this.state.cvv}&details[name]=${this.state.name}`
    );

    requestMessageMakePayment.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessageMakePayment.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "POST"
    );

    runEngine.sendMessage(requestMessageMakePayment.id, requestMessageMakePayment);

    return true;
  }

  /* istanbul ignore next */
  verifyCouponSuccessCallBack = async (responseJson: any) => {
    const message = responseJson.message;

    if (responseJson.status) {
      this.setState({ isPromoApplied: true, errorMessage: "", couponError: false, showCoupenLoader: false, promocodeDiscount: responseJson.coupon.data.attributes.discount, discount_type: responseJson.coupon.data.attributes.discount_type })
    }
    else {
      this.setState({ showCoupenLoader: false, errorMessage: message, couponError: true })
    }
  }
  verifyCouponFailCallBack = async (responseJson: any) => {
  }

  /* istanbul ignore next */
  registerSubscriptionsSuccessCallBack = async (responseJson: any) => {
    const paymentStatus = responseJson?.data?.attributes?.status
    this.setState({ paymentStatus: paymentStatus })
    this.PaymentSuccessSentApi();
  }

  /* istanbul ignore next */
  registerSubscriptionsFailCallBack = async (responseJson: any) => {
    const paymentStatus = responseJson?.data?.attributes?.status
    this.setState({ paymentStatus: paymentStatus, isDisabled: false, loaderCard: false })
    if (responseJson.errors[0]?.stripe) {
      const CVVMessage = responseJson.errors[0]?.stripe
      Alert.alert(JSON.stringify(CVVMessage))
    } else {
      Alert.alert("Payment Failed")
    }
  }

  backButtonImage = () => {
    this.props.navigation.goBack()
  }

  /* istanbul ignore next */
  handlesMakePaymentDateChange = (date: any) => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const monthString = String(month).padStart(2, '0');
    const yearString = String(year);

    this.setState({ paymentPickDate: false });
    this.setState({ mmyy: `${monthString}/${yearString}` });
    this.setState({ monthApi: monthString, yearAPI: yearString })
  }

  ApiToCreateOrder = async () => {
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    const requestMessageCreate = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.CreateOrderCallId = requestMessageCreate.messageId;
    requestMessageCreate.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `orders?amount=${this.props.route?.params?.subscriptionPrice}&sub_total=${this.renderPrice() > 0 ? this.renderPrice() : 0}&subscription_id=${this.props.route?.params?.subscriptionId}`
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
    if (responseJson?.data) {
      Alert.alert("Order Created successfully")
      const orderId = responseJson?.data?.order?.data?.id
      this.setState({ orderId: orderId })
      this.props.navigation.navigate("StripePayments", {
        orderDetails: responseJson?.data?.order,
        subscriptionId: this.state.subscriptionId,
        userToken: this.state.token,
        screenName:this.props.route?.params?.screenName,
        isRecruiter: this.props.route?.params?.isRecruiter ?? "",
        jobseekerOfChangePlan:this.props.route?.params?.jobseekerOfChangePlan,
        recruiterOfChangePlan:this.props.route?.params?.recruiterOfChangePlan,
        screenNameForExpiry: this.props.route?.params?.screenNameForExpiry,
        screenNameForExpiryJobseeker: this.props.route?.params?.screenNameForExpiryJobseeker});
    } else {
      Alert.alert(responseJson?.error)
    }
  }
  CreateOrderFailureCallBack = async (errorResponse: any) => {
    Alert.alert("Order Failed")
  }

  offlineAlert = async () => {
    Alert.alert('Offline payment', "Do you want to make an offline payment ?", [
      {
        text: 'No',
        onPress: () => { console.log("cancel") },
        style: 'cancel',
      },
      { text: 'Yes', onPress: () => this.offlinePayment() },
    ]);
  }

  offlinePayment = async () => {
    this.setState({ OfflineLoader: true })
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    const requestMessageOffline = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.OfflinePaymentCallId = requestMessageOffline.messageId;
    requestMessageOffline.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `offline_payment_request?order_management_order_id=${this.state.orderId}&subscription_id=${this.props.route.params.subscriptionId}&plan_type=${this.props.route.params.screenName == "advertisingPlan" ? "advertisement" : "signup"}`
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

  OfflinePaymentSuccessCallBack = async (responseJson: any) => {
    Alert.alert("Your request has been created, iSail team will contact you soon.")
    this.setState({ OfflineLoader: false })
    /* istanbul ignore next */
    if (this.props.route.params.screenName == "advertisingPlan") {
      const message: Message = new Message(getName(MessageEnum.NavigationMessage))
      message.addData(getName(MessageEnum.NavigationTargetMessage), "AdvertisingPlanScreen");
      message.addData(getName(MessageEnum.NavigationPropsMessage), this.props)
      this.send(message);
    } else if(this.props.route?.params?.screenNameForExpiry === "RecruiterPlanScreenFirst"){
      this.props.navigation.navigate("RecruiterPlanScreenFirst")
    } else if(this.props.route?.params?.screenNameForExpiryJobseeker === "JobseekerPlanScreenFirst"){
      this.props.navigation.navigate("JobseekerPlanScreenFirst")
    } else { this.props.navigation.navigate("LoginScreen") }
  }

  OfflinePaymentFailureCallBack = async (responseJson: any) => {
    Alert.alert("Offline payment Failed")
    this.setState({ OfflineLoader: false })
  }

  PaymentSuccessSentApi = async () => {
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    let endpoint = '';
    /* istanbul ignore next */
    if (this.props.route.params.screenName == "advertisingPlan") {
      endpoint = `update_online_trx_status?order_id=${this.state.orderId}&subscription_id=${this.props.route?.params?.subscriptionId}&status=${this.state.paymentStatus}&type=advertisement&payment_for=new_plan`;
    } else if (this.props.route.params.screenNameForExpiryJobseeker == "JobseekerPlanScreenFirst" || this.props.route.params.screenNameForExpiry == "RecruiterPlanScreenFirst") {
      endpoint = `update_online_trx_status?order_id=${this.state.orderId}&subscription_id=${this.props.route?.params?.subscriptionId}&status=${this.state.paymentStatus}&type=signup&payment_for=updating_plan`;
    } else {
      endpoint = `update_online_trx_status?order_id=${this.state.orderId}&subscription_id=${this.props.route?.params?.subscriptionId}&status=${this.state.paymentStatus}&type=signup&payment_for=new_plan`;
    }

    const requestMessagePaymentSuccess = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.PaymentSuccessSentCallId = requestMessagePaymentSuccess.messageId;
    requestMessagePaymentSuccess.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      endpoint
    );

    requestMessagePaymentSuccess.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessagePaymentSuccess.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "PATCH"
    );
    /* istanbul ignore next */
    this.setState({ loaderCard: true });
    runEngine.sendMessage(requestMessagePaymentSuccess.id, requestMessagePaymentSuccess);
  }

 PaymentSuccessSentSuccessCallBack = async (responseJson: any) => {

    if (!responseJson.error) {
      await setStorageData("isLoggedIn", "true");
      /* istanbul ignore next */
      if (this.props.route?.params?.isRecruiter) {
        this.setState({ loaderCard: false })
        if (this.props.route.params.screenName == "advertisingPlan") {
          this.props.navigation.navigate("AdvertisingPlanScreen")
        } else {
          this.props.navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                { name: 'RecruiterWelcomeAboardScreen' }
              ],
            })
          );
        }
      } else if (this.props.route?.params?.recruiterOfChangePlan === "recruiterOfChangePlan"){
        this.handleRecruiterChangePlan();
      } else if (this.props.route?.params?.jobseekerOfChangePlan === "jobseekerOfChangePlan"){
        this.handleJobseekerChangePlan();
      } else {
        this.props.navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              { name: 'WelcomeAboardScreen' }
            ],
          })
        );
      }
    } else if (responseJson.error) {
      Alert.alert(responseJson.error)
    }
  }

handleRecruiterChangePlan = () => {
  /* istanbul ignore next */
  if (this.props.route.params.screenNameForExpiry === "RecruiterPlanScreenFirst") {
     this.props.navigation.navigate("RecruiterSettingsScreen")
  }
}

handleJobseekerChangePlan = () => {
  /* istanbul ignore next */
  if (this.props.route.params.screenNameForExpiryJobseeker === "JobseekerPlanScreenFirst") {
     this.props.navigation.navigate("SettingsScreen")
  }
}

  PaymentSuccessSentFailureCallBack = async (responseJson: any) => {
  }

  makeCardPayment = async () => {
    const header = {
      "Content-Type": "application/json",
      token: this.state.token,
    };

    const requestMessageMakeCard = new Message(
      getName(MessageEnum.RestAPIRequestMessage)
    );

    this.makeCardPaymentCallId = requestMessageMakeCard.messageId;
    requestMessageMakeCard.addData(
      getName(MessageEnum.RestAPIResponceEndPointMessage),
      `payment_methods`
    );

    requestMessageMakeCard.addData(
      getName(MessageEnum.RestAPIRequestHeaderMessage),
      JSON.stringify(header)
    );

    requestMessageMakeCard.addData(
      getName(MessageEnum.RestAPIRequestMethodMessage),
      "GET"
    );

    runEngine.sendMessage(requestMessageMakeCard.id, requestMessageMakeCard);

  }

  makeCardPaymentSuccessCallBack = async (responseJson: any) => {
    const cardSelectedArray1 = responseJson?.data
    this.setState({ cardSelectedArray: cardSelectedArray1 })
     /* istanbul ignore next */
    if (this.state.CardClickPayment) {
      const cardSelectedArray = responseJson?.data.filter((item: any) => item.attributes.default);
      if (cardSelectedArray.length > 0) {
        const defaultCard = cardSelectedArray[0].attributes.card;
        const expiryDate = `${defaultCard.exp_month}/${defaultCard.exp_year}`;
        const [monthString, yearString] = expiryDate.split('/');
        const cardId = cardSelectedArray[0].id
        const cardHolderNameTextInput = cardSelectedArray[0].attributes.billing_details?.name
        const cardPrefilled = cardSelectedArray[0]?.attributes?.card?.last4
        this.setState({ mmyy: expiryDate, monthApi: monthString, yearAPI: yearString, cardId: cardId, name: cardHolderNameTextInput, cardNumber: cardPrefilled });
      }
    }
  }

  makeCardPaymentFailureCallBack = async (responseJson: any) => {
  }
  renderPrice = () => {
    if (this.state.discount_type === "flat") {
      return Number(this.props.route?.params?.subscriptionPrice == undefined ? 0 : this.props.route?.params?.subscriptionPrice) - Number(this.state.promocodeDiscount)
    } else {
      let amount = this.props.route?.params?.subscriptionPrice == undefined ? 0 : this.props.route?.params?.subscriptionPrice
      let discountPercentage = Number(this.state.promocodeDiscount)
      let discount = (amount * discountPercentage) / 100;
      return Number(this.props.route?.params?.subscriptionPrice == undefined ? 0 : this.props.route?.params?.subscriptionPrice) - Number(discount)
    }
  }

  renderPromoCodePrice = () => {
    if (this.state.discount_type === "flat") {
      return Number(this.state.promocodeDiscount)
    } else {
      let amount = this.props.route?.params?.subscriptionPrice == undefined ? 0 : this.props.route?.params?.subscriptionPrice
      let discountPercentage = Number(this.state.promocodeDiscount)
      return (discountPercentage * amount) / 100;
    }
  }

  cardClickPayment = () => {
    this.setState({ CardClickPayment: true })
    if (this.state.CardClickPayment) {
      this.makeCardPayment();
    }
  }

  handleCvv = (text: string) => {
    if (!isNaN(Number(text))) {
      this.setState({ cvv: text, cVVError: false })
    } else {
      this.showAlert("alert", "Please enter a CVV Number.");
    }
  }
  // Customizable Area End
}