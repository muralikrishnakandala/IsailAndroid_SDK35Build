//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity, Image, ImageBackground,
    Share,
    Alert
} from "react-native";
import Scale from "../../../components/src/Scale";
import Fontisto from 'react-native-vector-icons/Fontisto';
import { SearchBar } from 'react-native-elements';
import * as IMG_CONST from './assets';
import { ActivityIndicator } from 'react-native-paper';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// Customizable Area End
import RecentJobsScreenController from "./RecentJobsScreenController";

export default class RecentJobsScreen extends RecentJobsScreenController {

    // Customizable Area Start
    /* istanbul ignore next */
    renderRecentJobHeader = () => {
        return (
            <SafeAreaView>
                <ImageBackground source={IMG_CONST.image_head} style={styles.safeRecentJobImage} >
                    <View style={styles.safeRecentJobView}>
                        <TouchableOpacity testID='btnFeatureJobGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backRecentArrow} />
                        </TouchableOpacity>
                        <Text style={styles.hearderRecentJobTitle}>Recent Jobs</Text>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    /* istanbul ignore next */
    recentJobSearchComponent = () => {
        return (
            <View style={{ width: '100%', marginTop: Scale(24), alignSelf: 'center', }}>
                <View style={{ justifyContent: 'center' }}>
                    <SearchBar
                        placeholder="Type your preferred job..."
                        value={this.state.searchFeature}
                        containerStyle={styles.containerSearchFeature}
                        inputContainerStyle={styles.inputFeatureContainer}
                        testID="SearchBarFeatureJob"
                        lightTheme round
                        onChangeText={(text: string) => this.searchFilterFeatureJob(text)}
                        clearIcon={false}
                        searchIcon={{ size: 30, position: 'absolute', left: Scale(320), top: Scale(6) }}
                        cancelButton={false}
                    />
                </View>
            </View >
        )
    }

    /*istanbul ignore next*/
    renderRecentJobItem = (item: any, index: number) => {
        let RecentvesselType;
        const itemRecentvesselType = item?.attributes?.vessel_type;
        if (itemRecentvesselType?.length > 14) {
            RecentvesselType = `${itemRecentvesselType.slice(0, 14)}...`;
        } else {
            RecentvesselType = itemRecentvesselType;
        }
        return (
            <TouchableOpacity
                style={{ marginTop: Scale(5) }}
                testID="verticalData"
                onPress={() => {
                    this.props.navigation.navigate("JobDetails", { listId: item.id, type: item.type });
                }}
                activeOpacity={0.4}
            >
                <View style={[{ backgroundColor: item?.attributes.type !== "advertisement" ? '#FFFFFF' : "#2E575E" }, styles.featureJobItem]}>
                    <View style={styles.RecentJobItemRow}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            <View style={styles.itemBorderRecent}>
                                {item?.attributes?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting_icon?.url }} style={{
                                    height: 50,
                                    width: 51,
                                    borderRadius: 50
                                }} />
                                    :
                                    <Image source={IMG_CONST.image_jobicon} style={styles.imageRecentJob} />}
                            </View>
                            <View style={{ left: Scale(10) }}>
                                <Text style={{ fontSize: Scale(14), fontWeight: '900', color: item.type === "joblisting" ? '#000' : "#fff" }}>{item?.attributes?.job_title.length > 25 ? `${item.attributes.job_title.slice(0, 25)}...` : item.attributes.job_title}</Text>
                                <Text style={{ top: Scale(3), fontSize: Scale(14), color: item.type === "joblisting" ? '#000' : "#fff" }}>{RecentvesselType} - {item?.attributes?.starting_condition}</Text>
                            </View>
                        </View>
                        {item?.attributes.type !== "advertisement"
                            ?
                            <TouchableOpacity style={{ bottom: Scale(10), right: Scale(5), }} onPress={() => { this.onJobRecentShare(item.id) }}>
                                <Fontisto name="share" size={Scale(26)} color="#000" />
                            </TouchableOpacity>
                            :
                            <Text style={{ right: Scale(5), color: "#fff", bottom: Scale(10), }}>Ad</Text>
                        }
                    </View>

                    <View style={styles.positionViewRecent}>
                        {
                            item?.attributes?.positions && <View style={{ borderRadius: 10, justifyContent: 'center', padding: Scale(10), backgroundColor: "#EFF1E5", }}>
                                <Text style={{ fontWeight: '600', alignSelf: 'center', color: '#000', fontSize: Scale(12), }}>
                                    {item?.attributes?.positions.length > 13 ? `${item?.attributes?.positions.slice(0, 13)}...` : item?.attributes?.positions}
                                </Text>
                            </View>
                        }
                        {
                            item?.attributes?.industry && <View style={{ left: Scale(10), justifyContent: 'center', padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, }}>
                                <Text style={{ fontWeight: '600', alignSelf: 'center', color: '#000', fontSize: Scale(12), }}>
                                    {item.attributes.industry.length > 13 ? `${item.attributes.industry.slice(0, 13)}...` : item.attributes.industry}
                                </Text>
                            </View>
                        }
                        {(item?.attributes?.duration_of_position !== "NA" && item?.attributes?.duration_of_position !== "") &&
                            <View style={styles.durationRecentView}>
                                <Text style={styles.durationTextRecent}>{item?.attributes?.duration_of_position} months</Text>
                            </View>}
                    </View>
                    <View style={styles.salaryRecentView}>
                        <View>
                            <Text style={[{ color: item.type === "joblisting" ? '#000' : "#fff" }, styles.salaryRecentText]}>{item?.attributes?.currency} {item?.attributes?.salary_range}<Text style={{ color: '#A2A5A9' }}>/mo</Text></Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    renderRecentJobSeparator = () => (
        <View style={{ height: Scale(25) }} />
    );

    /* istanbul ignore next */
    renderRecentJobFooter = () => {
        if (!this.state.loading) return null;
        return (
            <ActivityIndicator style={{ marginTop: Scale(4) }} size={"small"} color='#2A4E57' />
        );
    };
    /* istanbul ignore next */
    handleLoadMoreRecentJob = () => {
        if (this.state.page < this.state.totalRecentPages) {
            this.loadMoreJob()
        }
    };

    /* istanbul ignore next */
    recentJobsComponent = () => {
        return (
            <View style={{ flex: 1, width: '100%', alignSelf: 'center' }}>
                {this.state.isFetching ?
                    <View style={{ height: Scale(250), justifyContent: 'center', width: "100%" }}>
                        <ActivityIndicator size={"small"} color='#2A4E57' />
                    </View>
                    :
                            <FlatList
                                testID="btnFlatlist"
                                renderItem={({ item, index }) => this.renderRecentJobItem(item, index)}
                                ItemSeparatorComponent={() => this.renderRecentJobSeparator()}
                                onEndReached={() => { this.handleLoadMoreRecentJob() }}
                                ListFooterComponent={this.renderRecentJobFooter()}
                                contentContainerStyle={{ paddingBottom: Scale(80),marginTop:Scale(20) }}
                                showsVerticalScrollIndicator={false}
                                data={this.state.listJob}
                                onEndReachedThreshold={0.1}
                                ListEmptyComponent={this.renderListEmpty()}
                                bounces={false} 
                            />
                }
            </View>
        )
    }

    renderListEmpty = () => {
        return (
            <View style={{
                justifyContent: 'center',
                width: '100%',
                alignItems: 'center'
            }}>
                <Text style={{ fontSize: Scale(18), color: '#1D292F', fontWeight: '700' }}>No job listed yet.</Text>
            </View>
        )
    }

    /* istanbul ignore next */
    onJobRecentShare = async (RecentJobId) => {

        try {
            const jobRecentDynamicLink = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${RecentJobId}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const resultOfRecent = await Share.share({
                message: jobRecentDynamicLink,
                title: "Recent job"
            });
            if (resultOfRecent.action === Share.sharedAction) {
                if (resultOfRecent.activityType) {
                    if (resultOfRecent.activityType === 'com.apple.UIKit.activity.CopyToPasteboard') {
                        Alert.alert('Link copied to clipboard');
                    } else {
                        Alert.alert('Shared with activity type: ' + resultOfRecent.activityType)
                    }
                }
            } else if (resultOfRecent.action === Share.dismissedAction) {
                Alert.alert('dismmised Recent job');
            }
        } catch (error: any) {
            Alert.alert("Error Recent jobss" + error.message);
        }
    };

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start

        return (
            <>
                <SafeAreaView style={{ flex: 1, backgroundColor: '#F7F4ED', }}>
                    <ImageBackground source={require('../assets/Background.png')} resizeMode="cover" style={{ flex: 1 }}>
                        {this.renderRecentJobHeader()}
                        {this.recentJobSearchComponent()}
                        {this.recentJobsComponent()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    safeRecentJobImage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
    safeRecentJobView: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderRecentJobTitle: {
        fontSize: Scale(24),
        fontWeight: '700',
        color: '#FCFFF5',
        right: 15
    },
    backRecentArrow: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    containerSearchFeature: {
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(24),
        width: '95%',
        alignSelf: 'center',
        borderColor: 'transparent'
    },
    inputFeatureContainer: {
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(10),
        height: Scale(39)
    },
    featureJobItem: {
        width: '90%',
        borderRadius: 10,
        justifyContent: 'space-around',
        alignSelf: 'center'
    },
    RecentJobItemRow: {
        height: Scale(70),
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: Scale(10)
    },
    itemBorderRecent: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CDD5B2'
    },
    imageRecentJob: {
        height: Scale(53),
        width: Scale(57),
        borderRadius: 50,
        zIndex: 999
    },
    viewRecentJob: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CDD5B2'
    },
    salaryRecentView: {
        height: Scale(60),
        flexDirection: 'row',
        width: '90%',
        alignSelf: 'center',
        alignItems: 'center'
    },
    salaryRecentText: {
        fontSize: Scale(14),
        fontWeight: '700'
    },
    durationRecentView: {
        padding: Scale(10),
        backgroundColor: "#EFF1E5",
        borderRadius: 10,
        left: Scale(20),
        justifyContent: 'center'
    },
    durationTextRecent: {
        color: '#000',
        fontSize: Scale(12),
        fontWeight: '600',
        alignSelf: 'center'
    },
    positionViewRecent: {
        flexDirection: 'row',
        width: '90%',
        alignSelf: 'center'
    }
})
// Customizable Area End