import * as React from "react";
import { render, waitFor } from "@testing-library/react-native";
import StripePaymentsView from "../src/StripePaymentsView";
import { IPaymentMethod } from "../src/types";
import { ViewProps } from "../src/StripePayments";

const MOCK_PAYMENT_METHOD: IPaymentMethod = {
  id: "pm_1M6KyaLfuYWprfy5avQk9eA3",
  type: "payment_method",
  attributes: {
    billing_details: {
      address: {
        city: null,
        country: null,
        line1: null,
        line2: null,
        postal_code: null,
        state: null,
      },
      email: null,
      name: null,
      phone: null,
    },
    card: {
      brand: "visa",
      checks: {
        address_line1_check: null,
        address_postal_code_check: null,
        cvc_check: "pass",
      },
      country: "US",
      exp_month: 7,
      exp_year: 2027,
      fingerprint: "oGSMWKL5XKokYq4h",
      funding: "credit",
      generated_from: undefined,
      last4: "4242",
      networks: {
        available: ["visa"],
        preferred: undefined,
      },
      three_d_secure_usage: {
        supported: true,
      },
      wallet: undefined,
    },
    customer: "cus_Mo4hjNpvIP4cSx",
    created: 1668979377,
  },
};

const screenProps: ViewProps = {
  testID: "StripePaymentsView",
  isPaymentMethodsLoading: false,
  paymentMethods: [],
  infoText: "mockInfoText",
  modalProps: {
    open: false,
    visible: false,
    onClose: jest.fn(),
    onRequestClose: jest.fn(),
  },
  errorModalProps: {
    message: null,
    open: false,
    visible: false,
    onClose: jest.fn(),
    onRequestClose: jest.fn(),
  },
  orderIdInputProps: {
    value: "",
    disabled: false,
    editable: true,
    onChange: jest.fn(),
    onChangeText: jest.fn(),
  }, 
  cardNumberInputProps: {
    value: "",
    onChange: jest.fn(),
    onChangeText: jest.fn(),
  },
  expiryDateInputProps: {
    value: "",
    onChange: jest.fn(),
    onChangeText: jest.fn(),
  },
  cvcInputProps: {
    value: "",
    onChange: jest.fn(),
    onChangeText: jest.fn(),
  },
  cardFieldProps:{
    name:"",
    changeName: jest.fn(),
  },
  headerProps:{
    onBackPress: jest.fn(),
  },
  utilityProps:{
    isPlatformiOS: jest.fn(),
  },
  stripePaymentProps:{
    loading: false,
    pay: jest.fn(),
  },
  btnCreatePaymentMethodProps: {
    disabled: false,
    onClick: jest.fn(),
    onPress: jest.fn(),
  },
  btnCancelProps: {
    disabled: false,
    onClick: jest.fn(),
    onPress: jest.fn(),
  },
  btnAddPaymentMethodProps: {
    disabled: false,
    onClick: jest.fn(),
    onPress: jest.fn(),
  },
  btnConfirmPaymentProps: {
    disabled: false,
    onClick: jest.fn(),
    onPress: jest.fn(),
  },
  btnOkProps: {
    onClick: jest.fn(),
    onPress: jest.fn(),
  },
  radioGroupProps: {
    value: "",
    selectedId: "",
    onChange: jest.fn(),
    onSelect: jest.fn(),
  },
  formControlLabelProps: {
    disabled: false,
  },
  state:{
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
  },
  setState: jest.fn(),
  props: {
    navigation:{
      navigate: jest.fn(),
      goBack: jest.fn(),
    },
    id:"StripePayments",
    route:{
      params:{
        orderDetails:{
          data:{
            attributes:{
              account: {
                attributes: {
                  "activated": true,
                  "country_code": "91",
                  "created_at": "2024-05-24T07:27:02.283Z",
                  "device_ids": [],
                  "email": "recruiter_julius@gmail.com",
                  "first_name": "Recruiter",
                  "full_phone_number": "+918048695090",
                  "last_name": "julius",
                  "notify": true,
                  "phone_number": "8048695090",
                  "type": "EmailAccount",
                  "unique_auth_id": "eFzsklKMP5zMR8rbmrp7owtt",
                  "updated_at": "2024-05-24T07:40:05.567Z",
                  "user_location": null
                },
                "id": "2",
                "type": "account"
              },
              "account_id": 2,
              "amount": 10,
              "applied_discount": "0.0",
              "cancellation_reason": null,
              "cancelled_at": null,
              "confirmed_at": null,
              "coupon_code_id": null,
              "created_at": "2024-05-27T13:52:30.329Z",
              "delivered_at": null,
              "id": 16,
              "is_error": false,
              "order_date": null,
              "order_number": "OD00000016",
              "order_transaction": null,
              "payment_failed_at": null,
              "payment_pending_at": null,
              "placed_at": null,
              "refunded_at": null,
              "source": null,
              "status": "payment_pending",
              "sub_total": "10.0",
              "tax_charges": "0.0",
              "total": "0.0",
              "total_tax": null,
              "updated_at": "2024-05-27T13:52:30.329Z"
            },
            id:"19",
            type:"Plan"
          }
        },
        userToken:"i2348e273idh23h829",
        screenName:"advertisingPlan",
        subscriptionId: "88",
        screenNameForExpiry: "RecruiterPlanScreenFirst",
        screenNameForExpiryJobseeker: "JobseekerPlanScreenFirst",
        recruiterOfChangePlan: "recruiterOfChangePlan",
        jobseekerOfChangePlan: "jobseekerOfChangePlan",
        isRecruiter: true,
      }
    }
  }
};

describe("StripePaymentsView", () => {
  beforeEach(() => {
    jest.resetModules();
  });

  it("should render the no data message if there isn't any data", async () => {
    const { queryByText } = render(<StripePaymentsView {...screenProps} />);

    const noDataMessage = queryByText(/mockInfoText/i);

    await waitFor(() => {
      expect(noDataMessage).toBeTruthy();
    });
  });

  it("should render the payment methods correctly", async () => {
    const { queryByText } = render(
      <StripePaymentsView
        {...screenProps}
        paymentMethods={[MOCK_PAYMENT_METHOD]}
      />
    );

    const paymentMethodItem = queryByText(/visa/i);

    await waitFor(() => {
      expect(paymentMethodItem).toBeTruthy();
    });
  });

  it("should show loading text when isPaymentMethodsLoading prop is true", async () => {
    const { queryByText } = render(
      <StripePaymentsView {...screenProps} isPaymentMethodsLoading />
    );

    const loadingText = queryByText(/loading/i);

    await waitFor(() => {
      expect(loadingText).toBeTruthy();
    });
  });
});
