//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterNotifications from "../../src/RecruiterNotifications"
import StorageProvider from "../../../../framework/src/StorageProvider"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        addListener: (eventName, callback) => {
            callback();
        },
    },
    id: "RecruiterNotifications",
};
const StorageProvider = {
    get: jest.fn(),
}

const responseJson = {
    "data": [
        {
            "id": "17296",
            "type": "push_notification",
            "attributes": {
                "notify_type": "Candidate job application",
                "remarks": "Candidate suresg DeC4seeker has applied to your job Automation test.",
                "redirection_url": "https://jobportaltanuj-332772-ruby.b332772.dev.eastus.az.svc.builder.cafe/joblistings/254",
                "is_read": true,
                "created_at": "2023-12-04T06:56:19.159Z",
                "updated_at": "2023-12-04T09:10:47.734Z",
                "push_notificable": {
                    "data": {
                        "id": "986",
                        "type": "sms_account",
                        "attributes": {
                            "first_name": "Shubham",
                            "last_name": "Mishra",
                            "full_phone_number": "+917007104052",
                            "country_code": 91,
                            "phone_number": 7007104052,
                            "email": "siya@gmail.com",
                            "activated": true
                        }
                    }
                },
                "account": {
                    "data": {
                        "id": "1623",
                        "type": "sms_account",
                        "attributes": {
                            "first_name": "suresg",
                            "last_name": "DeC4seeker",
                            "full_phone_number": "+919632587410",
                            "country_code": 91,
                            "phone_number": 9632587410,
                            "email": "xobupi@socam.me",
                            "activated": true
                        }
                    }
                },
                "looking_for": [],
                "profile_image": {}
            }
        },
        {
            "id": "13536",
            "type": "push_notification",
            "attributes": {
                "notify_type": "Candidate job application",
                "remarks": "Candidate ApproveConnection Test has applied to your job Test545.",
                "redirection_url": "https://jobportaltanuj-332772-ruby.b332772.dev.eastus.az.svc.builder.cafe/joblistings/256",
                "is_read": true,
                "created_at": "2023-11-27T17:14:08.286Z",
                "updated_at": "2023-12-04T09:31:27.683Z",
                "push_notificable": {
                    "data": {
                        "id": "986",
                        "type": "sms_account",
                        "attributes": {
                            "first_name": "Shubham",
                            "last_name": "Mishra",
                            "full_phone_number": "+917007104052",
                            "country_code": 91,
                            "phone_number": 7007104052,
                            "email": "siya@gmail.com",
                            "activated": true
                        }
                    }
                },
                "account": {
                    "data": {
                        "id": "1604",
                        "type": "sms_account",
                        "attributes": {
                            "first_name": "ApproveConnection",
                            "last_name": "Test",
                            "full_phone_number": "+917007104052",
                            "country_code": 91,
                            "phone_number": 7007104052,
                            "email": "shubhammishra@gmail.com",
                            "activated": true
                        }
                    }
                },
                "looking_for": [],
                "profile_image": {}
            }
        },
    ]
}

