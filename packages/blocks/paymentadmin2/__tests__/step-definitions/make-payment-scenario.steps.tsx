import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import MakePaymentScreen from "../../src/MakePaymentScreen"

const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
}
let mockAPiCall: jest.SpyInstance
let mocknavigation: jest.SpyInstance
const createOrderApi = {
    data: {
        order: {
            data: {
                "id": "17",
                "type": "order",
                attributes: {
                    "id": 17,
                    "order_number": "OD00000017",
                    "amount": 3000,
                    "account_id": 1918,
                    "coupon_code_id": null,
                    "sub_total": "3000.0",
                    "total": "0.0",
                    "status": "payment_pending",
                    "applied_discount": "0.0",
                    "cancellation_reason": null,
                    "order_date": null,
                    "placed_at": null,
                    "confirmed_at": null,
                    "delivered_at": null,
                    "cancelled_at": null,
                    "refunded_at": null,
                    "source": null,
                    "payment_failed_at": null,
                    "payment_pending_at": null,
                    "tax_charges": "0.0",
                    "is_error": false,
                    "total_tax": null,
                    "created_at": "2024-03-11T08:38:42.911Z",
                    "updated_at": "2024-03-11T08:38:42.911Z",
                    "account": {
                        "id": "1918",
                        "type": "account",
                        "attributes": {
                            "activated": true,
                            "country_code": "91",
                            "user_location": null,
                            "email": "ppp@gmail.com",
                            "first_name": "vv",
                            "full_phone_number": "+917007102356",
                            "last_name": "vv",
                            "phone_number": "7007102356",
                            "type": "EmailAccount",
                            "created_at": "2024-03-11T05:00:54.310Z",
                            "updated_at": "2024-03-11T05:02:13.389Z",
                            "device_ids": [
                                "d7jRa5G8TnaSrB1p36iCRR:APA91bGjaO5lGWDc5XcS8G0QatEJBpnCrPYcE5e7jzrQI9m5AvRkaMbAQdJbIvLPS1NAKJeIzlov2coLRR5cPIDvr1eXfSj4h0o1j3XCnj_V7Ivtlag8VtdeUR9Knml9gcMFuLT8cSpd"
                            ],
                            "unique_auth_id": "VSskP4B69IdQsCWF7jjeOwtt",
                            "notify": true
                        }
                    },
                    "order_transaction": null
                }
            }
        }
    }
}
const intentApi = { data: { id: "pi_3Ot1knKLe8Z4zE7m0KhzCpCM", "type": "payment_intent", attributes: { id: "pi_3Ot1knKLe8Z4zE7m0KhzCpCM", "amount": 999900, "amount_capturable": 0, "amount_details": { "tip": {} }, "amount_received": 999900, "charges": null, "client_secret": "pi_3Ot1knKLe8Z4zE7m0KhzCpCM_secret_u7V6daJziGlx3oUQgM8o5goCH", "confirmation_method": "automatic", "created": 1710136229, "currency": "usd", "customer": "cus_PiRtMgXHq3loYR", "payment_method": "pm_1Ot1kmKLe8Z4zE7mYvzOShQt", "payment_method_types": ["card", "link"], "next_action": null, status: "succeeded" } } }
const offLinePayment = {
    success: "Your request has been created, iSail team will contact you soon."
}
const PaymentSuccessSent = {
    success: "sent"
}

