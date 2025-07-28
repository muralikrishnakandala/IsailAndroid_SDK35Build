import React, { useEffect, useRef, useState } from "react";
import { Message } from "../../../framework/src/Message";
import MessageEnum, {
  getName,
} from "../../../framework/src/Messages/MessageEnum";
import { useRunEngine } from "../../utilities/src/hooks/useRunEngine";
import { useBlockHelpers } from "../../utilities/src/hooks/useBlockHelpers";

import StripePaymentsView from "./StripePaymentsView";

// Customizable Area Start
import type { IPaymentMethod, ChangeEvent, State, RouteParams } from "./types";
// import { useStripe } from '@stripe/stripe-react-native'
import { Alert } from "react-native";
import { setStorageData } from "../../../framework/src/Utilities";
import { CommonActions } from "@react-navigation/native";
// Customizable Area End

export const configJSON = require("./config");

export interface ViewProps {
  // Customizable Area Start
  testID: string;
  isPaymentMethodsLoading: boolean;
  paymentMethods: IPaymentMethod[];
  infoText: string;
  modalProps: {
    open: boolean;
    visible: boolean;
    onClose: () => void;
    onRequestClose: () => void;
  };
  errorModalProps: {
    message: string | null;
    open: boolean;
    visible: boolean;
    onClose: () => void;
    onRequestClose: () => void;
  };
  orderIdInputProps: {
    disabled: boolean;
    editable: boolean;
    value: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onChangeText: (payload: string) => void;
  };
  cardNumberInputProps: {
    value: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onChangeText: (payload: string) => void;
  };
  expiryDateInputProps: {
    value: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onChangeText: (payload: string) => void;
  };
  cvcInputProps: {
    value: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    onChangeText: (payload: string) => void;
  };
  cardFieldProps:{
    name:string;
    changeName: (text: string) => void,
  };
  headerProps:{
    onBackPress: () => void;
  };
  utilityProps:{
    isPlatformiOS: () => boolean;
  };
  stripePaymentProps:{
    loading: boolean;
    pay: () => void;
  }
  btnCreatePaymentMethodProps: {
    disabled: boolean;
    onClick: () => void;
    onPress: () => void;
  };
  btnCancelProps: {
    disabled: boolean;
    onClick: () => void;
    onPress: () => void;
  };
  btnAddPaymentMethodProps: {
    disabled: boolean;
    onClick: () => void;
    onPress: () => void;
  };
  btnConfirmPaymentProps: {
    disabled: boolean;
    onClick: () => void;
    onPress: () => void;
  };
  btnOkProps: {
    onClick: () => void;
    onPress: () => void;
  };
  radioGroupProps: {
    value: string;
    selectedId: string;
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onSelect: (item: IPaymentMethod) => void;
  };
  formControlLabelProps: {
    disabled: boolean;
  };
  state:State;
  props: Props;
  offlineAlert: () => void;
  // Customizable Area End
}

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  route:{
    params:RouteParams
  };
  // Customizable Area End
}

const subscribedMessages = [
  // Customizable Area Start
  MessageEnum.RestAPIResponceMessage,
  MessageEnum.SessionResponseMessage,
  // Customizable Area End
];

