//@ts-nocheck
import React from "react";
// Customizable Area Start
import {
    TouchableOpacity,
    Switch,
    SafeAreaView,
    View,
    StyleSheet,
    ImageBackground,
    Text,
} from "react-native";
import * as IMG_CONST from "../assets";
import Entypo from 'react-native-vector-icons/Entypo';
import Scale from "../../../../components/src/Scale";

// Customizable Area End

import RecruiterSettingsScreenController, {
    Props,
} from "./RecruiterSettingsScreenController";

export default class RecruiterSettingsScreen extends RecruiterSettingsScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start

        // Customizable Area End
    }

    HeaderOfRecSetting = () => {
        return (
            <>
                <View style={styles.HeaderOfSettingMain}>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss}>
                        <TouchableOpacity testID={"btnGoSetting"} onPress={() => this.props.navigation.goBack()} style={{ right: Scale(15), top: Scale(4), }}>
                            <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={{ color: '#FCFFF5', right: Scale(15), fontSize: Scale(24), fontWeight: "700", }}>Settings</Text>
                        <Text></Text>
                    </ImageBackground>
                </View>
            </>
        )
    }
    recListItems = () => {
        const storedCityOfRec = this.state.storedCityOfRec && (this.state.storedCityOfRec.length > 22 ? `${this.state.storedCityOfRec.slice(0, 22)}...` : this.state.storedCityOfRec)
        return (
            <View>
                <View style={{ marginTop: Scale(10) }}>
                    <TouchableOpacity
                        testID="recruiterLocationBtn"
                        activeOpacity={0.8}
                        style={styles.listItemsTouchable3}
                        onPress={() => this.props.navigation.navigate("LocationScreen")}>
                        <View style={styles.locationContainer}>
                            <Text style={styles.locationText}>Location</Text>
                        </View>
                        <View style={styles.locationDetailRow}>
                            <Text style={styles.locationDetail}>{storedCityOfRec}</Text>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.listItemsTouchable3}>
                        <View style={styles.recSwitchView}>
                            <Text style={styles.locationText}>Notification</Text>
                        </View>
                        <View style={styles.recSwitchView}>
                            <Switch
                                testID="switchRec"
                                trackColor={{ false: '#999', true: '#193441' }}
                                thumbColor={'#fff'}
                                ios_backgroundColor="#3e3e3e"
                                onValueChange={() => this.handleUpdateNotiRec(!this.state.isEnabledNoti)}
                                value={this.state.isEnabledNoti}
                            />
                        </View>
                    </View>

                    <TouchableOpacity activeOpacity={0.8} testID="listItemSettings2" style={styles.listItemsTouchable3} onPress={() => this.props.navigation.navigate("TermConditionScreen")}>
                        <View style={{ justifyContent: 'center', alignItems: 'center', }}>
                            <Text style={{ fontSize: 16, left: Scale(16), fontWeight: '600', color: '#142732', }}>Terms & Conditions</Text>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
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
                <SafeAreaView style={styles.SafeAreaView3}>
                    <ImageBackground resizeMode="cover" source={IMG_CONST.backgroundImg} style={styles.backgroundCss3}>
                        {this.HeaderOfRecSetting()}
                        {this.recListItems()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView3: { flex: 1 },
    backgroundCss3: { flex: 1 },
    HeaderOfSettingMain: { },
    backgroundHeaderCss: {
        height: Scale(120), width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center'
    },
    listItemsTouchable3: {
        borderBottomWidth: 1, borderBottomColor: '#D1DBBD',
        backgroundColor: 'transparent', height: Scale(65),
        width: '88%', alignSelf: 'center',
        flexDirection: 'row', justifyContent: 'space-between'
    },
    locationText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#142732',
        left: Scale(16)
    },
    locationDetail: {
        fontSize: Scale(12),
        fontWeight: '400',
        color: '#193441',
        right: Scale(13)
    },
    locationDetailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center'
    },
    locationContainer: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    recSwitchView:{
        alignItems: 'center', 
        justifyContent: 'center'
    }
})
// Customizable Area End