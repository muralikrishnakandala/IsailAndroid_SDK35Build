//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, Image, ImageBackground, ActivityIndicator,
    ScrollView
} from "react-native";
import Scale from "../../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "../assets";

// Customizable Area End

import RecruiterProfileScreenController, {
    Props
} from "./RecruiterProfileScreenController";

export default class RecruiterProfileScreen extends RecruiterProfileScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    // Customizable Area Start
    renderImageProfile = () => {
        return this.state.profilePicRec?.url ? { uri: this.state.profilePicRec.url } : IMG_CONST.profilePicImageRec;
    }
    // Customizable Area End

    renderHeaderRecProfile = () => {
        return (
            <>
                <View style={styles.renderHeaderMain1}>
                    <Image source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss1} />
                    <Image source={IMG_CONST.iSail} style={styles.iSailImage} />
                    {this.state.isLoading ?
                        <ActivityIndicator size={"small"} color='red' style={{ bottom: Scale(20), right: Scale(5) }} />
                        :
                        <Image source={this.renderImageProfile()} style={this.state.profilePicRec?.url ? styles.profilePicImage : styles.profilePicImageNotUpdate} />
                    }
                </View>
            </>
        )
    }

    listItems1 = () => {
        return (
            <ScrollView contentContainerStyle={styles.scrollViewRecProfile} showsVerticalScrollIndicator={false} bounces={false}>
                <Text style={{ alignSelf: 'center', color: '#193441', marginTop: Scale(20), fontSize: 26, fontWeight: '700' }}>{this.state.first_Name + " " + this.state.last_Name}</Text>
                <View style={{ marginTop: Scale(20), marginBottom: Scale(20) }}>

                    <TouchableOpacity activeOpacity={0.8} testID={"btnGoProfile"} style={styles.listItemsTouchable1} onPress={() => this.props.navigation.navigate("RecruiterEditProfile")}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', width: '35%', }}>
                            <Image source={IMG_CONST.profile} style={{ width: Scale(24), height: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: "#193441", left: Scale(16) }}>Edit Profile</Text>
                        </View>
                        <View style={{ justifyContent: 'center', alignItems: 'center', }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable1} testID={"btnGoSettings"} onPress={() => this.props.navigation.navigate("RecruiterSettingsScreen")}>
                        <View style={{ flexDirection: 'row', width: '35%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.settingImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Settings</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable1} testID={"btnAdsPlan"} onPress={() => this.props.navigation.navigate("AdvertisingPlanScreen")}>
                        <View style={{ flexDirection: 'row', width: '35%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.advertisementPlan} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={styles.advertisingText}>Advertising Plan</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable1} testID={"btnGoChangePass"} onPress={() => this.props.navigation.navigate("RecruiterChangePassword")}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={IMG_CONST.lockImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Change Password</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable1} testID={"btnGoDelete"} onPress={() => this.props.navigation.navigate("RecruiterDeleteAccount")}>
                        <View style={{ flexDirection: 'row', width: '55%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.cancelImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Deactivate or Delete</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable1} testID={"btnGoFAQ"} onPress={() => this.props.navigation.navigate("FAQScreen")}>
                        <View style={{ flexDirection: 'row', width: '55%', alignItems: 'center' }}>
                            <Entypo name="new-message" size={Scale(22)} color="#193441" style={{ left:Scale(8) }}/>
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(19) }}>FAQs</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} testID={"btnGoLogout"} style={{ height: Scale(65), justifyContent: 'center', width: '35%', left: Scale(25), }}
                        onPress={() => this.handleRecruiterLogout()}
                    >
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={IMG_CONST.logOut} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#FF6A6A', left: Scale(16) }}>Logout</Text>
                        </View>
                    </TouchableOpacity>

                </View>
            </ScrollView>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <SafeAreaView style={styles.SafeAreaView2}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss1}>
                        {this.renderHeaderRecProfile()}
                        {this.listItems1()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView2: { flex: 1 },
    backgroundCss1: { flex: 1 },
    renderHeaderMain1: { justifyContent: 'center' },
    backgroundHeaderCss1: { height: Scale(164), width: '100%' },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    profilePicImage: { alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(87), height: Scale(90), width: Scale(90), borderRadius: Scale(50) },
    profilePicImageNotUpdate: { alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(80), height: Scale(125), width: Scale(125), borderRadius: Scale(50) },
    listItemsTouchable1: { borderBottomWidth: 1, borderBottomColor: '#D1DBBD', backgroundColor: 'transparent', height: Scale(65), width: '88%', alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    scrollViewRecProfile: {
        flexGrow: 1,
        height: 'auto',
    },advertisingText:{ fontSize: 16, fontWeight: '600', color: '#193441',left: Scale(16),width:Scale(200) }
})
// Customizable Area End