//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen4 from "../../src/JobSeeker/SignupEditCvScreen4"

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
    id: "asdf",
    route: {
        params: {
            profileData: {},
            passPortAndVisaData: {},
            seamanBookData: {},
            professionalQualificationData: {}
        }
    }
  }

const feature = loadFeature('./__tests__/features/signup-edit-cv4-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen4WrapperRegistration:ShallowWrapper;
        let instance:SignupEditCvScreen4; 

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen4WrapperRegistration = shallow(<SignupEditCvScreen4 {...screenProps}/>)
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy()  
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen4WrapperRegistration.instance() as SignupEditCvScreen4
        });

        then('I can go back with out errors', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can enter authority with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.find('TextInput[testID="authority_0"]');
            txtInputComponent.simulate('changeText', 'bio')
        });

        then('I can enter grade with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.find('TextInput[testID="grade_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter numberid with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.find('TextInput[testID="numberid_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select date of issue with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.find('TouchableOpacity[testID="selectDateOfIssue_0"]');
            buttonComponent.simulate('press')
        });

        then('I can select date of expiry with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.find('TouchableOpacity[testID="selectDateOfExpiry_0"]');
            buttonComponent.simulate('press')
        });

        then('I can select date of revalidated with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.find('TouchableOpacity[testID="selectDateOfRevalidated_0"]');
            buttonComponent.simulate('press')
        });

        then('I can enter country of issue with out error', () => {
            // let txtInputComponent = SignupEditCvScreen4WrapperRegistration.find('TextInput[testID="countryOfIssue_0"]');
            // txtInputComponent.simulate('changeText', 'asdf')
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({dateInputIdentifier: {index: 0, field: 'dateOfIssue'}})
            dateTimePickerModal.prop('onConfirm')(mockDate);
            instance.setState({dateInputIdentifier: {index: 0, field: 'dateOfExpiry'}})
            dateTimePickerModal.prop('onConfirm')(mockDate);
        });

        then('I can select add another with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'addAnother');
            txtInputComponent.simulate('press')
        });

        then('I can select next with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            txtInputComponent.simulate('press')
        });

        then('I can leave the screen with out errors', () => {
            let licenseItem0 = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'licenseItem0');
            licenseItem0.simulate('press')
            licenseItem0.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy();
        });

    });
});
