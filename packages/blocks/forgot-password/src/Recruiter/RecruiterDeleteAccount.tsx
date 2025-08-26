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

import RecruiterDeleteAccountController, {
    Props,
} from "./RecruiterDeleteAccountController";

export default class RecruiterDeleteAccount extends RecruiterDeleteAccountController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    popUpModelRecDeleteAccount = () => {
        return (
            <Modal
                transparent={true}
                animationType="fade"
                testID="modelid"
                visible={this.state.modalVisible}
                onRequestClose={() => {
                    this.setState({ modalVisible: false });
                }}>
                <View style={styles.modelMainView}>
                    <View style={styles.modelMainViewNew}>
                        <View>
                            <Image source={IMG_CONST.postAddSuccess} style={styles.modelImage} />
                            {this.state.checked === "first" ?
                                <Text style={{ fontSize: 14, fontWeight: '600' }}>Account Deactivate Successfully!</Text>
                                :
                                <Text style={{ fontSize: 14, fontWeight: '600' }}>Account Deleted Successfully!</Text>
                            }
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    renderHeaderRecruiter = () => {
        return (
            <View style={styles.HeaderStyle}>
                                     <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.headerImg} >
                                         <View style={styles.editcvheaderstyle}>
                                             <TouchableOpacity testID='backButton' onPress={() => this.props.navigation.goBack()} style={{ width: "20%" }}>
                                                 <Image source={IMG_CONST.BackButton_img} style={styles.headerbackarrow} />
                                             </TouchableOpacity>
                                             <View style={{ width: "60%", alignItems: "center", alignContent: "center" }}>
                                                 <Image source={IMG_CONST.Centerlogo_img} style={styles.editcvheadercenterlogo} />
                                             </View>
                                             <View style={{ width: "20%" }}>
                                                 <Text></Text>
                                             </View>
                                         </View>
                                     </ImageBackground>
                                 </View>
        )
    }

    delete_deActivatedFunctionRec = () => {
        return (
            <View style={styles.deleteAccountMainRec}>
                <Text style={styles.deleteAccountTextRec}>Deactivating or deleting your iSail account</Text>
                <Text style={styles.deleteAccountContentRec}>
                    If you want to take a break from iSail, you can temporarily deactivate this account.
                    If you want to permanently delete your account,
                    let us know. You can only deactivate your account once a week.
                </Text>

                <View style={styles.deleteMainViewRec}>

                    <View style={styles.deleteSecondMainViewRec}>
                        <Text style={styles.deactivate_deleteText}>Deactivate account</Text>
                        <Text style={styles.deactivate_delete_SecondTextRec}>Deactivating your account is temporary,</Text>
                        <Text style={styles.deactivate_delete_thirdText}>and it means that your profile will be hidden on iSail until you reactivate it through logging in to your iSail account.</Text>
                    </View>
                    <View style={styles.radioMainRec}>
                        <RadioButton value="first"
                            testID='btnRadioFirst'
                            status={this.state.checked === 'first' ? 'checked' : 'unchecked'}
                            disabled={this.state.checked ? false : true}
                            onPress={() => this.setState({ checked: "first" })}
                            style={{ borderRadius: 50,borderWidth:2,borderColor:'#000' }}
                            color="#193441"  />
                    </View>
                </View>


                <View style={styles.deleteMainViewRec}>
                    <View style={styles.deleteSecondMainViewRec}>
                        <Text style={styles.deactivate_deleteText}>Delete account</Text>
                        <Text style={styles.deactivate_delete_SecondTextRec}>Deleting your account is permanent.</Text>
                        <Text style={styles.deactivate_delete_thirdText}>
                            When you delete your iSail account, your profile, posts, messages and data will be permanently removed. If you’d
                            just like to take a break, you can temporarily deactivate your account.
                        </Text>
                    </View>
                    <View style={styles.radioMainRec}>
                        <RadioButton value="second"
                            testID='btnRadioSecond'
                            status={this.state.checked === 'second' ? 'checked' : 'unchecked'}
                            disabled={this.state.checked ? false : true}
                            onPress={() => this.setState({ checked: 'second' })}
                            style={{ borderRadius: 50,borderWidth:2,borderColor:'#000' }}
                            color="#193441"  />
                    </View>
                </View>

            </View>
        )
    }


    continueButtonRecruiter = () => {
        return (
            <View style={{top:Scale(30),paddingBottom:Scale(30),}}>
                <View style={{paddingBottom:Scale(30)}}>
                <TouchableOpacity style={styles.applyNowViewRec} testID={"btnSave"} onPress={() => this.functionOfContinueButton1()}>
                    <Text style={styles.saveTxt}>Continue</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.cancelViewRec} testID={"btnCancel"}
                    onPress={() => { this.props.navigation.goBack() }}>
                    <Text style={styles.cancelText}>Cancel</Text>
                </TouchableOpacity>
                </View>
            </View>
        )
    }


    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaViewRecruiter}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCssRecruiter}>
                    {this.renderHeaderRecruiter()}
                    <ScrollView bounces={false}>
                            {this.delete_deActivatedFunctionRec()}
                            {this.continueButtonRecruiter()}
                            {this.popUpModelRecDeleteAccount()}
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
    SafeAreaViewRecruiter: { flex: 1 },
    backgroundCssRecruiter: { flex: 1 },
    renderHeaderMainRecruiter: { justifyContent: 'center', },
    renderHeaderTouchable: {
        top: Scale(4), position: 'absolute',
        zIndex: 999, justifyContent: 'center',
        marginTop: Scale(35), marginLeft: Scale(5)
    },

    backgroundHeaderCssRecruiter: { height: Scale(164), width: '100%' },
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
    applyNowViewRec: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(60)
    },
    cancelViewRec: {
        padding: Scale(16), width: '90%',
        borderColor: "#000", borderWidth: 1, alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(12)
    },
    deleteAccountMainRec: {
        width: "90%",
        alignSelf: 'center',top:Scale(30)
    },
    deleteAccountTextRec: {
        fontSize: Scale(24),
        fontWeight: '700',
        color: "#193441"
    },
    deleteAccountContentRec: {
        marginTop: Scale(15),
        fontSize: 12, fontWeight: '400', color: "#193441"
    },
    deleteMainViewRec: {
        padding: Scale(15),
        width: "100%",
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(20),
        marginTop: Scale(24),
        flexDirection: 'row',
        justifyContent: 'space-around'
    },
    deleteSecondMainViewRec: {
        width: "80%",
        alignSelf: 'center'
    },
    deactivate_deleteText: {
        color: "#142732",
        fontSize: Scale(14),
        fontWeight: '600',
        textAlign: 'justify'
    },
    deactivate_delete_SecondTextRec: {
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
    radioMainRec: {
        alignSelf: 'center'
    },
    modelMainView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#00000060"
    },
    modelMainViewNew: {
        width: Scale(320), justifyContent: "space-around",
        height: Scale(150), borderRadius: Scale(15),
        alignItems: "center", backgroundColor: "#fff"
    },
    modelImage: {
        width: 50, height: 50,
        alignSelf: 'center',
        marginBottom: Scale(15)
    },
      headerImg: {
                height: Scale(150),
                width: "100%",
                borderBottomLeftRadius: Scale(24),
                borderBottomRightRadius: Scale(24),
                justifyContent: "center",
                paddingTop: Scale(60),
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
            HeaderStyle: { marginBottom: Scale(-25) },
})
// Customizable Area End