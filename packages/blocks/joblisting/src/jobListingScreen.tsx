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
import Scale, { verticalScale } from "../../../components/src/Scale";
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import { SearchBar } from 'react-native-elements';
import * as IMG_CONST from './assets';
import { ActivityIndicator } from 'react-native-paper';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// Customizable Area End

import JobListingScreenController, {
    Props
} from "./jobListingScreenController";

export default class JobListingScreen extends JobListingScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    renderHeader = () => {
        return (
            <>
                <View style={styles.mainHeaderView}>
                    <View style={{ height: Scale(100), width: '75%', }}>
                        <Text style={{ fontSize: Scale(32), color: '#1D292F', fontWeight: '700', }}>Let's Find Your Dream Job!</Text>
                    </View>
                    <TouchableOpacity testID="JobseekerNotification" activeOpacity={0.7} onPress={() => this.props.navigation.navigate("JobseekerNotification")} style={{ height: Scale(45), width: Scale(45), borderColor: '#000', borderWidth: 1, borderRadius: 50, justifyContent: 'center', alignItems: 'center' }}>
                        <FontAwesome name="bell-o" size={Scale(22)} color="#000" />
                    </TouchableOpacity>
                </View>
            </>
        )
    }

    renderHorizontalItem = (item: any, index: number) => {
        /* istanbul ignore next */
        return (
            <TouchableOpacity style={{ height: Scale(130), width: Scale(300), backgroundColor: "#2A4E57", borderRadius: 18, marginHorizontal: Scale(10), justifyContent: 'center' }}
                testID="jobDetailsNavi" onPress={() => {         
                        this.props.navigation.navigate("JobDetails", { listId: item.id, type: "advertisement" })
                }}
            >
                <View style={{ height: Scale(60), flexDirection: 'row', justifyContent: 'space-between', width: '90%', alignSelf: 'center', alignItems: 'center', top: Scale(10) }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View style={[styles.Ship1Horizontal, { backgroundColor: "#FFFFFF", }]}>
                                {item?.attributes?.joblisting?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                    <Image source={IMG_CONST.Ship1} style={{ height: Scale(45), width: Scale(50), borderRadius: 50, }} />
                                    }
                                </View>

                        <View style={{ left: Scale(15) }}>
                            <Text style={{ fontWeight: '700', fontSize: Scale(13), color:"#FFFFFF", top: 2 }}>{item?.attributes?.joblisting?.job_title.length > 23 ? `${item.attributes.joblisting?.job_title.slice(0, 23)}...` : item.attributes?.joblisting?.job_title}</Text>
                            <Text style={{ fontSize: Scale(11.5), fontWeight: '400', color:"#B5C5C0", top: Scale(5) }}>{item?.attributes?.joblisting?.vessel_type.length > 14 ? `${item?.attributes?.joblisting?.vessel_type.slice(0, 14)}...` : item?.attributes?.joblisting?.vessel_type}</Text>
                        </View>
                    </View>           
                        <Text style={{ bottom: Scale(10), right: Scale(5), color: "#fff" }}>Ad</Text>   
                </View>

                <View style={{ height: Scale(60), flexDirection: 'row', width: '90%', alignSelf: 'center', alignItems: 'center', }}>
                    <View>
                        <Text style={{ color:"#FFFFFF", fontSize: Scale(13), fontWeight: '700', marginLeft: Scale(10) }}>{item?.attributes?.joblisting?.currency} {item?.attributes?.joblisting?.salary_range}<Text style={{ color: '#A2A5A9' }}>/mo</Text></Text>
                    </View>

                    <View style={{ backgroundColor: "#5D7D7F", borderRadius: 10, left: Scale(15), justifyContent: 'center' }}>
                        <Text style={{ padding: Scale(7), color: "#FFFFFF", fontSize: Scale(10), fontWeight: '600', alignSelf: 'center' }}>{item?.attributes?.joblisting?.starting_condition}</Text>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }
    /* istanbul ignore next */
    featureJobComponent = () => {
        return (
            <View style={{ height: Scale(265), width: '100%', alignSelf: 'center', marginTop: Scale(8), }}>
                <View style={{
                    height: Scale(45),
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: '90%',
                    alignSelf: 'center',
                }}>
                    <View >
                        <Text style={{ fontSize: Scale(20), color: '#1D292F', fontWeight: '700' }}>Featured Jobs</Text>
                    </View>

                    <TouchableOpacity
                        testID="featureJobBtn"
                        onPress={() => {
                            this.props.navigation.navigate("FeatureJobScreen")
                        }}>
                        <Text style={{ fontSize: Scale(12), color: '#1D292F', fontWeight: '600' }}>View all</Text>
                    </TouchableOpacity>

                </View>

                <View>
                    {this.state.isFetching ?
                        <View style={{ height: Scale(130), width: "100%", justifyContent: 'center' }}>
                            <ActivityIndicator size={"small"} color='#2A4E57' />
                        </View>
                        :
                        <FlatList
                            testID="btnFlatlist1"
                            horizontal
                            contentContainerStyle={{ paddingRight: Scale(40) }}
                            showsHorizontalScrollIndicator={false}
                            legacyImplementation={false}
                            data={this.state.horizontalAds}
                            keyExtractor={item => item.id}
                            renderItem={({ item, index }) => this.renderHorizontalItem(item, index)}
                            ListEmptyComponent={this.renderListEmptyHorizontal()}
                            bounces={false}
                        />
                    }
                </View>

                <View style={{ top: Scale(22), justifyContent: 'center' }}>
                    <SearchBar
                        testID="SearchBar"
                        lightTheme round
                        placeholder="Type your preferred job..."
                        value={this.state.search}
                        containerStyle={{ backgroundColor: '#FFFFFF', borderRadius: Scale(24), width: '95%', alignSelf: 'center', borderColor: 'transparent', }}
                        inputContainerStyle={{ alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: Scale(10), height: Scale(39), }}
                        onChangeText={(text: string) => this.searchFilterFunction(text)}
                        clearIcon={false}
                        searchIcon={{ size: 30, position: 'absolute', left: Scale(320), top: Scale(6) }}
                        cancelButton={false}
                    />
                </View>
            </View >
        )
    }

    /*istanbul ignore next*/
    renderVerticalItem = (item: any, index: number) => {
        const vessel_type = item?.attributes?.vessel_type.length > 14 ? `${item?.attributes?.vessel_type.slice(0, 14)}...` : item?.attributes?.vessel_type
        return (
            <TouchableOpacity activeOpacity={0.4} style={{ marginTop: Scale(5) }} testID="verticalData"
                onPress={() => { this.verticalAdsandJob(item) }}>
                <View style={{ width: '90%', backgroundColor: '#FFFFFF', borderRadius: 10, justifyContent: 'space-around', alignSelf: 'center' }}>
                    <View style={{ height: Scale(70), flexDirection: 'row', justifyContent: 'space-between', width: '90%', alignSelf: 'center', alignItems: 'center', marginTop: Scale(10) }}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                    <View style={{ height: Scale(50), width: Scale(50), borderRadius: 50, justifyContent: 'center', alignItems: 'center', backgroundColor: '#CDD5B2' }}>
                                        {item?.attributes?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                        <Image source={IMG_CONST.image_jobicon} style={{ height: Scale(53), width: Scale(57), borderRadius: 50, zIndex: 999 }} /> }
                                    </View>
                            <View style={{ left: Scale(10) }}>
                                <Text style={{ fontWeight: '900', fontSize: Scale(14), color:'#000'}}>{item?.attributes?.job_title.length > 25 ? `${item.attributes.job_title.slice(0, 25)}...` : item.attributes.job_title}</Text>
                                <Text style={{ fontSize: Scale(14), color:'#000', top: Scale(3) }}>{vessel_type} - {item?.attributes?.starting_condition}</Text>
                            </View>
                        </View>

                            <TouchableOpacity style={{ bottom: Scale(10), right: Scale(5) }} onPress={() => { this.onJobShare(item.id) }}>
                                <Fontisto name="share" size={Scale(26)} color="#000" />
                            </TouchableOpacity>
                    </View>

                    <View style={{ flexDirection: 'row', width: '90%',alignSelf:'center' }}>
                        {item?.attributes?.positions && <View style={{ padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, justifyContent: 'center' }}>
                            <Text style={{ color: '#000', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>
                                {item?.attributes?.positions.length > 13 ? `${item?.attributes?.positions.slice(0, 13)}...` : item?.attributes?.positions}
                            </Text>
                        </View>}

                        {item?.attributes?.industry && <View style={{padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, left: Scale(10), justifyContent: 'center' }}>
                            <Text style={{ color: '#000', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>
                                {item.attributes.industry.length > 13 ? `${item.attributes.industry.slice(0, 13)}...` : item.attributes.industry}
                            </Text>
                        </View>}
                        {(item?.attributes?.duration_of_position !== "NA" && item?.attributes?.duration_of_position !== "") &&
                            <View style={{ padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, left: Scale(20), justifyContent: 'center' }}>
                                <Text style={{ color: '#000', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>{item?.attributes?.duration_of_position} months</Text>
                            </View>
                        }

                    </View>

                    <View style={{ height: Scale(60), flexDirection: 'row', width: '90%', alignSelf: 'center', alignItems: 'center' }}>
                        <View>
                            <Text style={{ color: item.type === "joblisting" ? '#000' : "#fff", fontSize: Scale(14), fontWeight: '700' }}>{item?.attributes?.currency} {item?.attributes?.salary_range}<Text style={{ color: '#A2A5A9' }}>/mo</Text></Text>
                        </View>

                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    renderSeparator = () => (
        <View style={{ height: Scale(25) }} />
    );

    renderFooter = () => {
        //it will show indicator at the bottom of the list when data is loading otherwise it returns null
        if (!this.state.loading) return null;
        return (
            <ActivityIndicator style={{ marginTop: Scale(4) }} size={"small"} color='#2A4E57' />
        );
    };

    handleLoadMore = () => {
        if (this.state.canLoadMore) {
            this.loadMoreJob()
        }
    };

    renderListEmpty = () => {
        return (
            <View style={styles.jobEmptyContainer}>
                <Text style={{ fontSize: Scale(18), color: '#1D292F', fontWeight: '700' }}>No job listed yet</Text>
            </View>
        )
    }
   
    renderListEmptyHorizontal = () => {
        return (
            <View style={styles.emptyContainer}>
                <Text style={{ fontSize: Scale(18), color: '#1D292F', fontWeight: '700' }}>No Ads listed yet</Text>
            </View>
        )
    }

    /* istanbul ignore next */
    recentJobComponent = () => {
        return (
            <View style={{ flex: 1, width: '100%', alignSelf: 'center', }}>
                <View style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    width: '90%',
                    alignSelf: 'center',
                    height: Scale(40),
                    // backgroundColor: 'grey'
                }}>
                    <View style={{ justifyContent: 'center' }}>
                        <Text style={styles.jobPostText}>Recent Jobs</Text>
                    </View>

                    <TouchableOpacity testID="RecentJobsScreen"
                        onPress={() => {
                            this.props.navigation.navigate("RecentJobsScreen")
                        }} style={{ top: 1, justifyContent: 'center' }}>
                        <Text style={{ fontSize: Scale(12), color: '#1D292F', fontWeight: '600' }}>View all</Text>
                    </TouchableOpacity>
                </View>


                <View style={{ top: Scale(5) }}>
                    {this.state.isFetching ?
                        <View style={{ height: Scale(250), width: "100%", justifyContent: 'center' }}>
                            <ActivityIndicator size={"small"} color='#2A4E57' />
                        </View>
                        :
                        <FlatList
                            testID="btnFlatlist"
                            contentContainerStyle={{ paddingBottom: Scale(80) }}
                            showsVerticalScrollIndicator={false}
                            data={this.state.VerticalDataArray}
                            renderItem={({ item, index }) => this.renderVerticalItem(item, index)}
                            ItemSeparatorComponent={() => this.renderSeparator()}
                            onEndReached={() => { this.handleLoadMore() }}
                            ListFooterComponent={this.renderFooter()}
                            onEndReachedThreshold={0.1}
                            ListEmptyComponent={this.renderListEmpty()}
                            bounces={false}
                        />
                    }
                </View>
            </View>
        )
    }

    /* istanbul ignore next */
    onJobShare = async (id) => {
        try {
            const jobListDynamicLink = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${id}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const result = await Share.share({
                message: jobListDynamicLink,
                title: "JobDetail"
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    if (result.activityType === 'com.apple.UIKit.activity.CopyToPasteboard') {
                        Alert.alert('Link copied to clipboard');
                    } else {
                        Alert.alert('Shared with activity type: ' + result.activityType)
                    }
                }
            } else if (result.action === Share.dismissedAction) {
                Alert.alert('dismmised');
            }
        } catch (error: any) {
            Alert.alert(error.message);
        }
    };

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <SafeAreaView style={{ flex: 1, backgroundColor: '#F7F4ED' }}>
                    <ImageBackground source={require('../assets/Background.png')} resizeMode="cover" style={{ flex: 1, }}>
                        {this.renderHeader()}
                        {this.featureJobComponent()}
                        {this.recentJobComponent()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    mainHeaderView: {
        height: Scale(90),
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: verticalScale(10),
        width: '90%',
        alignSelf: 'center',
    },
    image_jobiconHorizontal: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    Ship1Horizontal: {
        height: Scale(40),
        width: Scale(42),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',

    },
    
    emptyContainer: {
        height: Scale(130),
        marginLeft: Scale(15),
        width: Scale(380),
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center"
    },

    jobEmptyContainer: {
        width: "100%",
        alignItems: "center",
        justifyContent: "center"
    },

    jobPostText: {
        fontSize: Scale(20),
        color: '#1D292F', 
        fontWeight: "700"
    }

})
// Customizable Area End