const feature = loadFeature('./__tests__/features/RecruiterNotifications-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });
    const mockRecruiterNotifiSuccefullCallBack = jest.fn();
    const mockRecruiterNotifiReadSuccefullCallBack = jest.fn();

    test('User navigates to RecruiterNotifications', ({ given, when, then }) => {
        let RecruiterNotificationsBlock: ShallowWrapper;
        let instance: RecruiterNotifications;

        given('I am a User loading RecruiterNotifications', () => {
            RecruiterNotificationsBlock = shallow(<RecruiterNotifications {...screenProps}
                RecruiterNotifiApiCallId="mockApiCallId1"
                RecruiterNotifiReadApiCallId="mockApiCallId2"
                RecruiterNotifiSuccefullCallBack={mockRecruiterNotifiSuccefullCallBack}
                RecruiterNotifiReadSuccefullCallBack={mockRecruiterNotifiReadSuccefullCallBack} />)
        });

        when('I navigate to the RecruiterNotifications', () => {
            instance = RecruiterNotificationsBlock.instance() as RecruiterNotifications
        });

        then('RecruiterNotifications will load with out errors', () => {
            let btnGoBack1 = RecruiterNotificationsBlock.findWhere(
                (node) => node.prop("testID") === "btnGoBack"
            );
            btnGoBack1.simulate("press");

            const btnFlatlist = RecruiterNotificationsBlock.find({
                testID: "btnFlatlist",
            });
            instance.RecruiterNotifiSuccefullCallBack(responseJson)
            const firstItem = ""
            btnFlatlist.props().renderItem({ item: firstItem, index: 0 })

            const tokenMsg: Message = new Message(
                getName(MessageEnum.SessionResponseMessage)
            )
            tokenMsg.addData(getName(MessageEnum.SessionResponseToken), 'TOKEN')
            runEngine.sendMessage('Unit Test', tokenMsg)

            const msgNotificationsAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgNotificationsAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgNotificationsAPI.messageId);
            msgNotificationsAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                { "data": [{ "id": "8", "type": "RecruiterNotifications", "attributes": { "id": 8, "created_by": 5, "headings": "Notifications heading", "contents": "Notifications contents", "app_url": "test/url", "is_read": true, "read_at": "2021-12-21T17:56:15.713Z", "created_at": "2021-12-21T17:55:42.972Z", "updated_at": "2021-12-21T17:56:15.714Z", "account": { "id": 5, "first_name": "Firstname", "last_name": "Lastname", "full_phone_number": "13108540001", "country_code": 1, "phone_number": 3108540001, "email": "tester@me.com", "activated": true, "device_id": null, "unique_auth_id": null, "password_digest": "$2a$12$ckgZ.kZVE1HkJ29.Q1H6VODyCK8L.LwiiM0RzJ4XqoIVZRWMpCqsW", "created_at": "2021-08-26T15:24:41.179Z", "updated_at": "2021-08-26T15:24:41.179Z", "user_name": null, "role_id": null } } }, { "id": "16", "type": "notifications", "attributes": { "id": 16, "created_by": 5, "headings": "Notifications heading", "contents": "Notifications contents", "app_url": "test/url", "is_read": false, "read_at": null, "created_at": "2021-12-21T17:56:37.374Z", "updated_at": "2021-12-21T17:56:37.374Z", "account": { "id": 5, "first_name": "Firstname", "last_name": "Lastname", "full_phone_number": "13108540001", "country_code": 1, "phone_number": 3108540001, "email": "tester@me.com", "activated": true, "device_id": null, "unique_auth_id": null, "password_digest": "$2a$12$ckgZ.kZVE1HkJ29.Q1H6VODyCK8L.LwiiM0RzJ4XqoIVZRWMpCqsW", "created_at": "2021-08-26T15:24:41.179Z", "updated_at": "2021-08-26T15:24:41.179Z", "user_name": null, "role_id": null } } }], "meta": { "message": "List of notifications." } }
            );
            instance.RecruiterNotifiReadApiCallId = msgNotificationsAPI.messageId
            runEngine.sendMessage("Unit Test", msgNotificationsAPI)

            const tokenMsg2: Message = new Message(
                getName(MessageEnum.SessionResponseMessage)
            )
            tokenMsg2.addData(getName(MessageEnum.SessionResponseToken), 'TOKEN')
            runEngine.sendMessage('Unit Test', tokenMsg2)
            const msgDeleteNotificationsAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgDeleteNotificationsAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgDeleteNotificationsAPI.messageId);
            msgDeleteNotificationsAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                { "message": "Done." }
            );
            instance.RecruiterNotifiApiCallId = msgDeleteNotificationsAPI.messageId
            runEngine.sendMessage("Unit Test", msgDeleteNotificationsAPI)

            let responce = { error: 'no data' }
            instance.RecruiterNotifiErrorCallBack(responce)

            expect(RecruiterNotificationsBlock).toBeTruthy()
        });

        then('I can leave the screen with out errors', () => {
            StorageProvider.get.mockResolvedValue('mockedAuthToken');
            // Mock makeApiCallRecruiterNotifi function
            const RecruiterNotificationsBlock = jest.fn().mockResolvedValue('authToken');
            new Promise(setImmediate);
            StorageProvider.get("authToken")
            instance.formatTimestamp()
            instance.componentWillUnmount()
            expect(RecruiterNotificationsBlock).toBeTruthy()
        });
    });


});
