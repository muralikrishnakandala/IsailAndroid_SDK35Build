//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity, ImageBackground, ScrollView, Share, Alert, Dimensions, Platform } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import JobDetailsController from './JobDetailsController';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import HTML from 'react-native-render-html';
const { width, height } = Dimensions.get("window")
// Customizable Area End
export default class JobDetails extends JobDetailsController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.safeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.safeimage} >
                    <View style={styles.safeView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backarrow} />
                        </TouchableOpacity>
                        <Text style={styles.hearderTitle}>{this.getHeaderTitle()}</Text>
                        <TouchableOpacity style={{ bottom: Scale(10), right: Scale(5), marginTop: 10 }} testID='btnShare1'
                            onPress={() => {
                                this.onShare()
                            }}>
                            <Image source={IMG_CONST.Share} style={{
                                height: Scale(27),
                                width: Scale(27),
                                resizeMode: 'cover'
                            }} />
                        </TouchableOpacity>
                    </View>
                </ImageBackground>
                {this.state.joblistingIconJoDetail ? <Image source={{ uri: this.state.joblistingIconJoDetail }} style={{
                    alignSelf: 'center',
                    width: Scale(80.5),
                    bottom:Scale(10),
                    borderRadius:15,
                    position: 'absolute',
                    height: Scale(72),
                }} />
                    :
                <Image source={IMG_CONST.image_jobicon} style={styles.jobImage} />}
            </View>
        )
    }
    /* istanbul ignore next */
    renderJobHeader = () => {
        const item = this.state.propsDetail
        const positionName = item?.attributes?.job_title
        const industry = item?.attributes?.vessel_type
        const salary = item?.attributes?.salary_range
        const currency = item?.attributes?.currency
        const duration = item?.attributes?.duration_of_position
        const location = item?.attributes?.location
        const startDate = item?.attributes?.starting_condition

        return (
            <View>
                <Text style={styles.jobTitle}>{industry}</Text>
                <Text style={styles.position}>{positionName}</Text>
                <View style={styles.jobDetailView}>
                    <View>
                        <Image source={IMG_CONST.image_salary} />
                        <Text style={styles.jobDetailLabel}>Salary</Text>
                        <Text style={styles.jobDetail}>{currency} {salary}/mo</Text>
                    </View>
                    {(duration !== "NA" && duration !== "") &&
                        <View>
                            <Image source={IMG_CONST.image_duration} />
                            <Text style={styles.jobDetailLabel}>Duration</Text>
                            <Text style={styles.jobDetail}>{duration} months</Text>
                        </View>
                    }
                    <View>
                        <Image source={IMG_CONST.image_location} />
                        <Text style={styles.jobDetailLabel}>Location</Text>
                        <Text style={styles.jobDetail}>{location}</Text>
                    </View>
                    <View>
                        <Image source={IMG_CONST.image_date} />
                        <Text style={styles.jobDetailLabel}>Start Date</Text>
                        <Text style={styles.jobDetail}>{startDate}</Text>
                    </View>
                </View>
            </View>
        )
    }
    /* istanbul ignore next */
    rendorAboutJob = () => {
        const item = this.state.propsDetail
        let aboutTheJob = item?.attributes?.job_description
        const sourceDetail = {
            html: aboutTheJob
        };
        return (
            <View style={styles.aboutView}>
                <Text style={styles.aboutJobTitle}>About the job</Text>
                <HTML source={sourceDetail}
                    baseStyle={{
                        fontSize: Scale(12),
                        fontWeight: '400',
                        color: '#193441',
                    }}
                    contentWidth={width}
                />
            </View>
        )
    }

    rendorJobRequirements = () => {
        const sourceRequirement1 = {
            html: this.state.requirements
        };
        return (
            <View style={styles.aboutView}>
                <Text style={styles.aboutJobTitle}>Requirements</Text>
                <HTML source={sourceRequirement1}
                    baseStyle={{
                        fontSize: Scale(12),
                        fontWeight: '400',
                        color: '#193441',
                    }}
                    contentWidth={width}
                />
            </View>
        )
    }

    /*istanbul ignore next*/
    onShare = async () => {
        console.log(this.state.propsDetailId, "this.state.propsDetailId?????")
        try {
            const jobDetailDynamicLink = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${this.state.propsDetailId}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const result = await Share.share({
                message: jobDetailDynamicLink,
                title: "JobDetails"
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
        } catch (errorJobDetails: any) {
            Alert.alert(errorJobDetails.message);
        }
    };
    /* istanbul ignore next */
    renderApplyNowButton = () => {
        return (
            <TouchableOpacity style={styles.applyNowView}
                onPress={() => this.props.navigation.navigate("JobApply", { propsDetailId: this.state.propsDetailId })}
                testID='btnApplyNow'
            >
                <Text style={styles.applyNowTxt}>Apply Now</Text>

                <TouchableOpacity style={styles.shareView} activeOpacity={0.9} testID='btnShare'
                    onPress={() => this.props.navigation.navigate("JobApply", { propsDetailId: this.state.propsDetailId })}>
                    <Image source={IMG_CONST.image_vector} />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }
    /* istanbul ignore next */
    renderJobDetailButton = () => {
        const jobId = this.state.propsDetail?.attributes?.id;
        if (!this.showGoToJobButton()) return <></>;
        return (
            <TouchableOpacity style={styles.applyNowView}
                onPress={() => this.props.navigation.push("JobDetails", { listId: jobId, type: "joblisting" })}
                testID='btnApplyNow'
            >
                <Text style={styles.applyNowTxt}>Go To Job</Text>

                <TouchableOpacity style={styles.shareView} activeOpacity={0.9} testID='btnShare'
                    onPress={() => this.props.navigation.push("JobDetails", { listId: jobId, type: "joblisting" })}>
                    <Image source={IMG_CONST.image_vector} />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }
    /* istanbul ignore next */
    renderApplyNowButtonDisable = () => {
        return (
            <View style={styles.applyNowViewdes}>
                <Text style={styles.saveTxtDes}>Applied</Text>
            </View>
        )
    }

    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.container}>
                {this.renderHead()}
               <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderJobHeader()}
                    {this.rendorAboutJob()}
                    {this.rendorJobRequirements()}
                    {this.showApplyButton() ? (
                        <>
                            {this.state.buttonDisable === "Not applied" ? this.renderApplyNowButton() : this.renderApplyNowButtonDisable()}
                        </>
                    ) : undefined}
                    {this.renderJobDetailButton()}
                    <View style={styles.paddingBottom}/>
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    paddingBottom: {marginBottom:Scale(30)},
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    safeareaview: {
        position:"relative"
    },
    safeimage: {
        height: Scale(190),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop:Scale(20)
    },
    safeView: {
        flexDirection: 'row',
        height: Scale(180),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-45),
        marginHorizontal: Scale(20)
    },
    hearderTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5' },
    backarrow: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    jobImage: {
        alignSelf: 'center',
        position: 'absolute',
        height: Scale(72),
        width: Scale(80.5),
        bottom:Scale(10)
    },
    jobDetailLabel: {
        color: '#193441',
        fontSize: Scale(10),
        textAlign: 'center',
        fontWeight: '600',
        // position: 'absolute',
        marginTop: Scale(-15)
    },
    jobDetail: {
        color: '#193441',
        fontWeight: '700',
        fontSize: Scale(12),
        textAlign: 'center',
        width:'90%',left:Scale(6)
    },
    aboutJobTitle: {
        fontSize: Scale(14),
        fontWeight: '700',
        color: '#193441'
    },
    aboutView: {
        paddingHorizontal: Scale(20),
        marginTop: Scale(16)
    },
    aboutJobdesc: {
        fontSize: Scale(12),
        fontWeight: '400',
        color: '#193441',
        marginTop: Scale(6)
    },
    jobTitle: { fontSize: Scale(16), color: '#193441', fontWeight: '600', textAlign: 'center' },
    position: { fontSize: Scale(32), color: '#193441', fontWeight: '700', textAlign: 'center', marginTop: Scale(4) },
    jobDetailView: { flexDirection: 'row', justifyContent: 'space-evenly', marginHorizontal: Scale(20), marginTop: Scale(4) },
    applyNowView: { height: Scale(64), width: '90%', marginHorizontal: Scale(20), backgroundColor: '#3E606F', borderRadius: Scale(40), alignItems: 'center', flexDirection: 'row', marginTop: Scale(24), marginBottom: Scale(30), justifyContent: 'space-between' },
    applyNowTxt: { color: '#FCFFF5', fontSize: Scale(18), marginLeft: Scale(140) },
    shareView: { height: Scale(56), width: Scale(56), borderRadius: Scale(40), backgroundColor: '#FCFFF5', justifyContent: 'center', alignItems: 'center', marginRight: Scale(3) },
    applyNowViewdes: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#B5C4B7', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(60)
    },
    saveTxtDes: {
        color: '#FFFFFF',
        fontSize: Scale(18),
        alignSelf: 'center'
    }
})
// Customizable Area End