//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, ImageBackground, Image, TextInput, ScrollView, ActivityIndicator
} from "react-native";
import Scale from "../../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "../assets";

// Customizable Area End

import RecruiterEditProfileController, {
    Props,
} from "./RecruiterEditProfileController";

export default class RecruiterEditProfile extends RecruiterEditProfileController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    // Customizable Area Start
    renderEditImageProfile = () => {
        return this.state.profileImage?.url ? { uri: this.state.profileImage.url } : IMG_CONST.profilePicImageRec;
    }
    // Customizable Area End

    /* istanbul ignore next */
    renderHeaderRecEditProfile = () => {
        return (
            <View style={styles.renderHeaderMain}>
                <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderCss}>
                    <View style={{ height: Scale(100), width: '90%', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', alignSelf: 'center', top: Scale(10) }}>
                        <TouchableOpacity style={{ top: Scale(4), right: Scale(15) }} testID={"btnGoAbout"} onPress={() => this.props.navigation.goBack()}>
                            <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={{ fontSize: Scale(24), fontWeight: "700", color: '#FCFFF5', right: Scale(15) }}>Edit Profile</Text>
                        <Text></Text>
                    </View>
                    {(this.state.isLoading ? <ActivityIndicator size={"small"} color='red' style={{ right: Scale(5), zIndex: 999 }} />
                        : <Image source={this.renderEditImageProfile()} style={[styles.profilePicImage, this.state.profileImage?.url && { height: Scale(75), width: Scale(75), borderRadius: Scale(50), marginTop: Scale(8) }]} />)}
                    <TouchableOpacity
                        testID="recruiterEditProfileImageBtn"
                        onPress={() => this.updateProfileImage()}
                        style={{ zIndex: 999, height: Scale(30), width: Scale(30), alignSelf: 'center', backgroundColor: '#3E606F', marginLeft: Scale(45), marginTop: Scale(45), borderRadius: 50, justifyContent: 'center' }}>
                        <Image source={IMG_CONST.editButtonImg} style={styles.editButton} />
                    </TouchableOpacity>

                </ImageBackground>
            </View>
        )
    }

    renderItemLocationCountries = (item: any) => {
        return (
            <View style={styles.itemLocation}>
                <Text style={styles.textItemLocation}>{item.name}</Text>
            </View>
        );
    }
    /* istanbul ignore next */
    informationEditProfileView = () => {
        return (
            <View style={{ width: "90%", alignSelf: "center" }}>

                <View style={styles.formMain0}>
                    <Text style={styles.mainTextName}>First Name</Text>
                    <View style={styles.formSecondView0}>
                        <TextInput
                            testID={"txtInputFirstName"}
                            value={this.state.firstName}
                            placeholder='Your first name'
                            placeholderTextColor='#193441'
                            onChangeText={(text) => this.setState({ firstName: text })}
                            autoCapitalize='none'
                            style={styles.input}
                        />
                        {!!this.state.errors.firstname && <Text style={styles.error}>{this.state.errors.firstname}</Text>}
                    </View>
                </View>

                <View style={styles.formMain0}>
                    <Text style={styles.mainTextName}>Last Name</Text>
                    <View style={styles.formSecondView0}>
                        <TextInput
                            testID={"txtInputLastName"}
                            style={styles.input}
                            onChangeText={(text) => this.setState({ lastName: text })}
                            value={this.state.lastName}
                            autoCapitalize='none'
                            placeholder='Your last name'
                            placeholderTextColor='#193441'
                        />
                        {!!this.state.errors.lastname && <Text style={styles.error}>{this.state.errors.lastname}</Text>}
                    </View>
                </View>

                <View style={styles.formMain0}>
                    <Text style={styles.mainTextName}>Email</Text>
                    <View style={styles.formSecondView0}>
                        <TextInput
                            testID={"txtInputEmail"}
                            style={styles.input}
                            value={this.state.email}
                            onChangeText={(text) => this.setState({ email: text })}
                            autoCapitalize='none'
                            placeholder='preset email id here'
                            placeholderTextColor='#193441'
                            autoCorrect={false}
                        />
                        {!!this.state.errors.emailid && <Text style={styles.error}>{this.state.errors.emailid}</Text>}
                    </View>
                </View>

                <View style={styles.formMain0}>
                    <Text style={styles.mainTextName}>Phone Number</Text>
                    <View style={styles.formSecondView0}>
                        <TextInput
                            testID={"txtInputPhone"}
                            style={styles.input}
                            value={this.state.phone}
                            onChangeText={(text) => this.setState({ phone: text })}
                            autoCapitalize='none'
                            placeholder='Enter Your Phone Number'
                            keyboardType='phone-pad'
                            placeholderTextColor='#193441'
                            maxLength={16}
                        />
                        {!!this.state.errors.phoneError && <Text style={styles.error}>{this.state.errors.phoneError}</Text>}
                    </View>
                </View>
            </View>
        )
    }
    /* istanbul ignore next */
    saveButton = () => {
        return (
            <TouchableOpacity
                testID={"btnSave"}
                onPress={() => this.updateProfile()}
                style={styles.applyNowView}
            >
                {this.state.isLoadingText ? <ActivityIndicator size={"small"} color='#fff' style={{ right: Scale(5), zIndex: 999 }} />
                    : <Text style={styles.saveTxt}>Save</Text>}
            </TouchableOpacity>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView0}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss0}>
                        <ScrollView>
                            {this.renderHeaderRecEditProfile()}
                            {this.informationEditProfileView()}
                            {this.saveButton()}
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
    SafeAreaView0: { flex: 1 },
    backgroundHeaderCss: { height: Scale(180), width: '100%', paddingTop:Scale(20) },
    backgroundCss0: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center' },
    input: {
        height: 30,
        padding: 5,
        borderBottomWidth: 1, borderColor: "#000"
    },
    formMain0: { marginTop: Scale(17) },
    formMainOfCountriesList: { marginTop: Scale(17), borderBottomColor: 'grey', borderBottomWidth: 1 },
    profilePicImage: { height: 100, width: 100, alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(100) },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    contactInfo: {
        fontSize: Scale(36),
        fontWeight: "700"
    },
    formSecondView0: { marginTop: Scale(10) },
    applyNowView: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(54)
    },
    saveTxt: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    editButton: {
        height: Scale(16), width: Scale(15), zIndex: 999, alignSelf: 'center'
    },
    mainTextName: {
        color: '#193441',
        fontSize: Scale(16),
        fontWeight: '900'
    },
    error: {
        fontSize: Scale(12),
        color: 'red',
        marginTop: Scale(2)
    },
})
// Customizable Area End