//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View, ImageBackground, FlatList, Image, Text, TouchableOpacity, Dimensions, StyleSheet, Share, Alert
} from "react-native";
import Scale from "../../../components/src/Scale";
import { SearchBar } from 'react-native-elements';
import Fontisto from 'react-native-vector-icons/Fontisto';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
const { height, width } = Dimensions.get("window")
import * as IMG_CONST from './assets';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// Customizable Area End

import AppliedJobController, {
    Props,
} from "./appliedJobController";

export default class AppliedJob extends AppliedJobController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    topHeading = () => {
        const jobseekerUserFullName = this.state.jobseekerFirstName + " " + this.state.jobseekerLastName
        const today = new Date();
        const curHours = today.getHours();
        let greetingJobseeker;
        /* istanbul ignore next */
        if (curHours < 12) {
            greetingJobseeker = "Good Morning,"
        } else if (curHours < 18) {
            greetingJobseeker = "Good Afternoon,"
        } else {
            greetingJobseeker = "Good Night,"
        }
        return (
            <View style={styles.topHeading}>
                <Text style={styles.headingText}>{greetingJobseeker} {"\n"}{jobseekerUserFullName}</Text>
                <TouchableOpacity style={styles.bellIconView} testID="RecruiterNotifications" activeOpacity={0.6} onPress={() => this.props.navigation.navigate("JobseekerNotification")}>
                    <FontAwesome name="bell-o" size={Scale(20)} color="#000" />
                </TouchableOpacity>

            </View>
        )
    }

    searchBar = () => {
        return (
            <View style={{}}>
                <SearchBar
                    testID="SearchBar"
                    lightTheme round
                    placeholder="Search for your applied jobs"
                    value={this.state.search}
                    containerStyle={styles.searchBarContainerStyle}
                    inputContainerStyle={styles.searchInputContainerStyle}
                    onChangeText={(text: string) => this.searchFilterFunction(text)}
                    clearIcon={false}
                    searchIcon={{
                        size: 30,
                        position: 'absolute',
                        left: Scale(310),
                        top: Scale(6)
                    }}
                    cancelButton={false}
                />
            </View>
        )
    }

    jobTitle = () => {
        return (
            <View style={styles.jobTitleMain}>
                <Text style={styles.jobTitleText}>Applied Jobs</Text>
            </View>
        )
    }
    /* istanbul ignore next */
    getStatusColor = (status) => {
        switch (status) {
            case 'applied':
                return '#F5B967';
            case 'shortlisted':
                return '#9BCB85';
            case 'viewed':
                return '#94DCF3';
            case 'rejected':
                return '#FF6A6A';
            case 'in_progress':
                return '#F5B967';
            default:
                return 'black';
        }
    };
    /* istanbul ignore next */
    renderVerticalItem = (item: any, index: number) => {
        const status = item?.attributes?.status;
        const color = this.getStatusColor(status);
        return (
            <TouchableOpacity  onPress={() => {
                this.props.navigation.navigate("JobDetails", { listId:item?.attributes?.joblisting.id, type: "joblisting" });
            }} style={styles.renderVerticalItemMain}>
                <View style={styles.jobTitleMainContainer}>
                    <View style={[styles.jobTitleMain1, { flex: 1 }]}>
                        {
                            item.id % 2 == 0 ?
                                <View style={[styles.verticalJobIconMainView, { backgroundColor: item.id % 2 == 0 ? "#2A4E57" : "#FFFFFF" }]}>
                                     {item?.attributes?.joblisting?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                    <Image source={IMG_CONST.image_jobicon} style={styles.image_jobicon} />}
                                </View> :
                                <View style={[styles.verticalShipIconMainView, { backgroundColor: item.id % 2 == 0 ? "#2A4E57" : "#FFFFFF" }]}>
                                     {item?.attributes?.joblisting?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                    <Image source={IMG_CONST.Ship1} style={styles.Ship1Image} />}
                                </View>

                        }
                        <View style={{ left: Scale(10), flex: 1, marginRight: Scale(17) }}>
                            <Text style={styles.jobTitleText1}>{item?.attributes?.joblisting?.job_title}</Text>
                            <Text style={styles.positionLocation}>{item?.attributes?.joblisting?.vessel_type}・Start {item?.attributes?.joblisting?.starting_condition}</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        testID={`appliedSharBtn${index}`}
                        style={styles.shareTouchable} onPress={() => { this.onAppliedJobShare(item?.attributes?.joblisting?.id) }}>
                        <Fontisto name="share" size={Scale(26)} color="#000" />
                    </TouchableOpacity>
                </View>

                <View style={styles.salaryRangeMain}>
                    <Text style={styles.salaryRangeText}>{item?.attributes?.joblisting?.currency} {item?.attributes?.joblisting?.salary_range}<Text style={styles.monthText}>/mo</Text></Text>
                    <View style={[styles.ShortlistedMain, { backgroundColor: color }]}>
                        <Text style={styles.ShortlistedText}>{status}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    renderSeparator = () => (
        <View style={styles.renderSeparatorCss} />
    );


    flatListData = () => {
        return (
            <View style={styles.flatListMain}>
                <FlatList
                    testID="btnFlatlist"
                    contentContainerStyle={{ paddingBottom: 50 }}
                    showsVerticalScrollIndicator={false}
                    data={this.state.VerticalDataArray}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item, index }) => this.renderVerticalItem(item, index)}
                    ItemSeparatorComponent={() => this.renderSeparator()}
                    bounces={false}
                />
            </View>
        )
    }

    /* istanbul ignore next */
    onAppliedJobShare = async (appliedJobId) => {
        try {
            const appliedJobDynamic = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${appliedJobId}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const result = await Share.share({
                message: appliedJobDynamic,
                title: "JobAppliedDetails"
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    if (result.activityType === 'com.apple.UIKit.activity.CopyToPasteboard') {
                        Alert.alert('Link copied to clipboard');
                    } else {
                        Alert.alert('Shared Applied Job with activity type: ' + result.activityType)
                    }
                }
            } else if (result.action === Share.dismissedAction) {
                Alert.alert('Dismiss Shared Applied Job');
            }
        } catch (error) {
            Alert.alert(error.message);
        }
    };

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        /* istanbul ignore next */
        return (
            <>
                <SafeAreaView style={styles.mainContainer}>
                    <ImageBackground source={require('../assets/Background.png')} resizeMode="cover" style={{ flex: 1 }}>
                        {this.topHeading()}
                        {this.searchBar()}
                        {this.jobTitle()}

                        {this.state.VerticalDataArray.length !== 0 ? this.flatListData() : <><Text style={styles.noappliedJobsTxt}>You have not applied to any jobs yet.</Text></>}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: '#F7F4ED'
    },
    topHeading: {
        height: height / 8,
        flexDirection: 'row',
        justifyContent: "space-between",
        width: "90%",
        alignSelf: 'center',
        alignItems: 'center',
    },
    bellIconView: {
        height: Scale(42),
        width: Scale(42), borderColor: '#000',
        borderWidth: 1,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    headingText: {
        fontSize: Scale(16),
        fontWeight: "800",
    },
    jobTitleMain: {
        height: Scale(90),
        justifyContent: 'center',
        width: "90%",
        alignSelf: 'center',
    },
    jobTitleText: {
        fontSize: Scale(32),
        fontWeight: "700",
        color: "#193441"
    },
    //searchBar

    searchBarContainerStyle: {
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(16),
        width: '90%',
        alignSelf: 'center',
        borderColor: 'transparent',
    },
    searchInputContainerStyle: {
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(10),
        height: Scale(39)
    },

    //FlatList Css
    flatListMain: {
        height: height,
        width: '100%',
        alignSelf: 'center',
        flex: 1
    },
    renderSeparatorCss: {
        height: Scale(25)
    },
    renderVerticalItemMain: {
        padding: 5,
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        justifyContent: 'space-around',
        alignSelf: 'center'
    },
    jobTitleMainContainer: {
        width: "95%",
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Scale(10),
        padding: Scale(10)
    },
    jobTitleMain1: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    ImageView: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CDD5B2'
    },
    ImageCss: {
        height: Scale(38),
        width: Scale(43),
        borderRadius: 50,
    },
    jobTitleText1: {
        fontWeight: '900',
        fontSize: Scale(16),
        color: '#000'
    },
    positionLocation: {
        fontSize: Scale(12),
        color: '#000',
        top: Scale(3)
    },
    shareTouchable: {
        bottom: Scale(10),
        right: Scale(5)
    },
    salaryRangeMain: {
        width: "90%",
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Scale(10)
    },
    salaryRangeText: {
        color: '#000',
        fontSize: Scale(18),
        fontWeight: '700'
    },
    monthText: {
        color: '#A2A5A9'
    },
    ShortlistedMain: {
        padding: Scale(10),
        backgroundColor: "#EFF1E5",
        borderRadius: 10,
        left: Scale(10),
        justifyContent: 'center'
    },
    ShortlistedText: {
        color: '#000',
        fontSize: Scale(12),
        fontWeight: '600',
        alignSelf: 'center',
        textTransform: 'capitalize'
    },
    verticalJobIconMainView: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    verticalShipIconMainView: {
        height: Scale(40),
        width: Scale(42),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    image_jobicon: {
        height: Scale(50),
        width: Scale(63),
        borderRadius: 50
    },
    Ship1Image: {
        height: Scale(45),
        width: Scale(50),
        borderRadius: 50,
    },
    noappliedJobsTxt: {
        marginHorizontal: Scale(20)
    }

})
// Customizable Area End