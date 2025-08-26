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
import * as IMG_CONST from "./assets";
import Entypo from 'react-native-vector-icons/Entypo';
import Scale from "../../../components/src/Scale";

// Customizable Area End

import SettingsScreenController, {
    Props,
} from "./SettingsScreenController";

export default class SettingsScreen extends SettingsScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start

        // Customizable Area End
    }

    HeaderOfSetting = () => {
        return (
            <>
                <View style={styles.HeaderOfSettingMain}>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss}>
                        <View style={styles.editcvheaderstyle}>
                            <TouchableOpacity style={{ width:"20%"}} testID={"btnGoSetting"} onPress={() => this.props.navigation.goBack()}>
                                <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                            </TouchableOpacity>
                            <View style = {{ width: "60%", alignItems: "center", alignContent: "center" }}>
                            <Text style={{ fontSize: Scale(24), fontWeight: "700", color: '#FCFFF5' }}>Settings</Text>
                            </View>
                            <View style = {{width:"20%"}}>
                            <Text></Text>
                            </View>
                        </View>
                    </ImageBackground>
                </View>
            </>
        )
    }

    listItems = () => {
        let { isEnabled } = this.state
        const storedCityOfJobs = this.state.storedCityOfJobs && (this.state.storedCityOfJobs.length > 22 ? `${this.state.storedCityOfJobs.slice(0, 22)}...` : this.state.storedCityOfJobs)
        return (
            <View>
                <View style={{ marginTop: Scale(10) }}>
                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID="locationNavigation" onPress={() => this.props.navigation.navigate("LocationScreen")}>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Location</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: Scale(12), fontWeight: '400', color: '#193441', right: Scale(13) }}>{storedCityOfJobs}</Text>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <View style={styles.listItemsTouchable}>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Notification</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Switch
                                testID="txtSwitch11"
                                trackColor={{ false: '#999', true: '#193441' }}
                                thumbColor={'#fff'}
                                ios_backgroundColor="#3e3e3e"
                                onValueChange={() => this.handleUpdateNoti(!this.state.isEnabled)}
                                value={isEnabled}
                            />
                        </View>
                    </View>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID="jobseekerPlanScreenFirstNavigation" onPress={() => this.props.navigation.navigate("JobseekerPlanScreenFirst")}>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Subscription Plan</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={{ fontSize: Scale(12), fontWeight: '400', color: '#193441', right: Scale(13) }}>{this.state.planJobName?.attributes?.name}</Text>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID="listItemSettings2" onPress={() => this.props.navigation.navigate("TermConditionScreen")}>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Text onPress={this.termCondition} style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Terms & Conditions</Text>
                        </View>
                        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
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
                <View style={styles.SafeAreaView1}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss1}>
                        {this.HeaderOfSetting()}
                        {this.listItems()}
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView1: { flex: 1 },
    backgroundCss1: { flex: 1 },
    HeaderOfSettingMain: { justifyContent: 'center' },
    backgroundHeaderCss: {
        height: Scale(120), width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingTop: Scale(60)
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
    listItemsTouchable: {
        borderBottomWidth: 1, borderBottomColor: '#D1DBBD',
        backgroundColor: 'transparent', height: Scale(65),
        width: '88%', alignSelf: 'center',
        flexDirection: 'row', justifyContent: 'space-between'
    },
})
// Customizable Area End