//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen4 from "../../src/JobSeeker/SignupEditCvScreen5"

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
            professionalQualificationData: {},
        }
    }
  }

const feature = loadFeature('./__tests__/features/signup-edit-cv5-scenario.feature');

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

        then('I can enter course with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'course');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter certificatenumber with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'certificatenumber');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select date of issue with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectDateOfIssue');
            buttonComponent.simulate('press')
        });

        then('I can select date of expiry with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectDateOfExpiry');
            buttonComponent.simulate('press')
        });

        then('I can enter issuing body with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'issuingBody');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({dateEntryIdentifier: {index: 0, field: 'dateOfIssue'}})
            dateTimePickerModal.prop('onConfirm')(mockDate);
            instance.setState({dateEntryIdentifier: {index: 0, field: ''}})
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
            let courseItem0 = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'courseItem0');
            courseItem0.simulate('press')
            courseItem0.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy();
        });

    });
});
