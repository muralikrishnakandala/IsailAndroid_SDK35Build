//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity, ImageBackground, ScrollView, Dimensions, Platform } from 'react-native';
// Customizable Area Start
import React from 'react';
import Scale from './../../../../components/src/Scale';
import * as IMG_CONST from './../assets';
import RecruiterJobPostController from './RecruiterJobPostController';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import HTML from 'react-native-render-html';
const { width, height } = Dimensions.get("window")
// Customizable Area End
export default class RecruiterJobPost extends RecruiterJobPostController {
    // Customizable Area Start
    /* istanbul ignore next */
    renderHeadJobPost = () => {
        return (
            <View style={styles.safeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.safeimage}>
                    <View style={styles.safeView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backarrow} />
                        </TouchableOpacity>
                        <Text style={styles.hearderTitle}>Job Post</Text>
                        <TouchableOpacity style={{ bottom: Scale(10), right: Scale(5), marginTop: 10 }} testID='btnShare'
                            onPress={() => {
                                this.props.navigation.navigate("RecruiterEditJobPost", { listId: this.state.propsDetailId,jobdesc:this.state.propsDetail })
                            }}>
                            <Image source={IMG_CONST.jobPostPencil} style={{
                                height: Scale(24),
                                resizeMode: 'cover',
                                width: Scale(24),
                                marginTop: Scale(6)
                            }} />
                        </TouchableOpacity>
                    </View>
                </ImageBackground>
                {this.state.joblistingIcon ? <Image source={{ uri: this.state.joblistingIcon }} style={{
                    alignSelf: 'center',
                    position: 'absolute',
                    height: Scale(72),
                    width: Scale(80.5),
                    marginTop: Platform.OS === "ios" ? height / 5.9 : Scale(105),
                    borderRadius:15
                }} />
                    : <Image source={IMG_CONST.image_jobicon} style={styles.jobImage6} />

                }
            </View>
        )
    }

