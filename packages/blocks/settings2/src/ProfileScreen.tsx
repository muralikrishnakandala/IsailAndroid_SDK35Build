// @ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, Image, ImageBackground, ScrollView, ActivityIndicator
} from "react-native";
import Scale from "../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "./assets";

// Customizable Area End

import ProfileScreenController, {
    Props
} from "./ProfileScreenController";

export default class ProfileScreen extends ProfileScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    renderProfileImage = () => {
        return this.state.profilePic?.url ? { uri: this.state.profilePic.url } : IMG_CONST.profilePic;
    }

    renderHeader = () => {
        return (
            <>
                <View style={styles.renderHeaderMain}>
                    <Image source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss} />
                    <Image source={IMG_CONST.iSail} style={styles.iSailImage} />
                    <Image source={this.renderProfileImage()} style={this.state.profilePic?.url ? styles.profilePicImage : styles.noProfileUrl} />
                </View>
            </>
        )
    }

    listItems = () => {
        /* istanbul ignore next */
        return (
            <View>
                <Text style={{ fontSize: 26, fontWeight: '700', alignSelf: 'center', color: '#193441', marginTop: Scale(20) }}>{this.state.fullNameProfile}</Text>
                <ScrollView style={{ marginTop: Scale(20) }} showsVerticalScrollIndicator={false}
                    bounces={false}
                    alwaysBounceVertical={true}
                    scrollEventThrottle={16}
                    pagingEnabled={false}
                    scrollEnabled={true}
                    contentInset={{ top: 20, bottom: 80, left: 0, right: 0 }}
                    scrollIndicatorInsets={{ top: 20, bottom: 20, left: 0, right: 0 }}>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoProfile"} onPress={() => this.props.navigation.navigate("EditProfile")}>
                        <View style={{ flexDirection: 'row', width: '35%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.profile} style={{ height: Scale(24), width: Scale(24), left: Scale(8), overlayColor: "#193441" }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: "#193441", left: Scale(16) }}>Edit Profile</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoProfile"} onPress={() => this.editCV()}>
                        <View style={{ flexDirection: 'row', width: '35%', alignItems: 'center' }}>
                            <Entypo name="pencil" size={Scale(24)} color="#193441" style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: "#193441", left: Scale(16) }}>Edit CV</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoSettings"} onPress={() => this.props.navigation.navigate("SettingsScreen")}>
                        <View style={{ flexDirection: 'row', width: '35%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.settingImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Settings</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoChangePass"} onPress={() => this.props.navigation.navigate("JobseekerChangePassword")}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Image source={IMG_CONST.lockImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Change Password</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoDelete"} onPress={() => this.props.navigation.navigate("JobseekerDeleteAccount")}>
                        <View style={{ flexDirection: 'row', width: '55%', alignItems: 'center' }}>
                            <Image source={IMG_CONST.cancelImg} style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Deactivate or Delete</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnGoFAQ"} onPress={() => this.props.navigation.navigate("FAQScreen")}>
                        <View style={{ flexDirection: 'row', width: '55%', alignItems: 'center' }}>
                            <Entypo name="new-message" size={Scale(22)} color="#193441" style={{ left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(19) }}>FAQs</Text>
                        </View>
                        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                            <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                        </View>
                    </TouchableOpacity>


                    <TouchableOpacity activeOpacity={0.8} style={styles.listItemsTouchable} testID={"btnDownloadCv"} onPress={() => this.downloadCV()}>
                        <View style={{ flexDirection: 'row', width: '55%', alignItems: 'center' }}>
                            <Entypo name="download" size={Scale(24)} color="#193441" style={{ height: Scale(24), width: Scale(24), left: Scale(8) }} />
                            <Text style={{ fontSize: 16, fontWeight: '600', color: '#193441', left: Scale(16) }}>Download CV</Text>
                            {this.state.cvloader && <ActivityIndicator style={styles.activityIndicatorStyle} size="small" color='#193441' />}
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity testID={"btnGoLogout"} activeOpacity={0.8} style={{ height: Scale(65), justifyContent: 'center', width: '35%', left: Scale(25) }}
                        onPress={() => this.handleJobseekerLogout()}
                    >
                        <View style={{ alignItems: 'center', flexDirection: 'row', }}>
                            <Image source={IMG_CONST.logOut} style={{ height: Scale(24), left: Scale(8), width: Scale(24) }} />
                            <Text style={{ fontSize: 16, left: Scale(16), fontWeight: '600', color: '#FF6A6A' }}>Logout</Text>
                        </View>
                    </TouchableOpacity>
                </ScrollView>
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <SafeAreaView style={styles.SafeAreaView9}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss9}>
                        {this.renderHeader()}
                        {this.listItems()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView9: { flex: 1 },
    backgroundCss9: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center' },
    backgroundHeaderCss: { height: Scale(164), width: '100%' },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    profilePicImage: { alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(87), height: Scale(90), width: Scale(90), borderRadius: Scale(50) },
    noProfileUrl: { alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(80), height: Scale(125), width: Scale(125), borderRadius: Scale(50) },
    listItemsTouchable: { borderBottomWidth: 1, borderBottomColor: '#D1DBBD', backgroundColor: 'transparent', height: Scale(65), width: '88%', alignSelf: 'center', flexDirection: 'row', justifyContent: 'space-between' },
    activityIndicatorStyle: { marginLeft: Scale(40) }
})
// Customizable Area End