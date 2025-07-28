//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"
import AsyncStorage from '@react-native-community/async-storage';
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import CandidateList from "../../src/CandidatesList"

const screenProps = {
    navigation: {
        navigate: jest.fn(),
        goBack: jest.fn()
    },
    id: "CandidateList",
    route:{
        params:{
            jobId: 1424,
        }
    }
}

const feature = loadFeature('./__tests__/features/candidateList-scenario.feature');

defineFeature(feature, (test) => {

    beforeEach(() => {
    });

    test('User navigates to CandidateList', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: CandidateList;

        given('I am a User loading CandidateList', () => {
            exampleBlockA = shallow(<CandidateList {...screenProps} />);
        });

        when('I navigate to the CandidateList', () => {
            instance = exampleBlockA.instance() as CandidateList
        });

        then('CandidateList will load with out errors', () => {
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
                [
                    {
                        id: 7280,
                        name: "test test",
                        email: "avi04427@gmail.com",
                        status: "applied",
                        profile_picture: {
                            url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/977/tree-736885_1280.jpg"
                        },
                        experience_in_years: "2"
                    },
                    {
                        id: 10941,
                        name: "Rahul Roy",
                        email: "ocrtest58@gmail.com",
                        status: "viewed",
                        profile_picture: {
                            url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1521/tree-736885_1280.jpg"
                        },
                        experience_in_years: "2"
                    },
                    {
                        id: 12191,
                        name: "Rahul Roy",
                        email: "ocrtest60@gmail.com",
                        status: "shortlisted",
                        profile_picture: {
                            url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1653/tree-736885_1280.jpg"
                        },
                        experience_in_years: "2"
                    },
                    {
                        id: 12191,
                        name: "Rahul Roy",
                        email: "ocrtest60@gmail.com",
                        status: "",
                        profile_picture: {
                            url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1653/tree-736885_1280.jpg"
                        },
                        experience_in_years: "2"
                    }
                ]
            );

            msgTransSucessRestAPI.messageId = "apiGetCandidateListCallId";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
            //test ui renderr
            const candidateFlatList = exampleBlockA.find({
                testID: "candidateFlatlist",
            });
            const firstItem = {
                id: 7280,
                name: "test test",
                email: "avi04427@gmail.com",
                status: "applied",
                profile_picture: {
                    url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/977/tree-736885_1280.jpg"
                },
                experience_in_years: "2"
            }
            const secondItem = {
                id: 10941,
                name: "Rahul Roy",
                email: "ocrtest58@gmail.com",
                status: "viewed",
                profile_picture: {
                    url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1521/tree-736885_1280.jpg"
                },
                experience_in_years: "2"
            }
            const thirdItem = {
                id: 12191,
                name: "Rahul Roy",
                email: "ocrtest60@gmail.com",
                status: "shortlisted",
                profile_picture: {
                    url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1653/tree-736885_1280.jpg"
                },
                experience_in_years: "2"
            }
            const fourthItem = {
                id: 12191,
                name: "Rahul Roy",
                email: "ocrtest60@gmail.com",
                status: "rejected",
                profile_picture: {
                    url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1653/tree-736885_1280.jpg"
                },
                experience_in_years: "2"
            }
            const fifthItem = {
                id: 12191,
                name: "Rahul Roy",
                email: "ocrtest60@gmail.com",
                status: "",
                profile_picture: {
                    url: "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/1653/tree-736885_1280.jpg"
                },
                experience_in_years: "2"
            }
            candidateFlatList.props().renderItem({ item: firstItem, index: 0 })
            candidateFlatList.props().renderItem({ item: secondItem, index: 1 })
            candidateFlatList.props().renderItem({ item: thirdItem, index: 2 })
            candidateFlatList.props().renderItem({ item: fourthItem, index: 3 })
            candidateFlatList.props().renderItem({ item: fifthItem, index: 4})
            candidateFlatList.props().keyExtractor({ id: 1 });
            candidateFlatList.props().ItemSeparatorComponent();
            candidateFlatList.props().ListEmptyComponent();
            expect(exampleBlockA).toBeTruthy();
        });

        then('CandidateList will load with error', () => {
            //call api
            const msgTransSucessRestAPI = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: "No Jobseeker applied for this joblisting yet."
                }
            );

            msgTransSucessRestAPI.messageId = "apiGetCandidateListCallId";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
        });

        then('I can select the button with with out errors', () => {
            const candidateListSearchBar = exampleBlockA.find({ testID: "candidateListSearchBar" });
            candidateListSearchBar.props().onChangeText("test");
        });

        then('I can leave the screen with out errors', () => {
            const btnCandidateListGoBack = exampleBlockA.find({ testID: "btnCandidateListGoBack" });
            btnCandidateListGoBack.props().onPress();
        });
    });
});