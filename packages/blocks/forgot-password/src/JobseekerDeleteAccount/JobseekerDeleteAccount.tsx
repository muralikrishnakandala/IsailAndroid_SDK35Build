//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, ImageBackground, Image, ScrollView, Modal
} from "react-native";
import Scale from "../../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "../assets";
import { RadioButton, } from 'react-native-paper';

// Customizable Area End

import JobseekerDeleteAccountController, {
    Props,
} from "./JobseekerDeleteAccountController";

export default class JobseekerDeleteAccount extends JobseekerDeleteAccountController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    renderHeader = () => {
        return (
            <View style={styles.HeaderStyle}>
                <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.headerImg} >
                    <View style={styles.editcvheaderstyle}>
                        <TouchableOpacity testID='backButton' onPress={() => this.props.navigation.goBack()} style={{ width: "20%" }}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.headerbackarrow} />
                        </TouchableOpacity>
                        <View style={{ width: "60%", alignItems: "center", alignContent: "center" }}>
                            <Image source={IMG_CONST.iSail} style={styles.editcvheadercenterlogo} />
                        </View>
                        <View style={{ width: "20%" }}>
                            <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    delete_deActivatedFunction = () => {
        return (
            <View style={styles.deleteAccountMain}>
                <Text style={styles.deleteAccountText}>Deactivating or deleting your iSail account</Text>
                <Text style={styles.deleteAccountContent}>
                    If you want to take a break from iSail, you can temporarily deactivate this account.
                    If you want to permanently delete your account,
                    let us know. You can only deactivate your account once a week.
                </Text>

                <View style={styles.deleteMainView}>

                    <View style={styles.deleteSecondMainView}>
                        <Text style={styles.deactivate_deleteText}>Deactivate account</Text>
                        <Text style={styles.deactivate_delete_SecondText}>Deactivating your account is temporary,</Text>
                        <Text style={styles.deactivate_delete_thirdText}>and it means that your profile will be hidden on iSail until you reactivate it through logging in to your iSail account.</Text>
                    </View>
                    <View style={styles.radioMain}>
                        <RadioButton value="first"
                            testID='btnRadioFirst'
                            status={this.state.checked === 'first' ? 'checked' : 'unchecked'}
                            disabled={this.state.checked ? false : true}
                            onPress={() => this.setState({ checked: "first" })}
                            style={{ borderRadius: 50, borderWidth: 2, borderColor: '#000' }}
                            color="#193441" />
                    </View>
                </View>


                <View style={styles.deleteMainView}>
                    <View style={styles.deleteSecondMainView}>
                        <Text style={styles.deactivate_deleteText}>Delete account</Text>
                        <Text style={styles.deactivate_delete_SecondText}>Deleting your account is permanent.</Text>
                        <Text style={styles.deactivate_delete_thirdText}>
                            When you delete your iSail account, your profile, posts, messages and data will be permanently removed. If you’d
                            just like to take a break, you can temporarily deactivate your account.
                        </Text>
                    </View>
                    <View style={styles.radioMain}>
                        <RadioButton value="second"
                            testID='btnRadioSecond'
                            status={this.state.checked === 'second' ? 'checked' : 'unchecked'}
                            disabled={this.state.checked ? false : true}
                            onPress={() => this.setState({ checked: 'second' })}
                            style={{ borderRadius: 50, borderWidth: 2, borderColor: '#000' }}
                            color="#193441" />
                    </View>
                </View>

            </View>
        )
    }


    continueButton = () => {
        return (
            <View style={{ top: Scale(30), paddingBottom: Scale(30), }}>
                <View style={{ paddingBottom: Scale(30) }}>
                    <TouchableOpacity style={styles.applyNowView} testID={"btnSave"} onPress={() => this.functionOfContinueButton()}>
                        <Text style={styles.saveTxt}>Continue</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.cancelView} testID={"btnCancel"}
                        onPress={() => { this.props.navigation.goBack() }}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }

    popUpModelJobseekerDelete = () => {
        return (
            <Modal
                testID="modelid"
                visible={this.state.modalVisible}
                onRequestClose={() => {
                    this.setState({ modalVisible: false });
                }}
                transparent={true}
                animationType="fade"
            >
                <View style={styles.jobseekerModelmain}>
                    <View style={styles.jobseekerModelsecond}>
                        <View>
                            <Image source={IMG_CONST.postAddSuccess} style={styles.jobseekerImage} />
                            {this.state.checked === "second" ?
                                <Text style={{ fontSize: 14, fontWeight: '600' }}>Account Deleted Successfully!</Text>
                                :
                                <Text style={{ fontSize: 14, fontWeight: '600' }}>Account Deactivate Successfully!</Text>
                            }
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss}>
                        {this.renderHeader()}
                        <ScrollView bounces={false}>
                            {this.delete_deActivatedFunction()}
                            {this.continueButton()}
                            {this.popUpModelJobseekerDelete()}
                        </ScrollView>
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView: { flex: 1 },
    backgroundCss: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center', marginBottom: Scale(-30) },
    renderHeaderTouchable: {
        top: Scale(4), position: 'absolute',
        zIndex: 999, justifyContent: 'center',
        marginTop: Scale(35), marginLeft: Scale(5)
    },

    backgroundHeaderCss: { height: Scale(164), width: '100%' },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    saveTxt: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    cancelText: {
        color: '#193441',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    applyNowView: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(60)
    },
    cancelView: {
        padding: Scale(16), width: '90%',
        borderColor: "#000", borderWidth: 1, alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(12)
    },
    deleteAccountMain: {
        width: "90%",
        alignSelf: 'center', top: Scale(30)
    },
    deleteAccountText: {
        fontSize: Scale(24),
        fontWeight: '700',
        color: "#193441"
    },
    deleteAccountContent: {
        marginTop: Scale(15),
        fontSize: 12, fontWeight: '400', color: "#193441"
    },
    deleteMainView: {
        padding: Scale(15),
        width: "100%",
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(20),
        marginTop: Scale(24),
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    deleteSecondMainView: {
        width: "80%",
        alignSelf: 'center'
    },
    deactivate_deleteText: {
        color: "#142732",
        fontSize: Scale(14),
        fontWeight: '600',
        textAlign: 'justify'
    },
    deactivate_delete_SecondText: {
        color: "#4B5C66",
        fontSize: Scale(12),
        fontWeight: '600',
        marginTop: Scale(4),
        textAlign: 'justify'
    },
    deactivate_delete_thirdText: {
        color: "#4C5D67",
        fontSize: Scale(12),
        fontWeight: '400',
        marginTop: Scale(1)
    },
    radioMain: {
        alignSelf: 'center'
    },
    jobseekerModelmain: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#00000060"
    },
    jobseekerModelsecond: {
        width: Scale(320),
        justifyContent: "space-around",
        height: Scale(150), borderRadius: Scale(15),
        alignItems: "center",
        backgroundColor: "#fff"
    },
    jobseekerImage: {
        width: 50, height: 50,
        alignSelf: 'center',
        marginBottom: Scale(15)
    },
    HeaderStyle: { marginBottom: Scale(-25) },
    headerImg: {
        height: Scale(150),
        width: "100%",
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
        justifyContent: "center",
        paddingTop: Scale(40),
    },
    editcvheaderstyle: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: Scale(-30),
        marginHorizontal: Scale(20),
        paddingHorizontal: Scale(14),
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
    },
    headerbackarrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    editcvheadercenterlogo: {
        height: Scale(32),
        width: Scale(70)
    },
})
// Customizable Area End