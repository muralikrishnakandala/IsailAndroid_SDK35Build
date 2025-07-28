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
import { SearchBar } from 'react-native-elements';
import * as IMG_CONST from './assets';
import { ActivityIndicator } from 'react-native-paper';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// Customizable Area End
import FeatureJobScreenController from "./FeatureJobScreenController";

export default class FeatureJobScreen extends FeatureJobScreenController {

    // Customizable Area Start
    /* istanbul ignore next */
    renderFeatureJobHeader = () => {
        return (
            <SafeAreaView>
                <ImageBackground source={IMG_CONST.image_head} style={styles.safeFeatureJobImage} >
                    <View style={styles.safeFeatureJobView}>
                        <TouchableOpacity testID='btnFeatureJobGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backFeatureArrow} />
                        </TouchableOpacity>
                        <Text style={styles.hearderFeatureJobTitle}>Featured Job</Text>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    /* istanbul ignore next */
    featureJobSearchComponent = () => {
        return (
            <View style={{ width: '100%', alignSelf: 'center', marginTop: Scale(24) }}>
                <View style={{ justifyContent: 'center'}}>
                    <SearchBar
                        testID="SearchBarFeatureJob"
                        lightTheme round
                        placeholder="Type your preferred job..."
                        value={this.state.searchFeature}
                        containerStyle={styles.containerSearchFeature}
                        inputContainerStyle={styles.inputFeatureContainer}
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
    renderFeatureJobItem = (item: any, index: number) => {        
        let vesselType;
        const itemVesselType = item?.attributes?.joblisting?.vessel_type;
        if (itemVesselType?.length > 14) {
            vesselType = `${itemVesselType.slice(0, 14)}...`;
        } else {
            vesselType = itemVesselType;
        }

        return (
            <TouchableOpacity
                activeOpacity={0.4}
                style={{ marginTop: Scale(5) }}
                testID="verticalData"
                onPress={() => {
                    this.props.navigation.navigate("JobDetails", { listId: item.id, type: item.type });
                }}
            >
                <View style={[{ backgroundColor: "#2E575E" }, styles.featureJobItem]}>
                    <View style={styles.featureJobItemRow}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                            {
                                index % 2 == 0
                                    ?
                                    <View style={styles.itemBorder}>
                                        {item?.attributes?.joblisting?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                        <Image source={IMG_CONST.image_jobicon} style={styles.imageJob} /> }
                                    </View>
                                    :
                                    <View style={styles.viewJob}>
                                        {item?.attributes?.joblisting?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50
                                    }} />
                                        :
                                        <Image source={IMG_CONST.Ship1} style={{ height: Scale(41), width: Scale(44), borderRadius: 50, zIndex: 999 }} /> }
                                    </View>
                            }
                            <View style={{ left: Scale(10) }}>
                                <Text style={{ fontWeight: '900', fontSize: Scale(14), color: "#fff" }}>{item?.attributes?.joblisting?.job_title.length > 25 ? `${item.attributes.joblisting?.job_title.slice(0, 25)}...` : item.attributes?.joblisting?.job_title}</Text>
                                <Text style={{ fontSize: Scale(14), color:"#fff", top: Scale(3) }}>{vesselType} - {item?.attributes?.joblisting?.starting_condition}</Text>
                            </View>
                        </View>
                            <Text style={{ bottom: Scale(10), right: Scale(5), color: "#fff" }}>Ad</Text>
                    </View>

                    <View style={styles.positionView}>
                        {
                            item?.attributes?.joblisting?.positions && <View style={{ padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, justifyContent: 'center' }}>
                                <Text style={{ color: '#000', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>
                                    {item?.attributes?.joblisting?.positions.length > 13 ? `${item?.attributes?.joblisting?.positions.slice(0, 13)}...` : item?.attributes?.joblisting?.positions}
                                </Text>
                            </View>
                        }
                        {
                            item?.attributes?.joblisting?.industry && <View style={{ padding: Scale(10), backgroundColor: "#EFF1E5", borderRadius: 10, left: Scale(10), justifyContent: 'center' }}>
                                <Text style={{ color: '#000', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>
                                    {item.attributes?.joblisting?.industry.length > 13 ? `${item.attributes?.joblisting?.industry.slice(0, 13)}...` : item.attributes?.joblisting?.industry}
                                </Text>
                            </View>
                        }
                         {(item?.attributes?.joblisting?.duration_of_position !=="NA" && item?.attributes?.joblisting?.duration_of_position !=="") &&
                        <View style={styles.durationView}>
                            <Text style={styles.durationText}>{item?.attributes?.joblisting?.duration_of_position} months</Text>
                        </View>}
                    </View>
                    <View style={styles.salaryView}>
                        <View>
                            <Text style={[{ color: "#fff" }, styles.salaryText]}>{item?.attributes?.joblisting?.currency} {item?.attributes?.joblisting?.salary_range}<Text style={{ color: '#A2A5A9' }}>/mo</Text></Text>
                        </View>
                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    renderFeatureJobSeparator = () => (
        <View style={{ height: Scale(25) }} />
    );

    /* istanbul ignore next */
    recentJobComponent = () => {
        return (
            <View style={{ flex: 1, width: '100%', alignSelf: 'center',}}>
                {this.state.isFetching ?
                    <View style={{ height: Scale(250), width: "100%", justifyContent: 'center' }}>
                        <ActivityIndicator size={"small"} color='#2A4E57' />
                    </View>
                    :
                    <FlatList
                        testID="btnFlatlist"
                        contentContainerStyle={{ paddingBottom: Scale(80),marginTop:Scale(20) }}
                        showsVerticalScrollIndicator={false}
                        data={this.state.listJob && this.state.listJob.filter((item) => item?.attributes?.joblisting?.job_title.toLowerCase()?.includes(this.state.searchFeature.toLowerCase()))}
                        renderItem={({ item, index }) => this.renderFeatureJobItem(item, index)}
                        ItemSeparatorComponent={() => this.renderFeatureJobSeparator()}
                        ListEmptyComponent={this.renderListEmpty()}
                        bounces={false} 
                    />
                }
            </View>
        )
    }

    /* istanbul ignore next */
    onJobFeatureShare = async (featureJobId) => {
        try {
            const jobFeatureDynamicLink = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${featureJobId}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const result = await Share.share({
                message: jobFeatureDynamicLink,
                title: "JobDetail"
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    Alert.alert('shared with activity type of result.activityType Feature job');
                } else {
                    Alert.alert('shared feature job');
                }
            } else if (result.action === Share.dismissedAction) {
                Alert.alert('dismmised feature job');
            }
        } catch (error: any) {
            Alert.alert("Error feature job" + error.message);
        }
    };

    renderListEmpty = () => {
        return (
            <View style={{
                justifyContent: 'center',
                width: '100%',
                alignItems: 'center'
            }}>
                <Text style={{ fontSize: Scale(18), color: '#1D292F', fontWeight: '700' }}>No advertisements present.</Text>
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <SafeAreaView style={{ flex: 1, backgroundColor: '#F7F4ED' }}>
                    <ImageBackground source={require('../assets/Background.png')} resizeMode="cover" style={{ flex: 1, }}>
                        {this.renderFeatureJobHeader()}
                        {this.featureJobSearchComponent()}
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
    safeFeatureJobImage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
    safeFeatureJobView: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderFeatureJobTitle: {
        fontSize: Scale(24),
        fontWeight: '700',
        color: '#FCFFF5',
        right: 15
    },
    backFeatureArrow: {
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
    featureJobItemRow: {
        height: Scale(70),
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '90%',
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: Scale(10)
    },
    itemBorder: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CDD5B2'
    },
    imageJob: {
        height: Scale(53),
        width: Scale(57),
        borderRadius: 50,
        zIndex: 999
    },
    viewJob: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#CDD5B2'
    },
    salaryView: {
        height: Scale(60),
        flexDirection: 'row',
        width: '90%',
        alignSelf: 'center',
        alignItems: 'center'
    },
    salaryText: {
        fontSize: Scale(14),
        fontWeight: '700'
    },
    durationView: {
        padding: Scale(10),
        backgroundColor: "#EFF1E5",
        borderRadius: 10,
        left: Scale(20),
        justifyContent: 'center'
    },
    durationText: {
        color: '#000',
        fontSize: Scale(12),
        fontWeight: '600',
        alignSelf: 'center'
    },
    positionView: {
        flexDirection: 'row',
        width: '90%',
        alignSelf: 'center'
    }
})
// Customizable Area End