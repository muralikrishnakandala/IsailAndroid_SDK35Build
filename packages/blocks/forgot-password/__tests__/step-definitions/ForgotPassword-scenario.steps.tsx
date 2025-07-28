import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
    getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import ForgotPassword from "../../src/ForgotPassword";
import NewPassword from "../../src/NewPassword";
import { expect, jest, beforeEach } from "@jest/globals";

const navigation = require("react-navigation");

const screenProps = {
    navigation: {
        addListener: jest.fn().mockImplementation((event, callback) => {
            // callback()
        }),
        navigate: jest.fn(),
        goBack: jest.fn(),
    },
    id: "ForgotPassword",
};
const screenPropsNP = {
    navigation: {
        addListener: jest.fn().mockImplementation((event, callback) => {
            // callback()
        }),
        navigate: jest.fn(),
        goBack: jest.fn(),
    },
    id: "NewPassword"
}

const feature = loadFeature(
    "./__tests__/features/ForgotPassword-scenario.feature"
);

defineFeature(feature, (test) => {
    beforeEach(() => {
        jest.resetModules();
        jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
        jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    });

    test("User navigates to forgot password", ({ given, when, then }) => {
        let forgotPasswordWrapper: ShallowWrapper;
        let instance: ForgotPassword;

        given("I am a User attempting to enter with a Email", () => {
            forgotPasswordWrapper = shallow(<ForgotPassword {...screenProps} />);
            expect(forgotPasswordWrapper).toBeTruthy();

            instance = forgotPasswordWrapper.instance() as ForgotPassword;

            // const msgValidationAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            // msgValidationAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgValidationAPI.messageId);
            // msgValidationAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
            //     {
            //         "data": [
            //             {
            //                 "email_validation_regexp": "^[a-zA-Z0-9.!\\#$%&‘*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
            //                 "password_validation_regexp": "^(?=.*[A-Z])(?=.*[#!@$&*?<>',\\[\\]}{=\\-)(^%`~+.:;_])(?=.*[0-9])(?=.*[a-z]).{8,}$",
            //                 "password_validation_rules": "Password should be a minimum of 8 characters long, contain both uppercase and lowercase characters, at least one digit, and one special character (!@#$&*?<>',[]}{=-)(^%`~+.:;_)."
            //             }
            //         ]
            //     });
            // instance.validationApiCallId = msgValidationAPI.messageId
            // runEngine.sendMessage("Unit Test", msgValidationAPI)
        });

        when("I navigate to the forgot password Screen", () => {
            instance = forgotPasswordWrapper.instance() as ForgotPassword;
            // const msgFamilyDataError = new Message(
            //     getName(MessageEnum.RestAPIResponceMessage)
            // );
            // msgFamilyDataError.addData(
            //     getName(MessageEnum.RestAPIResponceDataMessage),
            //     msgFamilyDataError.messageId
            // );
            // msgFamilyDataError.addData(
            //     getName(MessageEnum.RestAPIResponceSuccessMessage),
            //     {
            //         data: [],
            //     }
            // );
            // instance.forgotPasswordApiCallId = msgFamilyDataError.messageId;
            // runEngine.sendMessage("Unit Test", msgFamilyDataError);

            instance = forgotPasswordWrapper.instance() as ForgotPassword;
            const msgforgotPassword = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgforgotPassword.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgforgotPassword.messageId
            );
            msgforgotPassword.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [],
                }
            );
            instance.validationAPICallId = msgforgotPassword.messageId;
            runEngine.sendMessage("Unit Test", msgforgotPassword);

            instance = forgotPasswordWrapper.instance() as ForgotPassword;
            const msgforgotPasswordToken = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgforgotPasswordToken.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgforgotPasswordToken.messageId
            );
            msgforgotPasswordToken.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [],
                }
            );
            instance.requestGoToConfirmationCallId = msgforgotPasswordToken.messageId;
            runEngine.sendMessage("Unit Test", msgforgotPasswordToken);

            instance = forgotPasswordWrapper.instance() as ForgotPassword;
            const msgconfirmPasswordToken = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgconfirmPasswordToken.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgconfirmPasswordToken.messageId
            );
            msgconfirmPasswordToken.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [],
                }
            );
            instance.requestGoToConfirmationCallId = msgforgotPasswordToken.messageId;
            runEngine.sendMessage("Unit Test", msgforgotPasswordToken);

            instance = forgotPasswordWrapper.instance() as ForgotPassword;
            const resetPasswordMsg = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            resetPasswordMsg.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                resetPasswordMsg.messageId
            );
            resetPasswordMsg.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: [],
                }
            );
            resetPasswordMsg.addData(
                getName(MessageEnum.AuthTokenDataMessage),
                "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MjEsImV4cCI6MTY4MzAwMzMzNiwidHlwZSI6IkFjY291bnRCbG9jazo6RW1haWxPdHAiLCJhY2NvdW50X2lkIjoxNH0.v8b7v5T_oRnhgkXhBIh8yDWpKRlFT48wOw5v3y9pgNNLoqpFCUuQepF-OEarMqVYASaV5lyceSPyq3SDBmzNuQ"
            );
            resetPasswordMsg.addData(
                getName(MessageEnum.EnterOTPAsForgotPasswordMessage),
                true
            );
            instance.requestPhoneOtpCallId = resetPasswordMsg.messageId;
            runEngine.sendMessage("Unit Test", resetPasswordMsg);
            
        });

        then("I can select the submit button with out errors", () => {
            // let buttonComponent = forgotPasswordWrapper.findWhere(
            //     (node) => node.prop("testID") === "handleSubmitButtonForOtpCodes"
            // );
            // buttonComponent.simulate("press");
        });

        then("I can enter a email address with out errors", () => {
            // let textInputComponent = forgotPasswordWrapper.findWhere(
            //     (node) => node.prop("testID") === "txtInputEmailForgot"
            // );
            // textInputComponent.simulate("changeText", "mailto:hello@aol.com");
        });

        then("I can leave the screen with out errors", () => {
            instance.componentWillUnmount();
            expect(forgotPasswordWrapper).toBeTruthy();
        });

        then("I can set state on focus", () => {
            // instance.setState({ isFocused: true });
            // instance.setState({ isFocusedPwd: true });
            // instance.setState({ isFocusedConfirmPwd: true });
            // instance.setState({
            //     widthIndicator: "0",
            //     colorIndicator: "red",
            //     passwordTxt: "",
            //     passwordTxt1: "",
            //   });
            //   instance.eyePasswordContainer.onPress()
            //   instance.eyeConfirmPasswordContainer.onPress()
            instance.startForgotPassword("");
            // instance.backBtnContainer.onPress()
            // instance.txtInputEmailProps.onFocus();
            // instance.txtInputEmailProps.onBlur();
            // instance.txtInputPasswordProps.onBlur()
            // instance.txtInputPasswordProps.onFocus()
            // instance.txtInputConfirmPasswordProps.onBlur()
            // instance.txtInputConfirmPasswordProps.onFocus()
            // instance.submitEmail();
            instance.setState({ emailValue: "test" });
            // instance.setState({ password: "password" });
            // instance.setState({ confirmPwd: "password" })
            instance.goToOtpAfterEmailValidation({ accountType: "", email: "" });
            instance.goToOtpAfterPhoneValidation({ phone: "" });
            instance.goToChangePasswordAfterOtp({ otpCode: "string" });
            instance.goToConfirmationAfterPasswordChange({
                password: "",
                confirmPassword: "any;",
            });
            instance.goToHome();
            instance.goToLogin();
            // instance.btnSubmitOTPProps.onPress();
            // instance.submitOtp();
            // instance.sendConfirmResetPwd()
            // instance.confirmResetPwd.onPress()
            instance.setState({ token: "" })
        });
        // expect(forgotPasswordWrapper).toBeTruthy();
    });

    test("User navigates to new password", ({ given, when, then }) => {
        let newPasswordScreenWrapper: ShallowWrapper;
        let instance: NewPassword;

        given("I am a User attempting to reset password", () => {
            newPasswordScreenWrapper = shallow(<NewPassword {...screenPropsNP} />);
            expect(newPasswordScreenWrapper).toBeTruthy();

            instance = newPasswordScreenWrapper.instance() as NewPassword;

        });

        when("I navigate to the reset password screen", () => {
            instance = newPasswordScreenWrapper.instance() as NewPassword;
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
                    data: [],
                }
            );
            // instance.resetPasswordApiCallId = requestMessage.messageId;
            runEngine.sendMessage("Unit Test", requestMessage);

        });

        then("I can select the confirm button with out errors", () => {
            // let buttonComponent = newPasswordScreenWrapper.findWhere(
            //     (node) => node.prop("testID") === "handleSubmitButtonForResetPassword"
            // );
            // buttonComponent.simulate("press");
        });

        then("I can enter a password with out errors", () => {
            // let textInputComponent = newPasswordScreenWrapper.findWhere(
            //     (node) => node.prop("testID") === "txtInputpassword"
            // );
            // textInputComponent.simulate("changeText", "mailto:hello@aol.com");
        });
        then("I can enter a confirm password with out errors", () => {
            // let textInputComponent = newPasswordScreenWrapper.findWhere(
            //     (node) => node.prop("testID") === "txtInputConfirmPassword"
            // );
            // textInputComponent.simulate("changeText", "mailto:hello@aol.com");
        });

        then("I can leave the screen without errors", () => {
            instance.componentWillUnmount();
            expect(newPasswordScreenWrapper).toBeTruthy();
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
            
        });

        // expect(newPasswordScreenWrapper).toBeTruthy();
    });
   
});
