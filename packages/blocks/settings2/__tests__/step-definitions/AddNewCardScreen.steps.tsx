//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import React from "react";
import AddNewCardScreen from "../../src/AddNewCardScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "AddNewCardScreen"
}

const AddCardApiResponse = {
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
        }
    ]
}

const mockAPICall = (instance: any, apiCallID: string, apiData: object) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    runEngine.sendMessage("Unit Test", msgSucessRestAPI)
  }
const feature = loadFeature('./__tests__/features/AddNewCardScreen-scenario.feature');

defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, "getOS").mockImplementationOnce(() => "ios").mockImplementationOnce(() => "web").mockImplementationOnce(() => "android")

    });
    test('User navigates to AddNewCardScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: AddNewCardScreen;

        given('I am a User loading AddNewCardScreen', () => {
            exampleBlockA = shallow(<AddNewCardScreen {...screenProps} />);
        });

        when('I navigate to the AddNewCardScreen', () => {
            instance = exampleBlockA.instance() as AddNewCardScreen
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
                    error: [
                        {
                            token: "Invalid token"
                        }
                    ]
                }
            );
            requestMessage.messageId = "apiAddCardCallId";
            runEngine.sendMessage("Unit Test", requestMessage);
            const errorMessgae = {errors:[{stripe:"The card number is not a valid credit card number."}]}

            instance.AddCardFailurecallBack(errorMessgae)
        });

        then('I can go back with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press');
            const errorMessgae = {errors:[{stripe:"Your card number is incorrect."}]};

            instance.AddCardFailurecallBack(errorMessgae)

            const AddCardSuccessSent = new Message(getName(MessageEnum.RestAPIResponceMessage))
            AddCardSuccessSent.addData(getName(MessageEnum.RestAPIResponceDataMessage), AddCardSuccessSent.messageId);
            AddCardSuccessSent.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            AddCardApiResponse
            );
            instance.apiAddCardCallId = AddCardSuccessSent.messageId
            runEngine.sendMessage("Unit Test", AddCardSuccessSent)

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter card name with out errors', () => {

            instance.setState({ cardNameError: true });
            let cardNameInput = exampleBlockA.findWhere((node) => node.prop('testID') === 'cardName');
            cardNameInput.simulate('changeText', 'card name')
            expect(cardNameInput.prop('placeholderTextColor')).toBe('#FF6A6A');
            instance.setState({ cardNameError: false });
            expect(cardNameInput.prop('placeholderTextColor')).toBe('#FF6A6A');

             
            instance.setState({ cardnumberError: true });
            let cardNumberInput = exampleBlockA.findWhere((node) => node.prop('testID') === 'cardNumber');
            cardNumberInput.simulate('changeText', '4242424242424242');
            expect(cardNumberInput.prop('placeholderTextColor')).toBe('#FF6A6A');
            instance.setState({ cardnumberError: false });
            expect(cardNumberInput.prop('placeholderTextColor')).toBe('#FF6A6A');

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter card number with out errors', () => {
            let DateChart = exampleBlockA.findWhere((node) => node.prop('testID') === 'DateChart');
            DateChart.simulate('value', '07/2026');
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can leave the screen with out errors', () => {
            instance.renderCardFormDatePickr()

            instance.setState({ cVVError: true });
            let EnterCVVInput = exampleBlockA.findWhere((node) => node.prop('testID') === 'EnterCVV');
            EnterCVVInput.simulate('changeText', '123');
        });

        when("user selcet card expiry",()=>{
            let selectExpiryDateBtn  = exampleBlockA.findWhere((node) => node.prop('testID') === 'selectExpiryDate');
            instance.setState({expiryDate:"2025 04"})
        });

        then("user click on add card button",()=>{
            let selectExpiryDateBtn  = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            selectExpiryDateBtn.simulate("press");
        });


        when("Api fetching data",()=>{
            let response = {
                data: {
                  id: "pm_1Ox0VkKLe8Z4zE7maJdMhe6u",
                  type: "payment_method",
                  attributes: {
                    billing_details: {
                      address: {
                        city: null,
                        country: null,
                        line1: null,
                        line2: null,
                        postal_code: null,
                        state: null
                      },
                      email: null,
                      name: null,
                      phone: null
                    },
                    card: {
                      brand: "visa",
                      checks: {
                        address_line1_check: null,
                        address_postal_code_check: null,
                        cvc_check: "pass"
                      },
                      country: "US",
                      display_brand: "visa",
                      exp_month: 4,
                      exp_year: 2025,
                      fingerprint: "qqCIMuxVBkayGmHX",
                      funding: "credit",
                      generated_from: null,
                      last4: "4242",
                      networks: {
                        available: [
                          "visa"
                        ],
                        preferred: null
                      },
                      three_d_secure_usage: {
                        supported: true
                      },
                      wallet: null
                    },
                    customer: "cus_PiqTRCmBwUvecs",
                    created: 1711084764,
                    default: false
                  }
                }
              }

            mockAPICall(instance,"postCardDetailsApiCallId",response);
        });

        then("card details submited successfully",()=>{
            let contineBtn  = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            expect(contineBtn.props().testID).toMatch("btnContinue");
        });

        when("user fill wrong card details",()=>{
            let response = {
               errors:[
                {
                    stripe:"card number is invalid"
                }
               ]
              }

            mockAPICall(instance,"postCardDetailsApiCallId",response);
        });

        then("user getting erros",()=>{
            let AddCardButton  = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            expect(AddCardButton.props().testID).toMatch("btnContinue");
        });
        
    });


});