    /* istanbul ignore next */
    renderJobPostHeader = () => {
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
                <Text style={styles.jobTitle7}>{industry}</Text>
                <Text style={styles.position7}>{positionName}</Text>
                <View style={styles.jobDetailView7}>
                    <View>
                        <Image source={IMG_CONST.image_salary} />
                        <Text style={styles.jobDetailLabel7}>Salary</Text>
                        <Text style={styles.jobDetail7}>{currency} {salary}/mo</Text>
                    </View>
                    {(duration !== "NA" && duration !== "") &&
                        <View>
                            <Image source={IMG_CONST.image_duration} />
                            <Text style={styles.jobDetailLabel7}>Duration</Text>
                            <Text style={styles.jobDetail7}>{duration}</Text>
                        </View>
                    }
                    <View>
                        <Image source={IMG_CONST.image_location} />
                        <Text style={styles.jobDetailLabel7}>Location</Text>
                        <Text style={styles.jobDetail7}>{location}</Text>
                    </View>
                    <View>
                        <Image source={IMG_CONST.image_date} />
                        <Text style={styles.jobDetailLabel7}>Start Date</Text>
                        <Text style={styles.jobDetail7}>{startDate}</Text>
                    </View>
                </View>
            </View>
        )
    }

    /* istanbul ignore next */
    rendorAboutJobPost = () => {
        const item = this.state.propsDetail
        let aboutTheJob = item?.attributes?.job_description
        if(aboutTheJob){
        aboutTheJob = aboutTheJob.replace(/<p><br><\/p>/g, "");
        }

        const sourceAbout = {
            html: aboutTheJob
        };
  
        return (
            <View style={styles.aboutView7}>
                <Text style={styles.aboutJobTitle7}>About the job</Text>
                <View style={{}}>
                <HTML source={sourceAbout}
                    contentWidth={width}
                    baseStyle={{
                        fontSize: Scale(12),
                        fontWeight: '400',
                        color: '#193441',
                        position:'absolute',
                        textAlign:"justify"
                    }}
                />
                 </View>
            </View>
        )
    }

    /* istanbul ignore next */
    rendorJobPostRequirements = () => {
        let aboutTheJob=""
        if(this.state.requirements){
            aboutTheJob = this.state.requirements.replace(/<p><br><\/p>/g, "");
            }
        const sourceRequirement = {
            html: aboutTheJob
        };
        return (
            <View style={styles.aboutView7}>
                <Text style={styles.aboutJobTitle7}>Requirements</Text>
                <View style={{}}>
                <HTML source={sourceRequirement}
                    contentWidth={width}
                    baseStyle={{
                        fontSize: Scale(12),
                        fontWeight: '400',
                        color: '#193441',
                        position:'absolute',
                        textAlign:"justify"
                    }}
                />
                </View>
            </View>
        )
    }

    /* istanbul ignore next */
    renderApplyJobPostNowButton = () => {
        return (
            <TouchableOpacity style={styles.applyNowView}
                onPress={() => {
                    this.props.navigation.navigate("CandidatesList", { jobId: this.props?.route?.params?.listId?.id })
                }}
                testID='btnApplyNow'
            >
                <View style={{ flexDirection: 'row', width: "60%", marginLeft: Scale(5) }}>
                    <Image source={IMG_CONST.ViewCondidate} style={{ height: Scale(24), width: Scale(24), alignSelf: 'center', left: Scale(20) }} />
                    <Text style={styles.applyNowTxt}>View Candidates</Text>
                </View>
                <TouchableOpacity style={styles.shareView} activeOpacity={0.9} testID='btnShare'
                    onPress={() => {
                        this.props.navigation.navigate("CandidatesList", { jobId: this.props?.route?.params?.listId?.id })
                    }}
                >
                    <MaterialIcons name="chevron-right" size={Scale(28)} color="#3E606F" />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }

    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.container7}>
                   {this.renderHeadJobPost()}
                <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    {this.renderJobPostHeader()}
                    {this.rendorAboutJobPost()}
                    {this.rendorJobPostRequirements()}
                    {this.renderApplyJobPostNowButton()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    container7: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    safeareaview: {
    },
    safeView: {
        flexDirection: 'row',
        height: Scale(170),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-30),
        marginHorizontal: Scale(20)
    },
    safeimage: {
        height: Scale(170),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingTop:Scale(20)
    },
    hearderTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5' },
    jobImage6: {
        alignSelf: 'center',
        position: 'absolute',
        height: Scale(72),
        width: Scale(80.5),
        marginTop: Platform.OS === "ios" ? height / 5.9 : Scale(105),
        top: Scale(-30),
    },
    backarrow: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    jobDetail7: {
        color: '#193441',
        fontWeight: '700',
        fontSize: Scale(12),
        textAlign: 'center',
        width:'90%',left:Scale(6)
    },
    jobDetailLabel7: {
        color: '#193441',
        fontSize: Scale(10),
        textAlign: 'center',
        fontWeight: '600',
        // position: 'absolute',
        marginTop: Scale(-15)
    },
    aboutJobTitle7: {
        fontSize: Scale(14),
        fontWeight: '700',
        color: '#193441'
    },

    jobTitle7: { fontSize: Scale(16), color: '#193441', fontWeight: '600', textAlign: 'center', marginTop: Scale(26) },
    position7: { fontSize: Scale(32), color: '#193441', fontWeight: '700', textAlign: 'center', marginTop: Scale(4) },
    aboutView7: {
        paddingHorizontal: Scale(20),
        marginTop: Scale(10)
    },
    aboutJobdesc7: {
        fontSize: Scale(12),
        fontWeight: '400',
        color: '#193441',
        marginTop: Scale(6)
    },
    jobDetailView7: { flexDirection: 'row', justifyContent: 'space-evenly', marginTop: Scale(4), marginHorizontal: Scale(18) },
    shareView: { height: Scale(53), width: Scale(53), borderRadius: Scale(16), backgroundColor: '#FCFFF5', justifyContent: 'center', alignItems: 'center', marginRight: Scale(5) },
    applyNowView: { height: Scale(64), width: '90%', marginHorizontal: Scale(20), backgroundColor: '#3E606F', borderRadius: Scale(20), alignItems: 'center', flexDirection: 'row', marginTop: Scale(24), marginBottom: Scale(30), justifyContent: 'space-between' },
    applyNowTxt: { color: '#FCFFF5', fontSize: Scale(18), marginLeft: Scale(30), fontWeight: "400", alignSelf: 'center' },
})
// Customizable Area End