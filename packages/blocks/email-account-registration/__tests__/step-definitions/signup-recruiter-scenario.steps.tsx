//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import SignupRecruiterScreen from "../../src/Recruiter/SignupRecruiterScreen"

let mockAlert :jest.SpyInstance
let mocknavigation :jest.SpyInstance
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
  }

  jest.mock("../../../../framework/src/Utilities", () => {
    return {
        removeStorageData: jest.fn(),
        setStorageData: jest.fn(),
        getStorageData:jest.fn()
    }
  });

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: {}
}
const successOffline={
    "success":"Your request has been created, iSail team will contact you soon."
}
const successOfflineError={
        "error": [
            {
                "token": "Invalid token"
            }
        ]   
}
const locationRecData = {
    locations: [
        "Mumbai, India",
        "Delhi, India",
        "Bangalore, India",
        "Chennai, India",
        "Kolkata, India",
        "New York, United States",
        "Los Angeles, United States",
        "Chicago, United States",
        "San Francisco, United States",
        "Miami, United States",
        "London, United Kingdom",
        "Manchester, United Kingdom",
        "Birmingham, United Kingdom",
        "Edinburgh, United Kingdom",
        "Glasgow, United Kingdom",
        "Toronto, Canada",
        "Vancouver, Canada",
        "Montreal, Canada",
        "Calgary, Canada",
        "Ottawa, Canada",
        "Sydney, Australia",
        "Melbourne, Australia",
        "Brisbane, Australia",
        "Perth, Australia",
        "Adelaide, Australia",
        "Paris, France",
        "Marseille, France",
        "Lyon, France",
        "Toulouse, France",
        "Nice, France",
        "Berlin, Germany",
        "Munich, Germany",
        "Hamburg, Germany",
        "Cologne, Germany",
        "Frankfurt, Germany",
        "Sao Paulo, Brazil",
        "Rio de Janeiro, Brazil",
        "Brasilia, Brazil",
        "Salvador, Brazil",
        "Fortaleza, Brazil",
        "Tokyo, Japan",
        "Osaka, Japan",
        "Kyoto, Japan",
        "Nagoya, Japan",
        "Sapporo, Japan",
        "Johannesburg, South Africa",
        "Cape Town, South Africa",
        "Durban, South Africa",
        "Pretoria, South Africa",
        "Port Elizabeth, South Africa",
        "Riyadh, Saudi Arabia",
        "Jeddah, Saudi Arabia",
        "Mecca, Saudi Arabia",
        "Medina, Saudi Arabia",
        "Dammam, Saudi Arabia",
        "Dubai, United Arab Emirates",
        "Abu Dhabi, United Arab Emirates",
        "Sharjah, United Arab Emirates",
        "Ajman, United Arab Emirates",
        "Ras Al Khaimah, United Arab Emirates",
        "Doha, Qatar",
        "Al Rayyan, Qatar",
        "Al Wakrah, Qatar",
        "Mesaieed, Qatar",
        "Al Khor, Qatar",
        "Cairo, Egypt",
        "Alexandria, Egypt",
        "Giza, Egypt",
        "Shubra El-Kheima, Egypt",
        "Port Said, Egypt",
        "Istanbul, Turkey",
        "Ankara, Turkey",
        "Izmir, Turkey",
        "Bursa, Turkey",
        "Antalya, Turkey",
        "London, Greater London, England, United Kingdom,City of London, Greater London, England, United Kingdom,London, Ontario, N6A 3N7, Canada,London (city), Ontario, N6C 0A7, Canada,London, Laurel County, Kentucky, 40741, United States,London, Madison County, Ohio, 43140, United States,London, Pope County, Arkansas, United States,London, Tulare County, California, United States,London, Kanawha County, West Virginia, 25126, United States,London, Town of Deerfield, Dane County, Wisconsin, United States"
    ]
}

