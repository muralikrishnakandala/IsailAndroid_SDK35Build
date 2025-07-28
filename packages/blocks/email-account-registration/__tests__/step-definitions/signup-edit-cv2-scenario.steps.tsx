//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen2 from "../../src/JobSeeker/SignupEditCvScreen2"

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
        }
    }
}

const feature = loadFeature('./__tests__/features/signup-edit-cv2-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen2WrapperRegistration: ShallowWrapper;
        let instance: SignupEditCvScreen2;

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen2WrapperRegistration = shallow(<SignupEditCvScreen2 {...screenProps} />)
            expect(SignupEditCvScreen2WrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen2WrapperRegistration.instance() as SignupEditCvScreen2
        });

        then('I can go back with out errors', () => {
            let buttonComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can enter sid with out error', () => {
            let txtInputComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'sid');
            txtInputComponent.simulate('changeText', 'bio')
        });

        then('I can enter passport with out error', () => {
            let txtInputComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'passport');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select expiry with out error', () => {
            let buttonComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectExpiry');
            buttonComponent.simulate('press')
        });

        then('I can enter US visa detail with out error', () => {
            let txtInputComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'USVisa');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter seaman number with out error', () => {
            let txtInputComponent = SignupEditCvScreen2WrapperRegistration.find('TextInput[testID="seamanNumber_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter place of issue with out error', () => {
            instance.renderItemEditCV2({name:"test"})
            instance.editCVScreen2Error("test")
        });

        then('I can select issue date with out error', () => {
            let buttonComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'addAnother');
            buttonComponent.simulate('press')
        });

        then('I can select expiry date with out error', () => {
            let buttonComponent = SignupEditCvScreen2WrapperRegistration.find('TouchableOpacity[testID="selectExpiryDate_0"]');
           // buttonComponent.simulate('press')
        });

        then('I can select add another with out error', () => {
            let buttonComponent = SignupEditCvScreen2WrapperRegistration.find('TouchableOpacity[testID="selectExpiryDate_0"]');
            buttonComponent.simulate('press')
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({ dateInputIdentifier: { index: 0, field: "issue_date" } })
            dateTimePickerModal.prop('onConfirm')(mockDate);
            instance.setState({ dateInputIdentifier: "expiry_date" })
            dateTimePickerModal.prop('onConfirm')(mockDate);
        });

        then('I can select next with out error', () => {
            instance.setState({
                passport_number: "",
            })
            let txtInputComponent = SignupEditCvScreen2WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            txtInputComponent.simulate('press')
        });

        then('I can leave the screen with out errors', () => {
            let seamanBookItem0 = SignupEditCvScreen2WrapperRegistration.find('TouchableOpacity[testID="seamanBookItem0"]');
            seamanBookItem0.simulate('press')
            seamanBookItem0.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen2WrapperRegistration).toBeTruthy();
        });

    });
});
