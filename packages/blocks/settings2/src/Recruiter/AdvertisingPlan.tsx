//@ts-nocheck
import React from "react";
// Customizable Area Start
import {
    TouchableOpacity,
    SafeAreaView,
    View,
    StyleSheet,
    ImageBackground,
    Text,
    Image,
    FlatList,
    ActivityIndicator
} from "react-native";
import * as IMG_CONST from "../assets";
import Entypo from 'react-native-vector-icons/Entypo';
import Scale from "../../../../components/src/Scale";
export const configJSON = require("../config");
// Customizable Area End

import AdvertisingPlanScreenController, {
    Props,
} from "./AdvertisingPlanScreenController";

export default class AdvertisingPlanScreen extends AdvertisingPlanScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start

        // Customizable Area End
    }

    renderHeader = () => {
        return (
            <View style={styles.adsheaderview}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.adsheaderimage} >
                    <View style={styles.adsSafeView}>
                        <TouchableOpacity testID='btnGoBack' style={{zIndex:4}} onPress={() => this.props.navigation.goBack()}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.adsBackArrow} />
                        </TouchableOpacity>
                        <View style={{ alignItems: "center", justifyContent: 'center', position: "absolute", width: "100%",height:Scale(40)}}>
                            <Text style={{ color: "#fff", fontSize: Scale(24), fontWeight: '700', }}>Advertising Plan</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    generalOptions = () => {
        return (
            <View>

               { this.state.activeAdvertisingPlan!==""&&<TouchableOpacity testID="btnFrequency" activeOpacity={0.8} style={styles.generalOptionsBtn} onPress={() => this.props.navigation.navigate("FrequencyScreen")}>
                    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Display Frequency</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: Scale(12), fontWeight: '400', color: '#193441', right: Scale(13) }}>{this.state.FrequencyData}</Text>
                        <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                    </View>
                </TouchableOpacity>}

               { this.state.activeAdvertisingPlan!==""&&<TouchableOpacity testID="btnStastics" activeOpacity={0.8} style={styles.generalOptionsBtn} onPress={() => this.props.navigation.navigate("StatisticsScreen")}>
                    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
                        <Text style={{ fontSize: 16, fontWeight: '600', color: '#142732', left: Scale(16) }}>Statistics</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                        <Entypo name="chevron-small-right" size={Scale(24)} color="#193441" />
                    </View>
                </TouchableOpacity>}
            </View>
        )
    }

    renderAdItem = (item: any, index: number) => {
        const vessel_type = item.vessel_type.length > 14 ? `${item.vessel_type.slice(0, 14)}...` : item.vessel_type
        /*istanbul ignore next*/
        return (
            <TouchableOpacity style={styles.marginTop5} testID="verticalData"
                onPress={() => this.props.navigation.navigate("JobDetails", { listId: item.id })}
            >
                <View style={styles.adView}>
                    <View style={styles.adMainView}>
                        <View style={styles.adImg}>
                                    <View style={styles.imgView}>
                                        {item?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.joblisting_icon?.url }} style={{
                                            height: 50,
                                            width: 51,
                                            borderRadius: 50
                                        }} /> :
                                        <Image source={IMG_CONST.image_jobicon} style={styles.adImg1Style} />}
                                    </View>
                            <View style={{ left: Scale(10) }}>
                                <Text style={styles.jobTitleTxt}>{item.job_title.length > 25 ? `${item.job_title.slice(0, 25)}...` : item.job_title}</Text>
                                <Text style={styles.vesselTypeTxt}>{vessel_type} - {item.starting_condition}</Text>
                            </View>
                        </View>
                        <View style={styles.adMarkView}>
                            <Image source={IMG_CONST.report} style={{ marginRight: Scale(4) }} />
                            <Text style={styles.adTxt}>Ad</Text>
                        </View>
                    </View>

                    <View style={styles.adSubView}>
                        {item.positions[0] && <View style={styles.adDetailView}>
                            <Text style={styles.adDetailTxt}>
                                {item.positions[0].length > 13 ? `${item.positions[0].slice(0, 13)}...` : item.positions[0]}
                            </Text>
                        </View>}

                        {item.industry && <View style={styles.adDetail2View}>
                            <Text style={styles.adDetail2Txt}>
                                {item.industry.length > 13 ? `${item.industry.slice(0, 13)}...` : item.industry}
                            </Text>
                        </View>}

                        {item.duration_of_position !== "NA" && <View style={styles.adDetail3View}>
                            <Text style={styles.adDetail3Txt}>{item.duration_of_position}</Text>
                        </View>}

                    </View>

                    <View style={{ height: Scale(60), flexDirection: 'row', width: '90%', alignSelf: 'center', alignItems: 'center' }}>
                        <View>
                            <Text style={{ color: '#FCFFF5', fontSize: Scale(18), fontWeight: '700' }}>{item.currency} {item.salary_range}<Text style={{ color: '#FCFFF5', fontWeight: '600' }}>/mo</Text></Text>
                        </View>

                    </View>
                </View>
            </TouchableOpacity>
        )
    }

    renderSeparator = () => (
        <View style={{ height: Scale(25) }} />
    );

    renderAdsContent() {
        if (this.state.isFetching) {
            return (
                <View style={styles.ActivityIndicatorCss}>
                    <ActivityIndicator size={"small"} color='#2A4E57' />
                </View>
            );
        }

        if (this.state.NoAds) {
            return (
                <View style={{ flex: 1, width: '100%', justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ fontSize: Scale(20), fontWeight: "700" }}>{this.state.NoAds}</Text>
                </View>
            );
        }
        return (
            <FlatList
                testID="adsFlatlist"
                contentContainerStyle={{ paddingBottom: Scale(80) }}
                showsVerticalScrollIndicator={false}
                data={this.state.ads}
                renderItem={({ item, index }) => this.renderAdItem(item, index)}
                ItemSeparatorComponent={() => this.renderSeparator()}
            />
        );
    }

    renderAds = () => {
        return (
            <View style={{ flex: 1, width: '100%' }}>
                <Text style={styles.yourAdsTitle}>Your Ads</Text>
                {this.state.activeAdvertisingPlan!==""?this.renderAdsContent():<TouchableOpacity testID={"navigateToPlanScreen"} onPress={()=>this.navigateToPlanScreen()}style={styles.advertisingPlanContainer}><Text style={styles.advertisingPlanText}>{configJSON.accessAdvertisements}</Text></TouchableOpacity>}
               {this.state.activeAdvertisingPlan!==""&& <TouchableOpacity style={styles.UploadAdTouchable} testID={"uploadAd"} onPress={() => this.props.navigation.navigate("RecruiterAdsUpload")}>
                    <View style={styles.UploadAdView}>
                        <Image source={IMG_CONST.uploadImg} style={styles.imgUpload} />
                        <Text style={styles.UploadAdText}>{this.state.ads.length !== 0 ? "Upload more" : "Upload Ad"}</Text>
                    </View>
                </TouchableOpacity>}
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView2}>
                    <ImageBackground source={IMG_CONST.Backgroung_img} resizeMode="cover" style={styles.backgroundCss2}>
                        {this.renderHeader()}
                        {this.generalOptions()}
                        {this.renderAds()}
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    SafeAreaView2: { flex: 1 },
    backgroundCss2: { flex: 1 },
    generalOptionsBtn: {
        borderBottomWidth: 1, borderBottomColor: '#D1DBBD',
        backgroundColor: 'transparent', height: Scale(65),
        width: '100%', alignSelf: 'center',
        flexDirection: 'row', justifyContent: 'space-between',
        marginHorizontal: Scale(40)
    },
    adsheaderimage: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingBottom: Scale(20),
        paddingTop: Scale(30)
    },
    adsheaderview: {
        height: Scale(122)
    },
    adsSafeView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(-20)

    },
    adsBackArrow: {
        height: Scale(22),
        width: Scale(22),
        marginLeft: Scale(15)
    },
    yourAdsTitle: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(42.66),
        marginHorizontal: Scale(20),
        color: '#193441',
        marginTop: Scale(10)
    },
    UploadAdTouchable: {
        height: Scale(56),
        width: "90%", alignSelf: "center",
        marginTop: Scale(10), borderWidth: 2,
        borderColor: '#193441',
        borderRadius: 12, zIndex: 999,
        backgroundColor: "#FFFFFF",
        justifyContent: 'center',
        alignItems: 'center', bottom: Scale(20)
    },
    UploadAdView: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: "40%",
        right: 8
    },
    UploadAdText: {
        fontSize: Scale(14),
        fontWeight: "700",
        color: "#193441",
        left: 10,
        alignSelf: 'center'
    },
    imgUpload: { height: 24, width: 24 },
    marginTop5: { marginTop: Scale(5) },
    adView: { height: Scale(180), width: '90%', backgroundColor: '#2A4E57', borderRadius: 10, justifyContent: 'space-around', alignSelf: 'center' },
    adMainView: { height: Scale(70), flexDirection: 'row', justifyContent: 'space-between', width: '90%', alignSelf: 'center', alignItems: 'center', marginTop: Scale(10) },
    adImg: { flexDirection: 'row', justifyContent: 'space-between' },
    adImg1Style: { height: Scale(53), width: Scale(57), borderRadius: 50, zIndex: 999 },
    adImg2Style: { height: Scale(41), width: Scale(44), borderRadius: 50, zIndex: 999 },
    imgView: { height: Scale(50), width: Scale(50), borderRadius: 50, justifyContent: 'center', alignItems: 'center', backgroundColor: '#CDD5B2' },
    jobTitleTxt: { fontWeight: '900', fontSize: Scale(16), color: '#FCFFF5' },
    vesselTypeTxt: { fontSize: Scale(15), color: '#FCFFF5', top: Scale(3) },
    adMarkView: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start' },
    adTxt: { fontSize: Scale(14), fontWeight: '600', color: "#FCFFF5" },
    adSubView: { flexDirection: 'row', width: '90%', alignSelf: 'center', },
    adDetailView: { padding: Scale(10), backgroundColor: "#73989C", borderRadius: 10, justifyContent: 'center' },
    adDetailTxt: { color: '#FCFFF5', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' },
    adDetail2View: { padding: Scale(10), backgroundColor: "#73989C", borderRadius: 10, left: Scale(10), justifyContent: 'center' },
    adDetail2Txt: { color: '#FCFFF5', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' },
    adDetail3View: { padding: Scale(10), backgroundColor: "#73989C", borderRadius: 10, left: Scale(20), justifyContent: 'center' },
    adDetail3Txt: { color: '#FCFFF5', fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' },
    ActivityIndicatorCss: {
        height: Scale(130),
        width: "100%",
        justifyContent: 'center'
    },advertisingPlanContainer:{
        height: Scale(60),
        width: "90%",
         alignSelf: "center",
        marginTop: Scale(45),
        backgroundColor:'#193441',
        zIndex: 999,
        justifyContent: 'center',
        borderRadius:Scale(20),
        alignItems: 'center', bottom: Scale(20)
    },advertisingPlanText:
    {color:"white",fontSize:20}
    ,advertisingPlanConatinerText:{
         flexDirection: 'row'
    , alignItems: 'center',
    marginLeft:Scale(40) 
   },advertisingPlanText2:{
    width:Scale(280),
    textAlign:"right",
    fontSize: Scale(12),
     fontWeight: '400', 
     color: '#193441' 
     }
})
// Customizable Area End