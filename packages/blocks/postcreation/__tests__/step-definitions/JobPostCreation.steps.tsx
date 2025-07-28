//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";
import JobPostCreation from "../../src/Recruiter/JobPostCreation"
jest.useFakeTimers()
const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        addListener: jest.fn((event, callback) => {
            if (event === 'focus') {
                callback(); // Simulate focus event
            }
        })
    },
    id: "JobPostCreation"
}

const feature = loadFeature('./__tests__/features/JobPostCreation-scenario.feature');
const jestConsole = console;
defineFeature(feature, (test) => {


    beforeEach(() => {
        global.console = require('console');
        jest.resetModules();
        jest.spyOn(React, 'createRef').mockReturnValueOnce({ current: {setText:jest.fn()} });
        jest.spyOn(React, 'createRef').mockReturnValueOnce({ current: {setText:jest.fn()} });
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to JobPostCreation', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobPostCreation;

        given('I am a User loading JobPostCreation', () => {
            exampleBlockA = shallow(<JobPostCreation {...screenProps} />);
        });

        when('I navigate to the JobPostCreation', () => {
            instance = exampleBlockA.instance() as JobPostCreation
            instance.removeAllField();
            instance.setState({
                openPosition: "Other",
                typeOfShip: "Other"
            })
        });

        then('JobPostCreation will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
            let openPositionOtherInput = exampleBlockA.findWhere((node) => node.prop('testID') === "openPositionOtherTestID");
            openPositionOtherInput.props().onChangeText("test")

            let typeOfShipOtherInput = exampleBlockA.findWhere((node) => node.prop('testID') === "typeOfShipOtherTestID");
            typeOfShipOtherInput.props().onChangeText("test")

            instance.renderHeadEditRecJobCreation();
            instance.renderEditCvFormRecJobCreation();
            instance.renderContinueRecJobCreation();
            const responce = {
                id: 1,
                data: [
                    {
                        attributes: {
                            name: "test"
                        },
                        id: "1"
                    }
                ]
            }

            instance.getCategoriesSuccefullCallBack(responce);
            instance.getCategories();
            instance.getSubCategories();
            instance.onPostJob();
        });

        then('I can go back with out errors', () => {
            let selectTo = exampleBlockA.findWhere((node) => node.prop('testID') === 'selectTo');
            selectTo.simulate('press')

            let btnApplyJobData = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyJobData');
            btnApplyJobData.simulate('press')
            let btnApplyJobData1 = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyJobData1');
            btnApplyJobData1.simulate('press')

            let typeOfShip = exampleBlockA.findWhere((node) => node.prop('testID') === 'typeOfShip');
            typeOfShip.props().onChange({ label: "test", value: "test" })
            typeOfShip.props().renderItem({ label: "test", value: "test" })
        });

        then('I can select Apply Now with out errors', () => {
            let openPosition = exampleBlockA.findWhere((node) => node.prop('testID') === "openPosition");

            openPosition.props().onChange({ label: "test", value: "test" })

            let bloodGroup = exampleBlockA.findWhere((node) => node.prop('testID') === "bloodGroup");
            bloodGroup.simulate('ChangeText', 'location');
           
            let startDate = exampleBlockA.findWhere((node) => node.prop('testID') === "startDate");
            startDate.simulate('ChangeText', 'startDate');
            let eyeColor = exampleBlockA.findWhere((node) => node.prop('testID') === "eyeColor");
            eyeColor.simulate('ChangeText', 'salary');
            let hairColor = exampleBlockA.findWhere((node) => node.prop('testID') === "hairColor");
            hairColor.simulate('ChangeText', 'jobDuretion');



            instance.makeApiCallRecJobCreation();
            instance.setState({ modalVisible: true });
            instance.setState({ modalVisible: false })
            let responce = "abc";
            instance.getPostDataSuccesscallBack(responce)
            let jobTypeRadio1 = exampleBlockA.findWhere((node) => node.prop('testID') === '1jobTypeRadio');
            jobTypeRadio1.simulate('press')
            let jobTypeRadio2 = exampleBlockA.findWhere((node) => node.prop('testID') === '2jobTypeRadio');
            jobTypeRadio2.simulate('press')
            let jobTypeRadio3 = exampleBlockA.findWhere((node) => node.prop('testID') === '3jobTypeRadio');
            jobTypeRadio3.simulate('press')
        });

        then('I can select share with out errors', () => {
            let selectedCurrency = "abc"
            instance.handleCurrencyJobPostChange(selectedCurrency)
        });

        then('I can leave the screen with out errors', () => {
            instance.timeOutFunction();
            instance.timeOutNavigationFunction()
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });

        when("I enter the duration of jobDuretion",()=>{
            let jobDuretion = exampleBlockA.findWhere((node) => node.prop('testID') === 'hairColor');
            jobDuretion.simulate("changeText","9898")
            jobDuretion.simulate("changeText","fgg")
        })
        then("i can see alert to enter jobDuretionin number",()=>{
            let jobDuretion = exampleBlockA.findWhere((node) => node.prop('testID') === 'hairColor');
expect(jobDuretion.props().value).toBe("9898")
        })

        when("User select the currency", () => {
            let currentPswrdBtn = exampleBlockA.findWhere(
              (node) => node.prop("data-test-id") === "currancyTestID"
            );
            currentPswrdBtn.simulate("change",  { value: "AED" } );
          });
       

        then("Currency get selected", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "currancyTestID"
            );
            expect(btnSubmitOTP.props().value).toEqual("AED");
        });

        when("User click on the currency list", () => {
            exampleBlockA.findWhere((node) => node.prop("data-test-id") === "currancyTestID"
            ).prop('renderItem')({ lable: "KYD", value: "KYD" });
        });

        then("Currency list get rendered on the screen", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("data-test-id") === "currancyTestID"
            );
            expect(btnSubmitOTP.props().value).toEqual("AED");
        });

        when("User select the category", () => {
            let currentPswrdBtn = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "categoryTestId"
            );
            currentPswrdBtn.simulate("change", { value: "On-Shore" });
        });

        then("Category get selected", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "categoryTestId"
            );
            expect(btnSubmitOTP.props().value).toEqual("On-Shore");
        });

        when("User click on the category list", () => {
            exampleBlockA.findWhere((node) => node.prop("testID") === "categoryTestId"
            ).prop('renderItem')({ lable: "On-Shore", value: "On-Shore" });
        });

        then("Category list get rendered on the screen", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "categoryTestId"
            );
            expect(btnSubmitOTP.props().value).toEqual("On-Shore");
        });
       
        when("User click on the category list", () => {
            exampleBlockA.findWhere((node) => node.prop("testID") === "categoryTestId"
            ).prop('renderItem')({ lable: "On-Shore", value: "On-Shore" });
        });

        then("Category list get rendered on the screen", () => {
            let btnSubmitOTP = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "categoryTestId"
            );
            expect(btnSubmitOTP.props().value).toEqual("On-Shore");
        });
       
    });
});
