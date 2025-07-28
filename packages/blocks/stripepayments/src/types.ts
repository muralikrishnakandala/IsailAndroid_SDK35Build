// Customizable Area Start
import React from "react";

interface Address {
  city?: string | null;
  country?: string | null;
  line1?: string | null;
  line2?: string | null;
  postal_code?: string | null;
  state?: string | null;
}

interface BillingDetails {
  address: Address;
  email?: string | null;
  name?: string | null;
  phone?: string | null;
}

interface Checks {
  address_line1_check?: string | null;
  address_postal_code_check?: string | null;
  cvc_check: string;
}

interface Networks {
  available: string[];
  preferred?: boolean;
}

interface ThreeDSecureUsage {
  supported: boolean;
}

interface Card {
  brand: string;
  checks: Checks;
  country: string;
  exp_month: number;
  exp_year: number;
  fingerprint: string;
  funding: string;
  generated_from?: Object;
  last4: string;
  networks: Networks;
  three_d_secure_usage: ThreeDSecureUsage;
  wallet?: Object | null;
}

interface Attributes {
  billing_details: BillingDetails;
  card: Card;
  customer: string;
  created: number;
}

export interface IPaymentMethod {
  id: string;
  type: string;
  attributes: Attributes;
}

export interface ChangeEvent<T> extends React.ChangeEvent<T> {
  target: { rawValue: string } & EventTarget & T;
}

export interface OrderDetailsType{
  data:{
    attributes:{
      account: {
        attributes: {
          activated: boolean;
          country_code: string;
          created_at: string;
          device_ids: any[];
          email: string;
          first_name: string;
          full_phone_number: string;
          last_name: string;
          notify: boolean;
          phone_number: string;
          type: string;
          unique_auth_id: string;
          updated_at: string;
          user_location: string | null;
        },
        id: string;
        type: string;
      },
      account_id: number;
      amount: number;
      applied_discount: string;
      cancellation_reason: string | null;
      cancelled_at: string | null;
      confirmed_at: string | null;
      coupon_code_id: string | number | null;
      created_at: string | null;
      delivered_at: string | null;
      id: number;
      is_error: boolean;
      order_date: string | null;
      order_number: string;
      order_transaction: any;
      payment_failed_at: string | null;
      payment_pending_at: string | null;
      placed_at: string | null;
      refunded_at: string | null;
      source: any;
      status: string;
      sub_total: string;
      tax_charges: string;
      total: string;
      total_tax: any;
      updated_at: string | null;
    };
    id:string;
    type:string;
  }
}

export interface State{
  cardScreen: boolean;
  subtotal: boolean;
  OfflineLoader: boolean;
  cardSelectedArray: any[],
  CardClickPayment:boolean;
  mmyy: string;
  monthApi: string;
  yearAPI: string;
  cardId: string;
  name: string;
  cardNumber:string;
  loaderCard: boolean;
  nameError:boolean;
}

export interface RouteParams {
  orderDetails:OrderDetailsType;
  userToken:string;
  screenName:string;
  subscriptionId: string;
  screenNameForExpiry: string;
  screenNameForExpiryJobseeker: string;
  recruiterOfChangePlan: string;
  jobseekerOfChangePlan: string;
  isRecruiter: boolean;
}
// Customizable Area End
