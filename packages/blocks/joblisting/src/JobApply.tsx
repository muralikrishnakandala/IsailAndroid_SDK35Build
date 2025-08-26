//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity, FlatList, Share, Alert, TextInput, ImageBackground, ScrollView, ActivityIndicator } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import LoadingModal from './../../../components/src/LoadingModal';
import * as IMG_CONST from './assets';
import JobApplyController from './JobApplyController';
import dynamicLinks from '@react-native-firebase/dynamic-links';
// Customizable Area End
export default class JobApply extends JobApplyController {
    // Customizable Area Start
    renderHead1 = () => {
        return (
            <View style={styles.safeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.safeimage} >
                    <View style={styles.safeView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backarrow} />
                        </TouchableOpacity>
                        <Text style={styles.hearderTitle}>Job Apply</Text>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderResume = (item: any) => {
        return (
            <View style={styles.ResumeMain}>
                <View style={styles.ResumeSecond}>
                    <Text style={styles.PDF}>PDF</Text>
                </View>
                <Text style={{ alignSelf: 'center', position: 'absolute' }}>{item.name}</Text>
            </View>
        )
    }
    /* istanbul ignore next */
    contactForm = () => {
        return (
            <View style={{ width: "90%", alignSelf: "center", top: Scale(20) }}>
                <Text style={styles.contactInfo}>Contact Info</Text>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Full Name</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputFullName"}
                            style={styles.input}
                            value={this.state.fullName}
                            onChangeText={(text) => this.setState({ fullName: text })}
                            autoCapitalize='none'
                            placeholder='Your first name'
                            placeholderTextColor='#193441'
                        />
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Phone Number</Text>
                    <View style={styles.formSecondView}>
                        {/* <Text style={{color:"#193441",fontSize:Scale(12)}}>+91 -</Text> */}
                        <TextInput
                            testID={"txtInputPhone"}
                            style={styles.input}
                            value={this.state.phone}
                            onChangeText={(text) => this.setState({ phone: text })}
                            autoCapitalize='none'
                            placeholder='Enter Your Phone Number'
                            keyboardType="numeric"
                            placeholderTextColor='#193441'
                        />
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Email</Text>
                    <View style={styles.formSecondView}>
                        <TextInput
                            testID={"txtInputEmail"}
                            style={styles.input}
                            value={this.state.email}
                            onChangeText={(text) => this.setState({ email: text })}
                            autoCapitalize='none'
                            placeholder='preset email id here'
                            placeholderTextColor='#193441'
                        />
                    </View>
                </View>

                <View style={styles.formMain}>
                    <Text style={styles.mainTextName}>Resume</Text>
                    {this.state.cvCertificates?.length > 0 &&
                        <View style={styles.ResumeMain}>
                            <View style={styles.ResumeSecond}>
                                <Text style={styles.PDF}>PDF</Text>
                            </View>
                            <Text style={styles.uploadedFileName}>{this.state.cvCertificates[0].name ? this.state.cvCertificates[0].name?.slice(0, 20) + ".." : "CV"}</Text>
                            <TouchableOpacity style={styles.deleteIconBox} testID="deleteResumeButton" onPress={() => this.deleteUploadedResume()}>
                                <Text style={styles.deleteIconText}>X</Text>
                            </TouchableOpacity>
                        </View>
                    }

                    <TouchableOpacity style={styles.UploadCvTouchable} testID={"btnUploadCVCert"} onPress={() => this.uploadCVCert()}>
                        <View style={styles.UploadCvView}>
                            <Image source={IMG_CONST.UploadImage} style={styles.imgUpload} />
                            <Text style={styles.UploadCvText}>{this.state.cvCertificates?.length > 0 ? "Upload another" : "Upload CV"}</Text>
                        </View>
                    </TouchableOpacity>
                    <Text style={{
                        color: '#193441',
                        fontSize: Scale(13),
                        fontWeight: '600', left: Scale(10), top: Scale(2)
                    }}>format accepted: your_name_cv.pdf</Text>
                </View>
                <View style={styles.formMain}>

                    {this.state.videoApplyFile?.length > 0 &&
                        <View style={styles.ResumeMain}>
                            <View style={styles.ResumeSecond}>
                                <Text style={styles.PDF}>Vid</Text>
                            </View>
                            <Text style={styles.uploadedFileName}>{this.state.videoApplyFile[0]?.name ? this.state.videoApplyFile[0]?.name?.slice(0, 20) + ".." : this.state.videoApplyFile[0].url?.slice(0, 20) + ".."}</Text>
                            <TouchableOpacity style={styles.deleteIconBox} testID="deletevideoApplyNameButton" onPress={() => this.deleteUploadedvideoApply()}>
                                <Text style={styles.deleteIconText}>X</Text>
                            </TouchableOpacity>
                        </View>
                    }
                    <Text style={styles.mainTextName}>Video CV</Text>
                    <TouchableOpacity style={styles.UploadCvTouchable} testID={"btnUploadVideo"} onPress={() => this.uploadVideoApply()}>
                        <View style={styles.UploadCvView}>
                            <Image source={IMG_CONST.UploadImage} style={styles.imgUpload} />
                            <Text style={styles.UploadCvText}>{this.state.videoApplyFile?.length > 0 ? "Upload another" : "Upload Video"}</Text>
                        </View>
                    </TouchableOpacity>
                    <Text style={{
                        color: '#193441',
                        fontSize: Scale(13),
                        fontWeight: '600', left: Scale(10), top: Scale(2)
                    }}>format accepted: Your_name_video_cv.mkv/mp4</Text>
                </View>
                {this.renderPreUploadedSTCW()}
                {this.renderPreUploadedTrainingCertificates()}
            </View>
        )
    }
    /* istanbul ignore next */
    onShareFunction = async (jobApplyId) => {
        try {
            const JobApplyDynamic = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${jobApplyId}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const resultOfShare = await Share.share({
                message: JobApplyDynamic,
                title: "JobApplyDetails"
            });
            if (resultOfShare.action === Share.sharedAction) {
                if (resultOfShare.activityType) {
                    Alert.alert('shared with activity type of resultOfShare.activityType');
                } else {
                    Alert.alert('shared');
                }
            } else if (resultOfShare.action === Share.dismissedAction) {
                Alert.alert('dismmised');
            }
        } catch (errorMess: any) {
            Alert.alert(errorMess.message);
        }
    };
    /* istanbul ignore next */
    renderApplyNowButton1 = () => {
        let listItemId1 = this.state.propsDetailId
        return (
            <TouchableOpacity style={styles.applyNowView1} testID={"btnApplyJobData"}
                onPress={() => this.navigationData(listItemId1)}
            >
                {this.state.isLoading ? <ActivityIndicator size={"small"} color='#FFFCF7' style={styles.applyNowIcon} />
                    : <Text style={styles.applyNowTxt1}>Apply Now</Text>}
                <TouchableOpacity style={styles.shareView1} activeOpacity={0.9}
                    testID='btnShare'
                    onPress={() => this.navigationData(listItemId1)}
                >
                    <Image source={IMG_CONST.image_vector} />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }

    renderPreUploadedSTCW = () => {
        return (
            <View style={styles.formMain}>
                <Text style={styles.mainTextName} testID="STCWCertificatesText">STCW</Text>
                {this.state.uploadedSTCWCertificates?.length > 0 &&
                    <View style={styles.ResumeMain}>
                        <View style={styles.ResumeSecond}>
                            <Text style={styles.PDF}>PDF</Text>
                        </View>
                        <Text style={styles.uploadedFileName}>{this.state.uploadedSTCWCertificates[0]?.name ? this.state.uploadedSTCWCertificates[0]?.name?.slice(0, 20) + ".." : this.state.uploadedSTCWCertificates[0].url?.slice(0, 20) + ".."}</Text>
                        <TouchableOpacity style={styles.deleteIconBox} testID="deleteUploadedSTCWCertificateButton" onPress={() => this.deleteUploadedSTCWCertificate()}>
                            <Text style={styles.deleteIconText}>X</Text>
                        </TouchableOpacity>
                    </View>
                }
                <TouchableOpacity style={styles.UploadCvTouchable} testID="uploadedSTCWCertificatesButton" onPress={() => this.uploadSTCW()}>
                    <View style={styles.UploadCvView}>
                        <Image source={IMG_CONST.UploadImage} style={styles.imgUpload} />
                        <Text style={styles.UploadCvText}>{this.state.uploadedSTCWCertificates?.length > 0 ? "Upload another" : "Upload STCW"}</Text>
                    </View>
                </TouchableOpacity>
                <Text style={styles.fileNameFormatText}>format accepted: your_name_stcw.pdf </Text>
            </View>
        )
    }

    renderPreUploadedTrainingCertificates = () => {
        return (
            <View style={styles.formMain}>
                <Text style={styles.mainTextName} testID="trainingCertificatesText">Training Certificates</Text>
                {this.state.uploadedTrainingCertificates?.length > 0 && this.state.uploadedTrainingCertificates.map((certificate, index) => {
                    /* istanbul ignore next */
                    return (
                        <View key={index} style={styles.ResumeMain}>
                            <View style={styles.ResumeSecond}>
                                <Text style={styles.PDF}>PDF</Text>
                            </View>
                            <Text style={styles.uploadedFileName}>{certificate.name.slice(0, 20) + ".."}</Text>
                            <TouchableOpacity style={styles.deleteIconBox} testID={"deleteUploadedTrainingCertificateButton"} onPress={() => this.deleteUploadedTrainingCertificate(index)}>
                                <Text style={styles.deleteIconText}>X</Text>
                            </TouchableOpacity>
                        </View>
                    )
                }
                )}
                <TouchableOpacity style={styles.UploadCvTouchable} testID="uploadTrainingCertificatesButton" onPress={() => this.uploadTrainingCertificates()}>
                    <View style={styles.UploadCvView}>
                        <Image source={IMG_CONST.UploadImage} style={styles.imgUpload} />
                        <Text style={styles.UploadCvText}>Upload Certificates</Text>
                    </View>
                </TouchableOpacity>
                <Text style={styles.fileNameFormatText} testID="fileNameFormatText">format accepted: your_name_training_Certificates.pdf</Text>
            </View>
        )
    }

    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.container1}>
                <LoadingModal show={this.state.isLoading} />
                {this.renderHead1()}
                <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                    <View >{this.contactForm()}</View>
                    {this.renderApplyNowButton1()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    container1: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    safeareaview: {
        marginBottom: Scale(-10)
    },
    safeimage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(30),
    },
    safeView: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5', right: 15 },
    backarrow: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    contactInfo: {
        fontSize: Scale(36),
        fontWeight: "700",
        color: "#193441"
    },
    input: {
        height: 30,
        padding: 5,
        borderBottomWidth: 1, borderColor: "#000", fontSize: 12.5
    },
    formMain: { marginTop: Scale(20) },
    formSecondView: { marginTop: Scale(10) },
    ResumeMain: {
        height: Scale(56),
        width: "100%",
        marginTop: Scale(15),
        borderWidth: 2,
        borderColor: '#193441',
        borderRadius: 12, zIndex: 999,
        backgroundColor: "#FFFFFF",
        justifyContent: 'center'
    },
    ResumeSecond: {
        height: Scale(53),
        width: Scale(55), borderTopLeftRadius: 12,
        borderBottomLeftRadius: 12,
        backgroundColor: '#FF6A6A',
        justifyContent: 'center',
        alignItems: 'center',
        right: 0.5
    },
    PDF: {
        color: "#FFFFFF",
        fontSize: Scale(13)
    },
    UploadCvTouchable: {
        height: Scale(56),
        width: "100%", alignSelf: "center",
        marginTop: Scale(10), borderWidth: 2,
        borderColor: '#193441',
        borderRadius: 12, zIndex: 999,
        backgroundColor: "#FFFFFF",
        justifyContent: 'center',
        alignItems: 'center',
    },
    UploadCvView: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: "40%",
        right: 8
    },
    UploadCvText: {
        fontSize: Scale(14),
        fontWeight: "700",
        color: "#193441",
        left: 10,
        alignSelf: 'center'
    },
    imgUpload: { height: 24, width: 24 },
    applyNowView1: {
        height: Scale(64), width: '90%',
        marginHorizontal: Scale(20), backgroundColor: '#3E606F',
        borderRadius: Scale(40), alignItems: 'center',
        flexDirection: 'row', marginTop: Scale(50),
        justifyContent: 'space-between',
        marginBottom: 30, top: Scale(20)
    },
    applyNowTxt1: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        marginLeft: Scale(140)
    },
    applyNowIcon: {
        color: '#FCFFF5',
        marginLeft: Scale(168.5)
    },
    shareView1: {
        height: Scale(56),
        width: Scale(56), borderRadius: Scale(40),
        backgroundColor: '#FCFFF5', justifyContent: 'center',
        alignItems: 'center', marginRight: Scale(3)
    },
    mainTextName: {
        color: '#193441',
        fontSize: Scale(16),
        fontWeight: '600'
    },
    previewFlatList: {
        flex: 1
    },
    fileNameFormatText: {
        color: '#193441',
        fontSize: Scale(13),
        fontWeight: '600',
        left: Scale(10),
        top: Scale(2)
    },
    uploadedFileName: { alignSelf: 'center', position: 'absolute' },
    deleteIconBox: {
        height: "100%",
        position: "absolute",
        alignSelf: "flex-end",
        width: Scale(50),
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
    },
    deleteIconText: {
        color: "#000",
        fontSize: 20
    }
})
// Customizable Area End