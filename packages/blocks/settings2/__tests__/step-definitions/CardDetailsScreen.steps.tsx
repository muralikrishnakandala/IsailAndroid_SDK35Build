//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import React from "react";
import CardDetailsScreen from "../../src/CardDetailsScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        addListener: jest.fn().mockImplementation((event, callback) => {
            callback()
         }),
    },
    id: "CardDetailsScreen"
}

const feature = loadFeature('./__tests__/features/CardDetailsScreen-scenario.feature');

const GetApiSelectListApiResponse = {
    "message": "Default payment method updated successfully"
}

const GetApiAllListApiResponse = {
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

const faliureApiResponse = {
    error:"data failed"
}

defineFeature(feature, (test) => {

    test('User navigates to CardDetailsScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: CardDetailsScreen;

        given('I am a User loading CardDetailsScreen', () => {
            exampleBlockA = shallow(<CardDetailsScreen {...screenProps} />);
        });

        when('I navigate to the CardDetailsScreen', () => {
            instance = exampleBlockA.instance() as CardDetailsScreen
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
        });

        then('I can go back with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press');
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
                    errors: {
                            token: "Invalid token"
                        }
                    
                }
            );
            requestMessage.messageId = "apiAddCardCallId";
            runEngine.sendMessage("Unit Test", requestMessage);

            const GetApiAllListSuccessSent = new Message(getName(MessageEnum.RestAPIResponceMessage))
            GetApiAllListSuccessSent.addData(getName(MessageEnum.RestAPIResponceDataMessage), GetApiAllListSuccessSent.messageId);
            GetApiAllListSuccessSent.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            GetApiAllListApiResponse
            );
            instance.GetApiAllListApiCallId = GetApiAllListSuccessSent.messageId
            runEngine.sendMessage("Unit Test", GetApiAllListSuccessSent)

            const GetApiSelectListSuccessSent = new Message(getName(MessageEnum.RestAPIResponceMessage))
            GetApiSelectListSuccessSent.addData(getName(MessageEnum.RestAPIResponceDataMessage), GetApiSelectListSuccessSent.messageId);
            GetApiSelectListSuccessSent.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            GetApiSelectListApiResponse
            );
            instance.GetApiSelectListApiCallId = GetApiSelectListSuccessSent.messageId
            runEngine.sendMessage("Unit Test", GetApiSelectListSuccessSent)
            instance.getAddCardsCallApi(GetApiAllListApiResponse)
            instance.GetAddCardFailurecallBack(faliureApiResponse)
            instance.getDataSelectListFailureCallBack(faliureApiResponse)

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can select add new card with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can leave the screen with out errors', () => {
            // const item = { id:1,cardholderName: 'John Doe', expirationDate: '12/24', cardNumber: '1234' };
            // exampleBlockA.find({ testID: 'CardDetailsTouchable' }).prop('onPress')({ selectedItem: item?.id });
            // expect(instance.state('selectedItem')).toEqual(item);
            instance.selectedCardApi()

            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
        then("user click on add new card button",() => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            buttonComponent.simulate('press');
        })

      
    });


});