const makeCardPaymentApiData = {
    "data": [
        {
            "id": "pm_1OvYreKLe8Z4zE7mZbxhqxGp",
            "type": "payment_method",
            "attributes": {
                "billing_details": {
                    "address": {
                        "city": null,
                        "country": null,
                        "line1": null,
                        "line2": null,
                        "postal_code": null,
                        "state": null
                    },
                    "email": null,
                    "name": null,
                    "phone": null
                },
                "card": {
                    "brand": "visa",
                    "checks": {
                        "address_line1_check": null,
                        "address_postal_code_check": null,
                        "cvc_check": "pass"
                    },
                    "country": "US",
                    "display_brand": "visa",
                    "exp_month": 4,
                    "exp_year": 2029,
                    "fingerprint": "NuJR3YBedbFfoTLQ",
                    "funding": "credit",
                    "generated_from": null,
                    "last4": "1111",
                    "networks": {
                        "available": [
                            "visa"
                        ],
                        "preferred": null
                    },
                    "three_d_secure_usage": {
                        "supported": true
                    },
                    "wallet": null
                },
                "customer": "cus_Pl51d79xxYGT0S",
                "created": 1710740163,
                "default": true
            }
        },
        {
            "id": "pm_1OvYreKLe8Z4zE7mZbxhqxGp",
            "type": "payment_method",
            "attributes": {
                "billing_details": {
                    "address": {
                        "city": null,
                        "country": null,
                        "line1": null,
                        "line2": null,
                        "postal_code": null,
                        "state": null
                    },
                    "email": null,
                    "name": null,
                    "phone": null
                },
                "card": {
                    "brand": "visa",
                    "checks": {
                        "address_line1_check": null,
                        "address_postal_code_check": null,
                        "cvc_check": "pass"
                    },
                    "country": "US",
                    "display_brand": "visa",
                    "exp_month": 4,
                    "exp_year": 2029,
                    "fingerprint": "NuJR3YBedbFfoTLQ",
                    "funding": "credit",
                    "generated_from": null,
                    "last4": "1111",
                    "networks": {
                        "available": [
                            "visa"
                        ],
                        "preferred": null
                    },
                    "three_d_secure_usage": {
                        "supported": true
                    },
                    "wallet": null
                },
                "customer": "cus_Pl51d79xxYGT0S",
                "created": 1710740163,
                "default": false
            }
        }
    ]
}

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        dispatchEvent: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: { params: { subscriptionId: 3, subscriptionPrice: 88, screenName: "" } },
}
const screenProps3 = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        dispatchEvent: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: { params: { subscriptionId: 3, subscriptionPrice: 88, screenName: "advertisingPlan" } },
}
const screenProps2 = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        dispatchEvent: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: { params: { subscriptionId: "" } },
}
jest.mock('react-native/Libraries/Alert/Alert', () => {
    const originalAlert = jest.requireActual('react-native/Libraries/Alert/Alert');
    return {
        ...originalAlert,
        alert: jest.fn(),
    };
});