const StripePayments: React.FC<Props> = (props) => {
  // Customizable Area Start
  const getPaymentMethodsCallId = useRef("");
  const createPaymentMethodCallId = useRef("");
  const createPaymentCallId = useRef("");
  const confirmPaymentCallId = useRef("");
  const paymentSuccessCallId = useRef("");
  const OfflinePaymentCallId = useRef("")
  // Customizable Area End

  // Customizable Area Start
  const initialCardDetails = {
    number: "",
    expiry: {
      month: "",
      year: "",
    },
    cvc: "",
  };

  const { orderDetails, userToken, subscriptionId } = props.route.params;
  const [orderId, setOrderId] = React.useState(orderDetails.data.id || "");
  const [token, setToken] = useState<string>(userToken || "");
  const [state, setState] = useState<State>({
    cardScreen: false,
    subtotal: true,
    OfflineLoader: false,
    cardSelectedArray: [],
    CardClickPayment:false,
    mmyy: "",
    monthApi: "",
    yearAPI: "",
    cardId: "",
    name: "",
    cardNumber:"",
    loaderCard: false,
    nameError:false,
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);
  const [isPaymentMethodsLoading, setIsPaymentMethodsLoading] =
    React.useState(false);
  const [isConfirmingPayment, setIsConfirmingPayment] = React.useState(false);
  const [paymentMethods, setPaymentMethods] = useState<IPaymentMethod[]>([]);
  const [cardDetails, setCardDetails] = React.useState(initialCardDetails);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] =
    React.useState("");

  const tokenRef = useRef<string>("");
  tokenRef.current = token;
  // Customizable Area End

  // Customizable Area Start
  const {
    sendBlockMessage,
    sendNetworkRequest,
    setReceiveCallback,
    subscribe,
    debugLog,
    unsubscribeFromMessage,
  } = useRunEngine();

  const { extractNetworkResponse, isPlatformiOS } = useBlockHelpers();
  // const { initPaymentSheet, presentPaymentSheet} = useStripe();

  const getToken = () => {
    const message: Message = new Message(
      getName(MessageEnum.SessionRequestMessage)
    );
    sendBlockMessage(message);
  };

  const getPaymentMethods = (tokenArg?: string) => {
    setIsPaymentMethodsLoading(true);
    const headers = {
      "Content-Type": configJSON.apiContentType,
      token: token,
    };

    sendNetworkRequest(
      getPaymentMethodsCallId,
      configJSON.getPaymentMethodsMethod,
      configJSON.paymentMethodEndpoint,
      headers
    );
  };

  const createPaymentMethod = () => {
    setIsPaymentMethodsLoading(true);
    const headers = {
      "Content-Type": configJSON.apiContentType,
      token: token,
    };

    const httpBody = {
      number: cardDetails.number,
      exp_month: cardDetails.expiry.month,
      exp_year: cardDetails.expiry.year,
      cvc: cardDetails.cvc,
    };

    sendNetworkRequest(
      createPaymentMethodCallId,
      configJSON.createPaymentMethodMethod,
      configJSON.paymentMethodEndpoint,
      headers,
      httpBody
    );
  };

  const createPayment = () => {
    const headers = {
      "Content-Type": configJSON.apiContentType,
      token,
    };

    const httpBody = {
      order_id: orderId,
      payment_method_id: selectedPaymentMethodId,
    };

    sendNetworkRequest(
      createPaymentCallId,
      "POST",
      `payments?token=${token}&payment[order_id]=${orderDetails.data.id}&payment[subscription_id]=${subscriptionId}&details[name]=${cardFieldProps.name}`,
      headers,
      httpBody
    );
  };

  const confirmPayment = async (receivedPaymentIntentClientSecret: string, receivedPaymentEphemeralKey: string, paymentMethodId: string, receivedCustomerId: string) => {
    /* istanbul ignore next */
    // const { error } = await initPaymentSheet({
    //   merchantDisplayName: "iSail Inc.",
    //   customerId: receivedCustomerId,
    //   customerEphemeralKeySecret: receivedPaymentEphemeralKey,
    //   paymentIntentClientSecret: receivedPaymentIntentClientSecret,
    //   returnURL: 'tanujapp.page.link://stripe-redirect',
    //   allowsDelayedPaymentMethods: true,
    //   defaultBillingDetails: {
    //     name: cardFieldProps.name,
    //   },
    // });
    // /* istanbul ignore next */
    // if (!error) {
    //   setLoading(true);
    // }

  };
  /* istanbul ignore next */
  const openInfoPage = () => {
    const msg = new Message(getName(MessageEnum.NavigationMessage));

    msg.addData(getName(MessageEnum.NavigationTargetMessage), "InfoPage");

    msg.addData(getName(MessageEnum.NavigationPropsMessage), props);

    const raiseMessage = new Message(
      getName(MessageEnum.NavigationPayLoadMessage)
    );

    raiseMessage.addData(
      getName(MessageEnum.InfoPageTitleMessage),
      configJSON.stripePayment
    );
    raiseMessage.addData(
      getName(MessageEnum.InfoPageBodyMessage),
      configJSON.successMessage
    );

    raiseMessage.addData(
      getName(MessageEnum.InfoPageButtonTextMessage),
      configJSON.ok
    );

    const buttonNavigationMessage = new Message(
      getName(MessageEnum.NavigationHomeScreenMessage)
    );

    buttonNavigationMessage.addData(
      getName(MessageEnum.NavigationPropsMessage),
      props
    );

    raiseMessage.addData(
      getName(MessageEnum.InfoPageNavigationScreenMessage),
      buttonNavigationMessage
    );
    msg.addData(getName(MessageEnum.NavigationRaiseMessage), raiseMessage);

    msg.addData(
      getName(MessageEnum.NavigationScreenNameMessage),
      configJSON.stripePayments
    );

    sendBlockMessage(msg);
  };
  // Customizable Area End

  const receive = (from: string, message: Message) => {
    resetErrorMessage();
    // Customizable Area Start
    if (getName(MessageEnum.SessionResponseMessage) === message.id) {
      let resToken = message.getData(getName(MessageEnum.SessionResponseToken));
      debugLog("TOKEN", resToken);
      setToken(resToken);
      if (resToken) {
        getPaymentMethods(resToken);
      }
    } else if (getName(MessageEnum.RestAPIResponceMessage) === message.id) {
      const { apiRequestCallId, responseJson } =
        extractNetworkResponse(message);
      debugLog("API Message Received", message);
      /* istanbul ignore next */
      if (responseJson) {
        if (apiRequestCallId === getPaymentMethodsCallId.current) {
          setPaymentMethods(responseJson.data);
          setIsPaymentMethodsLoading(false);
          getPaymentMethodsCallId.current = "";
          /* istanbul ignore next */
        } else if (apiRequestCallId === createPaymentCallId.current) {
          const receivedPaymentIntentClientSecret = responseJson.stripe_payment_intent.data.attributes.client_secret;
          const receivedPaymentEphemeralKey = responseJson.ephemeral_key;
          const receivedCustomerId = responseJson.stripe_payment_intent.data.attributes.customer;
          const receivedPaymentMethodId = responseJson.stripe_payment_intent.data.attributes.payment_method;
          confirmPayment(receivedPaymentIntentClientSecret, receivedPaymentEphemeralKey, receivedPaymentMethodId, receivedCustomerId);
          createPaymentCallId.current = "";
        } else if (apiRequestCallId === confirmPaymentCallId.current) {
          openInfoPage();
          setIsConfirmingPayment(false);
          confirmPaymentCallId.current = "";
          /* istanbul ignore next */
        }else if (apiRequestCallId === paymentSuccessCallId.current) {
          PaymentSuccessSentSuccessCallBack(responseJson)
          paymentSuccessCallId.current=""
          /* istanbul ignore next */
        }else if(apiRequestCallId === OfflinePaymentCallId.current){
          offlineSucceccCallback();
        }
      } else {
        setErrorMessage(responseJson.errors[0].stripe);
        setIsPaymentMethodsLoading(false);
        setIsConfirmingPayment(false);
        setState({ ...state, OfflineLoader: false })
      }
    }
    // Customizable Area End
  };

  // Customizable Area Start
  useEffect(() => {
    setReceiveCallback(receive);

    subscribedMessages.forEach((message) => subscribe(message));

    if (!token) {
      getToken();
    }
    createPayment();

    return () => {
      subscribedMessages.forEach((message) => unsubscribeFromMessage(message));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const hideModal = () => {
    setIsModalOpen(false);
  };

  const resetErrorMessage = () => {
    setErrorMessage(null);
  };

  const handleOrderIdChange = (payload: string) => {
    setOrderId(payload);
  };

  const handleCardNumberChange = (payload: string) => {
    setCardDetails({ ...cardDetails, number: payload });
  };

  const handleExpiryChange = (payload: string) => {
    const { 0: month, 1: year } = payload.split("/");

    setCardDetails({
      ...cardDetails,
      expiry: { ...cardDetails.expiry, month, year },
    });
  };

  const handleCvcChange = (payload: string) => {
    setCardDetails({ ...cardDetails, cvc: payload });
  };

  const handleCreatePaymentMethod = () => {
    createPaymentMethod();
  };

  const handleConfirmPayment = () => {
    setIsConfirmingPayment(true);
    createPayment();
  };

  const backPress = () => {
    if (state.subtotal) {
      props.navigation.goBack()
    /* istanbul ignore next */
    } else {
      setState({ ...state, cardScreen: false, subtotal: true, })
    }
  }

  /* istanbul ignore next */
  const offlineSucceccCallback = () => {
    Alert.alert("Your request has been created, iSail team will contact you soon.")
    setState({ ...state, OfflineLoader: false })
    /* istanbul ignore next */
    if (props.route.params.screenName == "advertisingPlan") {
      props.navigation.navigate("AdvertisingPlanScreen")
    } else if(props.route?.params?.screenNameForExpiry === "RecruiterPlanScreenFirst"){
      props.navigation.navigate("RecruiterPlanScreenFirst")
    } else if(props.route?.params?.screenNameForExpiryJobseeker === "JobseekerPlanScreenFirst"){
      props.navigation.navigate("JobseekerPlanScreenFirst")
    } else { props.navigation.navigate("LoginScreen") }
    OfflinePaymentCallId.current=""
  }

  const PaymentSuccessSentSuccessCallBack = async (responseJson: any) => {
    /* istanbul ignore next */
    if (!responseJson.error) {
      await setStorageData("isLoggedIn", "true");
      /* istanbul ignore next */
      if (props.route?.params?.isRecruiter) {
        setState({ ...state, loaderCard: false })
        if (props.route.params.screenName == "advertisingPlan") {
          props.navigation.navigate("AdvertisingPlanScreen")
        } else {
          props.navigation.dispatch(
            CommonActions.reset({
              index: 1,
              routes: [
                { name: 'RecruiterWelcomeAboardScreen' }
              ],
            })
          );
        }
      } else if (props.route?.params?.recruiterOfChangePlan === "recruiterOfChangePlan"){
        handleRecruiterChangePlan();
      } else if (props.route?.params?.jobseekerOfChangePlan === "jobseekerOfChangePlan"){
        handleJobseekerChangePlan();
      } else {
        props.navigation.dispatch(
          CommonActions.reset({
            index: 1,
            routes: [
              { name: 'WelcomeAboardScreen' }
            ],
          })
        );
      }
    /* istanbul ignore next */
    } else if (responseJson.error) {
      Alert.alert(responseJson.error)
    }
  }
/* istanbul ignore next */
  const offlineAlert = () => {
    Alert.alert('Offline payment', "Do you want to make an offline payment ?", [
      {
        text: 'No',
        onPress: () => { console.log("cancel") },
        style: 'cancel',
      },
      { text: 'Yes', onPress: () => offlinePayment() },
    ]);
  }

  /* istanbul ignore next */
  const offlinePayment = () => {
    setState({...state, OfflineLoader:true})
    const headers = {
      "Content-Type": configJSON.apiContentType,
      token: token,
    };
    

    sendNetworkRequest(
      OfflinePaymentCallId,
      'POST',
      `offline_payment_request?order_management_order_id=${orderDetails.data.id}&subscription_id=${subscriptionId}&plan_type=${props.route.params.screenName == "advertisingPlan" ? "advertisement" : "signup"}`,
      headers,
    );
  }

  const handleRecruiterChangePlan = () => {
    /* istanbul ignore next */
    if (props.route.params.screenNameForExpiry === "RecruiterPlanScreenFirst") {
       props.navigation.navigate("RecruiterSettingsScreen")
    }
  }
  
  const handleJobseekerChangePlan = () => {
    /* istanbul ignore next */
    if (props.route.params.screenNameForExpiryJobseeker === "JobseekerPlanScreenFirst") {
       props.navigation.navigate("SettingsScreen")
    }
  }
/* istanbul ignore next */
  const PaymentSuccessSentApi = () => {
    const headers = {
      "Content-Type": configJSON.apiContentType,
      token: token,
    };

    let endpoint = '';
    /* istanbul ignore next */
    if (props.route.params.screenName == "advertisingPlan") {
      endpoint = `update_online_trx_status?order_id=${orderId}&subscription_id=${subscriptionId}&status=succeeded&type=advertisement&payment_for=new_plan`;
    } else if (props.route.params.screenNameForExpiryJobseeker == "JobseekerPlanScreenFirst" || props.route.params.screenNameForExpiry == "RecruiterPlanScreenFirst") {
      endpoint = `update_online_trx_status?order_id=${orderId}&subscription_id=${subscriptionId}&status=succeeded&type=signup&payment_for=updating_plan`;
    } else {
      endpoint = `update_online_trx_status?order_id=${orderId}&subscription_id=${subscriptionId}&status=succeeded&type=signup&payment_for=new_plan`;
    }

    sendNetworkRequest(
      paymentSuccessCallId,
      'PATCH',
      `${endpoint}`,
      headers,
    );
  }

  const changeCardName = (text:string) => {
    setState({...state, name: text})
  }
/* istanbul ignore next */
  const payViaStripe = async () => {
    if(cardFieldProps.name.length > 0 && stripePaymentProps.loading){
      setState({...state, nameError:false});
      setLoading(false)
      // const { error } = await presentPaymentSheet();
      // if (error) {
      //   Alert.alert(`Payment Failed: ${error.code}`, error.message);
      //   setLoading(true)
      // } else {
        PaymentSuccessSentApi();
      // }
    }else{
      setState({...state, nameError:true})
    }
  }

  const infoText: string = token
    ? configJSON.noPaymentMethods
    : configJSON.loginToSeePaymentMethods;

  const modalProps: ViewProps["modalProps"] = {
    open: isModalOpen,
    visible: isModalOpen,
    onClose: () => {
      if (!isPaymentMethodsLoading) {
        hideModal();
      }
    },
    onRequestClose: () => {
      if (!isPaymentMethodsLoading) {
        hideModal();
      }
    },
  };

  const errorModalProps: ViewProps["errorModalProps"] = {
    message: errorMessage,
    open: !!errorMessage,
    visible: !!errorMessage,
    onClose: resetErrorMessage,
    onRequestClose: resetErrorMessage,
  };

  const orderIdInputProps: ViewProps["orderIdInputProps"] = {
    disabled: !token,
    editable: !!token,
    value: orderId,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      handleOrderIdChange(event.target.value),
    onChangeText: handleOrderIdChange,
  };

  const cardNumberInputProps: ViewProps["cardNumberInputProps"] = {
    value: cardDetails.number,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      handleCardNumberChange(event.target.rawValue),
    onChangeText: handleCardNumberChange,
  };

  const expiryDateInputProps: ViewProps["expiryDateInputProps"] = {
    value: `${cardDetails.expiry.month}${cardDetails.expiry.year}`,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      handleExpiryChange(event.target.value),
    onChangeText: handleExpiryChange,
  };

  const cvcInputProps: ViewProps["cvcInputProps"] = {
    value: cardDetails.cvc,
    onChange: (event: ChangeEvent<HTMLInputElement>) =>
      handleCvcChange(event.target.value),
    onChangeText: handleCvcChange,
  };

  const cardFieldProps: ViewProps["cardFieldProps"] = {
    name: state.name,
    changeName: changeCardName,
  }

  const headerProps: ViewProps["headerProps"] = {
    onBackPress: backPress,
  }

  const utilityProps: ViewProps["utilityProps"] = {
    isPlatformiOS: isPlatformiOS
  }

  const stripePaymentProps: ViewProps["stripePaymentProps"] = {
    loading: loading,
    pay: payViaStripe,
  }

  const btnCreatePaymentMethodProps: ViewProps["btnCreatePaymentMethodProps"] =
    {
      disabled: isPaymentMethodsLoading,
      onClick: handleCreatePaymentMethod,
      onPress: handleCreatePaymentMethod,
    };

  const btnCancelProps: ViewProps["btnCancelProps"] = {
    disabled: isPaymentMethodsLoading,
    onClick: hideModal,
    onPress: hideModal,
  };

  const btnAddPaymentMethodProps: ViewProps["btnAddPaymentMethodProps"] = {
    disabled: !token || !orderId || isConfirmingPayment,
    onClick: showModal,
    onPress: showModal,
  };

  const btnConfirmPaymentProps: ViewProps["btnConfirmPaymentProps"] = {
    disabled: !token || !orderId || isConfirmingPayment,
    onClick: handleConfirmPayment,
    onPress: handleConfirmPayment,
  };

  const btnOkProps: ViewProps["btnOkProps"] = {
    onClick: resetErrorMessage,
    onPress: resetErrorMessage,
  };

  const radioGroupProps: ViewProps["radioGroupProps"] = {
    value: selectedPaymentMethodId,
    selectedId: selectedPaymentMethodId,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      setSelectedPaymentMethodId(event.target.value);
    },
    onSelect: (item: IPaymentMethod) => {
      setSelectedPaymentMethodId(item.id);
    },
  };

  const formControlLabelProps: ViewProps["formControlLabelProps"] = {
    disabled: !orderId,
  };

  const viewProps: ViewProps = {
    testID: "StripePaymentsView",
    paymentMethods,
    isPaymentMethodsLoading,
    infoText,
    modalProps,
    errorModalProps,
    orderIdInputProps,
    cardNumberInputProps,
    expiryDateInputProps,
    cvcInputProps,
    cardFieldProps,
    headerProps,
    utilityProps,
    stripePaymentProps,
    btnCreatePaymentMethodProps,
    btnCancelProps,
    btnAddPaymentMethodProps,
    btnConfirmPaymentProps,
    btnOkProps,
    formControlLabelProps,
    radioGroupProps,
    state,
    props,
    offlineAlert
  };
  // Customizable Area End

  return <StripePaymentsView {...viewProps} />;
};

export default StripePayments;