const feature = loadFeature('./__tests__/features/signup-recruiter-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Register Email Account', ({ given, when, then }) => {
        let emailAccountRegistrationWrapperRegistration: ShallowWrapper;
        let instance: SignupRecruiterScreen;

        given('I am a User attempting to Register after confirming OTP', () => {
            emailAccountRegistrationWrapperRegistration = shallow(<SignupRecruiterScreen {...screenProps} />)
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Registration Screen', () => {
            instance = emailAccountRegistrationWrapperRegistration.instance() as SignupRecruiterScreen
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
        });
        then("I enter valid phone", () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere(
                (node) => node.prop("testID") === "phoneID"
            );
            buttonComponent.simulate("changeText", "");
        });

        then("I Enter valid location/country", () => {
            let txtInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'locationID');
            // txtInputComponent.props().onChangeText("test")
            txtInputComponent.props().onChange({ name: "test", value: "test" })
            txtInputComponent.props().renderItem({ name: "test", value: "test" })
        });

        then("I enter valid company name", () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere(
                (node) => node.prop("testID") === "company"
            );
            buttonComponent.simulate("changeText", "");
        });

        then("I enter valid email", () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere(
                (node) => node.prop("testID") === "email"
            );
            buttonComponent.simulate("changeText", "");
        });

        then("I enter lastName", () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere(
                (node) => node.prop("testID") === "lastName"
            );
            buttonComponent.simulate("changeText", "");
        });

        then("I enter firstName", () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere(
                (node) => node.prop("testID") === "firstName"
            );
            buttonComponent.simulate("changeText", "");
            //test btn without check
            let btnContinue = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            btnContinue.simulate('press')
            //call api with data null
            const msgTransSucessRestAPI: any = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {

                }
            );

            msgTransSucessRestAPI.messageId = "signupRecruiterApiCall";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
        });

        then('I can select continue with out errors', () => {
            let signUpAgreeBtn = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'signUpAgreeBtn');
            //click sign up
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            buttonComponent.simulate('press')
            //call api
            const msgTransSucessRestAPI: any = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: {
                        id: "187",
                        type: "profile_bio_recruiter",
                        attributes: {
                            account_id: 589,
                            company_name: "test pvt ltd",
                            country: "India",
                            landline_number: null,
                        }
                    }
                }
            );

            msgTransSucessRestAPI.messageId = "signupRecruiterApiCall";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
        });

        then('I can leave the screen with out errors', () => {
            //call api error
            const msgTransSucessRestAPI: any = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    errors: [
                        {
                            profile: "Profile bio has been already created"
                        }
                    ]
                }
            );

            msgTransSucessRestAPI.messageId = "signupRecruiterApiCall";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
            // instance.componentWillUnmount();
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
        });
        then('I check and render the email', () => {
            expect(instance.state.phone).toBe("");
            instance.setState({ isLoading: true })
            instance.createProfileSuccessCallBack()
            instance.confirmAccountSuccessCallBack()
            instance.responseSucessCall()
            instance.responseErrorsCell()
            const data = {}
            // instance.apiCall(data)

            instance.loginbtn()
            //    instance.signupSuccessCallBack()
            //sign up with error phone
            const responseJsonPhoneRec = {
                errors: [["Full phone number Invalid or Unrecognized Phone Number"]]
            }
            const responseJsonPhoneRec1 = {
                errors: [{
                    account: "This Phone Number is already Registered with another account"
                }]
            }
            const checkCondition = (responseJsonPhoneRec.errors[0][0] && responseJsonPhoneRec) && (responseJsonPhoneRec1.errors[0].account && responseJsonPhoneRec1)
            instance.createProfileFailureCallBack(checkCondition)
            instance.confirmAccountFailureCallBack(responseJsonPhoneRec)
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);

            const msgLocationsPatchAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgLocationsPatchAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgLocationsPatchAPI.messageId);
            msgLocationsPatchAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                responseJsonPhoneRec
            );
            instance.confirmRecruiterAccountApiCallId = msgLocationsPatchAPI.messageId
            runEngine.sendMessage("Unit Test", msgLocationsPatchAPI)
        });

        when("i click on login and network response is not successfull",()=>{
            mockAlert=jest.spyOn(instance,"showAlert")
            mockApICall(instance, "apiDeleteRecruiterAccountUpdate", { data: {} }, MessageEnum.RestAPIResponceSuccessMessage)
            mockApICall(instance, "apiDeleteRecruiterAccountUpdate", { data: {} }, MessageEnum.RestAPIResponceErrorMessage)
        })
        then('I can get subscription api without errors',async()=>{
            const getSubscriptionData = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            getSubscriptionData.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                getSubscriptionData.messageId
            );
            getSubscriptionData.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage), 
                {
                    "data": [
                        {
                            "id": "1",
                            "type": "subscription",
                            "attributes": {
                                "name": "Recruter sign up subscriptiion",
                                "price": "2.0",
                                "description": {
                                    "1": "benefit"
                                },
                                "valid_for": 12,
                                "advertisement_type": false,
                                "max_advertisements": null,
                                "active": true,
                                "for_recruiter": true,
                                "expired": null,
                                "image_link": null,
                                "subscribed": false,
                                "next_billing_date": null
                            }
                        },
                    ]
                }
            );
            instance.getSubscriptionApiCallId = getSubscriptionData.messageId;
            runEngine.sendMessage("Unit Test", getSubscriptionData);

         const getSubscriptionDataErrorData = new Message(
              getName(MessageEnum.RestAPIResponceMessage)
          );
          getSubscriptionDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceDataMessage),
              getSubscriptionDataErrorData.messageId
          );
          getSubscriptionDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceSuccessMessage), 
              {
                "errors": [
                    {
                        "token": "Invalid token"
                    }
                ]
            }
          );
          instance.getSubscriptionApiCallId = getSubscriptionDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getSubscriptionDataErrorData);
        })
        then('I can get offline api without errors',async()=>{
            const getOfflineData = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            getOfflineData.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                getOfflineData.messageId
            );
            getOfflineData.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage), 
               {data:{

               }}
            );
            instance.OfflinePaymentApiCallId = getOfflineData.messageId;
            runEngine.sendMessage("Unit Test", getOfflineData);

         const getOfflineDataErrorData = new Message(
              getName(MessageEnum.RestAPIResponceMessage)
          );
          getOfflineDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceDataMessage),
              getOfflineDataErrorData.messageId
          );
          getOfflineDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceSuccessMessage), 
              successOfflineError
          );
          instance.OfflinePaymentApiCallId = getOfflineDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getOfflineDataErrorData);
        })
        then('I can get createStore api without errors',async()=>{
            const getCreatestoreData = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            getCreatestoreData.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                getCreatestoreData.messageId
            );
            getCreatestoreData.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage), 
                {"data":{"order":{"data":{"id":"296","type":"order","attributes":{"id":296,"order_number":"OD00000280","amount":2,"account_id":202,"coupon_code_id":null,"sub_total":"0.0","total":"0.0","status":"payment_pending","applied_discount":"0.0","cancellation_reason":null,"order_date":null,"placed_at":null,"confirmed_at":null,"delivered_at":null,"cancelled_at":null,"refunded_at":null,"source":null,"payment_failed_at":null,"payment_pending_at":null,"tax_charges":"0.0","is_error":false,"total_tax":null,"created_at":"2024-07-01T19:35:32.651Z","updated_at":"2024-07-01T19:35:32.651Z","account":{"id":"202","type":"account","attributes":{"activated":true,"country_code":"91","user_location":null,"email":"bhcd@gmail.com","first_name":"vff","full_phone_number":"+918978487584","last_name":"v","phone_number":"8978487584","type":"EmailAccount","created_at":"2024-07-01T19:34:47.106Z","updated_at":"2024-07-01T19:35:32.590Z","device_ids":["fw5fL8CWReOj_NtI2xpx9F:APA91bEyV2tcUrrTQQgqi9xqNjYWhVco9d5ScD162se22rOYtHLYRdS5WTp1pXvRhlm7Enhn2Uh5Ion9cHhr76AMERm0bwPMpMmLrh32p5nVzcFdg4Us0tHec7PGQBLNe9y83NcMLWCU"],"unique_auth_id":"SwiCOTspWnl9AZvVeRt6rwtt","notify":true}},"order_transaction":null}}}}}
            );
            instance.CreateOrderApiCallId = getCreatestoreData.messageId;
            runEngine.sendMessage("Unit Test", getCreatestoreData);

         const getCreatestoreDataErrorData = new Message(
              getName(MessageEnum.RestAPIResponceMessage)
          );
          getCreatestoreDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceDataMessage),
              getCreatestoreDataErrorData.messageId
          );
          getCreatestoreDataErrorData.addData(
              getName(MessageEnum.RestAPIResponceSuccessMessage), 
              successOfflineError
          );
          instance.CreateOrderApiCallId = getCreatestoreDataErrorData.messageId;
          runEngine.sendMessage("Unit Test", getCreatestoreDataErrorData);
        })
        then("i can see the alert",()=>{
            expect(mockAlert).toBeCalledWith("alert", "something went wrong please try again")
        })


    });

});