const feature = loadFeature('./__tests__/features/make-payment-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, "getOS").mockImplementation(() => "ios")
    });

    test('Register Email Account', ({ given, when, then }) => {

        let emailAccountRegistrationWrapperRegistration: ShallowWrapper;
        let emailAccountRegistrationWrapperRegistration2: ShallowWrapper;
        let emailAccountRegistrationWrapperRegistration3: ShallowWrapper;
        let instance: MakePaymentScreen;
        let instance3: MakePaymentScreen;

        given('I am a User attempting to Register after confirming OTP', () => {
            emailAccountRegistrationWrapperRegistration = shallow(<MakePaymentScreen {...screenProps} />)
            emailAccountRegistrationWrapperRegistration2 = shallow(<MakePaymentScreen {...screenProps2} />)
            emailAccountRegistrationWrapperRegistration3 = shallow(<MakePaymentScreen {...screenProps3} />)
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy()
            
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                requestMessage.messageId
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: "You have already subscribed to this Plan."
                }
            );
            requestMessage.messageId = "registerSubscriptionApiCallId";
            runEngine.sendMessage("Unit Test", requestMessage);
        });

        when('I navigate to the Registration Screen', () => {
            instance = emailAccountRegistrationWrapperRegistration.instance() as MakePaymentScreen
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                requestMessage.messageId
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    errors: [
                        {
                            token: "Invalid token"
                        }
                    ]
                }
            );
            requestMessage.messageId = "registerSubscriptionApiCallId";
            runEngine.sendMessage("Unit Test", requestMessage);



            const verifyCouponMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            verifyCouponMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                verifyCouponMessage.messageId
            );
            verifyCouponMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    status: true,
                    message: "success"
                }
            );
            runEngine.sendMessage("Unit Test", verifyCouponMessage);

            instance.verifyCouponSuccessCallBack({
                status: true,
                message: "success"
            });
            const statusVerify = {
                status: true,
                message: "success"
            }
            instance.verifyCoupenCode()
            const msgverifyCoupon = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgverifyCoupon.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgverifyCoupon.messageId);
            msgverifyCoupon.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                statusVerify
            );
            instance.verifyCoupenCallId = msgverifyCoupon.messageId
            runEngine.sendMessage("Unit Test", msgverifyCoupon)
            instance.verifyCouponFailCallBack(statusVerify)
        });


        then('I can select continue with out errors', () => {

            let textInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'PromoCodeId');
            textInputComponent.props().onChangeText("abc")


            let promoBtnContinue = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'promoBtnContinue');
            promoBtnContinue.props().onPress()

            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            buttonComponent.simulate('press')

            //call api success
            const requestMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                requestMessage.messageId
            );
            requestMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    success: "You have successfully subscribed to a new plan."
                }
            );

            requestMessage.messageId = "registerSubscriptionApiCallId";
            runEngine.sendMessage("Unit Test", requestMessage);
            buttonComponent.simulate('press')


            const tokenMsg: Message = new Message(
                getName(MessageEnum.SessionResponseMessage)
            )
            tokenMsg.addData(getName(MessageEnum.SessionResponseToken), 'TOKEN')
            runEngine.sendMessage('Unit Test', tokenMsg)

            const msgCreateOrderAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgCreateOrderAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgCreateOrderAPI.messageId);
            msgCreateOrderAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                createOrderApi
            );
            instance.CreateOrderCallId = msgCreateOrderAPI.messageId
            runEngine.sendMessage("Unit Test", msgCreateOrderAPI)
            instance.CreateOrderFailureCallBack(createOrderApi)
            instance.CreateOrderSuccessCallBack(createOrderApi)

            const msgIntentAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgIntentAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgIntentAPI.messageId);
            msgIntentAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                intentApi
            );
            instance.registerSubscriptionApiCallId = msgIntentAPI.messageId
            runEngine.sendMessage("Unit Test", msgIntentAPI)
            instance.registerSubscriptionsPlan()

            const msgOfflineApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgOfflineApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgOfflineApi.messageId);
            msgOfflineApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                offLinePayment
            );
            instance.OfflinePaymentCallId = msgOfflineApi.messageId
            runEngine.sendMessage("Unit Test", msgOfflineApi)
            instance.offlinePayment()
            instance.OfflinePaymentFailureCallBack(offLinePayment)

            const msgPaymentSuccessSent = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgPaymentSuccessSent.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgPaymentSuccessSent.messageId);
            msgPaymentSuccessSent.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                PaymentSuccessSent
            );
            instance.OfflinePaymentCallId = msgPaymentSuccessSent.messageId
            runEngine.sendMessage("Unit Test", msgPaymentSuccessSent)
            instance.PaymentSuccessSentApi()
            instance.PaymentSuccessSentSuccessCallBack(PaymentSuccessSent)
            instance.PaymentSuccessSentFailureCallBack(PaymentSuccessSent)
        });

        then('I can leave the screen with out errors', () => {
            const btnGoBack = emailAccountRegistrationWrapperRegistration.find({
                testID: "btnGoBack",
            });
            btnGoBack.simulate('press')

            instance.componentWillUnmount();
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
            instance.backButtonImage()
            instance.offlineAlert()
            const paymentNavigation = {
                error: "recruiter"
            }
            instance.PaymentSuccessSentSuccessCallBack(paymentNavigation)
            const createOrderApiSuccessError = { error: "You have already subscribed to this Plan." }
            instance.CreateOrderSuccessCallBack(createOrderApiSuccessError)
            instance.cardClickPayment()
        });

        then('I can leave when API return errors', () => {
            const errorCallback = {
                errors: "responce failed"
            }

            const handleResponseApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            handleResponseApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), handleResponseApi);
            handleResponseApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                errorCallback);

            handleResponseApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), handleResponseApi.messageId);
            instance.PaymentSuccessSentCallId = handleResponseApi.messageId
            runEngine.sendMessage("Unit Test", handleResponseApi);
            instance.handleResponse(
                'expectedApiRequestId',
                'expectedApiRequestId',
                errorCallback,
                jest.fn(),
                jest.fn()
            );
            const paymentNavigation1 = {
                data: {
                    recruiter: {
                        dispatchEvent: jest.fn()
                    }
                }
            }
            instance.PaymentSuccessSentSuccessCallBack(paymentNavigation1)

            const makeCardPaymentIntentAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            makeCardPaymentIntentAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), makeCardPaymentIntentAPI.messageId);
            makeCardPaymentIntentAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                makeCardPaymentApiData
            );
            instance.makeCardPaymentCallId = makeCardPaymentIntentAPI.messageId
            runEngine.sendMessage("Unit Test", makeCardPaymentIntentAPI)
            instance.registerSubscriptionsPlan()
            instance.makeCardPayment()
            instance.makeCardPaymentSuccessCallBack(makeCardPaymentApiData)
            instance.makeCardPaymentFailureCallBack(makeCardPaymentApiData)
            const cardSelectedArray = [
                {
                    attributes: {
                        card: {
                            exp_month: 12,
                            exp_year: 2023,
                            last4: '1234',
                            brand: 'Visa',
                        },
                        default: true,
                    },
                },
            ];

            emailAccountRegistrationWrapperRegistration.setState({ cardSelectedArray: cardSelectedArray });
            const touchableOpacity = emailAccountRegistrationWrapperRegistration.find('TouchableOpacity');
            expect(touchableOpacity.exists()).toEqual(false);

            const expiryDateText = emailAccountRegistrationWrapperRegistration.findWhere(node => node.prop('testID') === 'expiryDate');
            expect(expiryDateText.exists()).toBe(false);
            const expiryDate = cardSelectedArray[0].attributes.card.exp_month + '/' + cardSelectedArray[0].attributes.card.exp_year;
            instance.subTotalAmount();

            instance.componentWillUnmount();
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
        });
        when("i get the enter flatrate promo code", () => {
            const PromoCodeId = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'PromoCodeId');
            PromoCodeId.simulate("changeText", "100OFF")

        })
        then("i can see the promocode", () => {
            const PromoCodeId = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'PromoCodeId');
            expect(PromoCodeId.props().value).toBe("100OFF")

            instance.handleRecruiterChangePlan();
            instance.handleJobseekerChangePlan();
        })
        when("click on apply to apply code", () => {

            const promoBtnContinue = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'promoBtnContinue');
            promoBtnContinue.simulate("press")
            mockApICall(instance, "verifyCoupenCallId", {
                "coupon": {
                    "data": {
                        "id": "2",
                        "type": "coupon_code",
                        "attributes": {
                            "id": 2,
                            "title": "Holy Offer",
                            "description": "flat  200 off",
                            "code": "FLAT200",
                            "discount_type": "flat",
                            "discount": "200.0",
                            "valid_from": "2019-01-01T00:00:00.000Z",
                            "valid_to": "2024-05-04T03:03:00.000Z",
                            "min_cart_value": "0.0",
                            "max_cart_value": "200.0",
                            "created_at": "2024-03-18T12:43:24.146Z",
                            "updated_at": "2024-03-18T12:43:24.146Z"
                        }
                    }
                },
                "status": true,
                "message": "Coupon Applied Successfully"
            }, MessageEnum.RestAPIResponceSuccessMessage);
        })

        then("i can see the price at promocode price", () => {
            const promoamount = emailAccountRegistrationWrapperRegistration.findWhere(node => node.prop('testID') === 'promoamount');
            expect(promoamount.props().children).toStrictEqual(["$", 200])
        })
        when("i enter the dicount promo code", () => {
            const PromoCodeId = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'PromoCodeId');
            PromoCodeId.simulate("changeText", "10%OFF")
        })
        then("i can see the dicount promo code", () => {
            const PromoCodeId = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'PromoCodeId');
            expect(PromoCodeId.props().value).toBe("10%OFF")
        })
        when("click on apply to apply code", () => {
            const promoBtnContinue = emailAccountRegistrationWrapperRegistration2.findWhere(node => node.prop('testID') === 'promoBtnContinue');
            promoBtnContinue.simulate("press")
            mockApICall(instance, "verifyCoupenCallId", {
                "coupon": {
                    "data": {
                        "id": "2",
                        "type": "coupon_code",
                        "attributes": {
                            "id": 2,
                            "title": "Holy Offer",
                            "description": "flat  200 off",
                            "code": "FLAT200",
                            "discount_type": "discount",
                            "discount": "10.0",
                            "valid_from": "2019-01-01T00:00:00.000Z",
                            "valid_to": "2024-05-04T03:03:00.000Z",
                            "min_cart_value": "0.0",
                            "max_cart_value": "200.0",
                            "created_at": "2024-03-18T12:43:24.146Z",
                            "updated_at": "2024-03-18T12:43:24.146Z"
                        }
                    }
                },
                "status": true,
                "message": "Coupon Applied Successfully",
            }, MessageEnum.RestAPIResponceSuccessMessage);
        })

        then("i can see the price at promocode price", () => {
            const promoamount = emailAccountRegistrationWrapperRegistration.findWhere(node => node.prop('testID') === 'promoamount');
            expect(promoamount.props().children).toStrictEqual(["$", 8.8])
        })
        when("network gets called to post payment in offline", () => {
            instance3 = emailAccountRegistrationWrapperRegistration3.instance() as MakePaymentScreen
            mocknavigation = jest.spyOn(instance3, "send")
            mockApICall(instance3, "OfflinePaymentCallId", { data: {} }, MessageEnum.RestAPIResponceSuccessMessage);
        })
        then("i will be navigate to profile screen", () => {
            emailAccountRegistrationWrapperRegistration2.setState({ showCard: true })
            expect(mocknavigation).toBeCalled()
        })
        when("i enter the cvv input",()=>{
            mockApICall(instance, "CreateOrderCallId", { data: {order:{data:{id:"11"}}} }, MessageEnum.RestAPIResponceSuccessMessage);
            
            const handleClick = jest.fn(instance3.offlinePayment)
            jest.spyOn(helpers, "getOS").mockImplementation(() => "web")
            mockApICall(instance3, "CreateOrderCallId", { data: {order:{data:{id:"11"}}} }, MessageEnum.RestAPIResponceSuccessMessage);
            handleClick()
          
            

        })
        then("i can see the cvv",()=>{
            
        })
    });

});
