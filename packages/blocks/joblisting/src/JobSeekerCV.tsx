//@ts-nocheck
import {
    Text,
    StyleSheet,
    View,
    Image,
    TouchableOpacity,
    FlatList,
    ImageBackground,
    ScrollView,
} from "react-native";
// Customizable Area Start
import React from "react";
import Scale from "../../../components/src/Scale";
import * as IMG_CONST from "./assets";
import JobSeekerCVController from "./JobSeekerCVController";

// Customizable Area End
export default class JobSeekerCV extends JobSeekerCVController {
    // Customizable Area Start
    renderJobSeekerCVHead = () => {
        return (
            <View style={styles.jobSeekerCVSafeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.jobSeekerCVSafeimage}>
                    <View style={styles.jobSeekerCVSafeView}>
                        <TouchableOpacity
                            testID="btnGoBack"
                            onPress={() => this.props.navigation.goBack()}
                            style = {{width:"20%"}}
                        >
                            <Image
                                source={IMG_CONST.Backbutton_img}
                                style={styles.jobSeakerBackarrow}
                            />
                        </TouchableOpacity>
                        <View style = {{width:"60%", alignItems:"center",alignContent:"center"}}>
                        <Text style={styles.jobSeakerHearderTitle}>Job Seeker CV</Text>
                        </View>
                        <View style = {{width:"20%"}}>
                        <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        );
    };

    renderJobSeekerFooter = () => {
        return (
            <View style={[styles.jobSeekerFooterContainer, styles.jobSeakerSectionContainer]}>
                <TouchableOpacity
                    style={styles.jobSeekerAcceptButton}
                    testID="btnConnect"
                    onPress={()=>this.props.navigation.navigate("SignupEditCvScreen1")}
                >
                    <Text style={styles.jobSeekerAcceptText}>Go to Edit CV</Text>
                </TouchableOpacity>
            </View>
        );
    }

    // Customizable Area End
    /* istanbul ignore next */
    render() {
        // Customizable Area Start
        return (
            <ImageBackground
                source={IMG_CONST.background_img}
                style={styles.jobSeekerCVcontainer}
                testID="imgBackground"
            >
                {this.renderJobSeekerCVHead()}
                <ScrollView style={styles.styleScroll} showsVerticalScrollIndicator={false}>
                   <Text style={{fontSize:Scale(14),color:"#000",width:"90%",alignSelf:'center'}}>{this.state.jobSeekerCVMessage}</Text>
                    {this.state.jobSeekerCVData?.fullName && (
                        <View style={{ paddingHorizontal: Scale(24) }} testID="sectionName">
                            <Text style={styles.jobSeekerName}>
                                {this.state.jobSeekerCVData?.fullName}
                            </Text>
                        </View>
                    )}
                    {this.state.jobSeekerCVData?.bio && (
                        <View style={styles.jobSeakerSectionContainer}>
                            <Text style={styles.jobSeakerSectionTitle}>Short Bio</Text>
                            <Text style={styles.jobSeekerShortBio}>
                                {this.state.jobSeekerCVData?.bio}
                            </Text>
                        </View>
                    )}
                    {this.state.jobSeekerCVData?.skills && (
                        <View style={styles.jobSeakerSectionContainer}>
                            <Text style={styles.jobSeakerSectionTitle}>Your Skills</Text>
                            <View style={styles.jobSeekerSkillsContainer}>
                                <View style={styles.jobSeekerSkillWrapper}>
                                    <Text style={styles.jobSeekerSkill}>Combat Skills</Text>
                                </View>
                                <View style={styles.jobSeekerSkillWrapper}>
                                    <Text style={styles.jobSeekerSkill}>Mechanical Engineering</Text>
                                </View>
                                <View style={styles.jobSeekerSkillWrapper}>
                                    <Text style={styles.skill}>Engineering</Text>
                                </View>
                                <View style={styles.jobSeekerSkillWrapper}>
                                    <Text style={styles.skill}>Engineering</Text>
                                </View>
                                <View style={styles.jobSeekerSkillWrapper}>
                                    <Text style={styles.skill}>Engineering</Text>
                                </View>
                            </View>
                        </View>
                    )}
                    {this.state.jobSeekerCVData?.workExperiences && (
                        <View style={styles.jobSeakerSectionContainer}>
                            <Text style={styles.sectionTitle}>Work Experience</Text>
                            <View style={styles.jobSeekerWorkExperienceContainer}>
                                <FlatList
                                    data={this.state.jobSeekerCVData?.workExperiences}
                                    renderItem={({ index }) => {
                                        return (
                                            <View style={styles.jobSeekerWorkExperience} key={index}>
                                                <View style={styles.jobSeekerExperienceTitleAndDate}>
                                                    <Text style={styles.jobSeekerExperienceTitle}>
                                                        Chief Engineer
                                                    </Text>
                                                    <Text style={styles.jobSeekerExperienceDate}>
                                                        Feb 2019 - Mar 2020
                                                    </Text>
                                                </View>
                                                <Text style={styles.jobSeekerExperienceShipType}>
                                                    Passenger Ship
                                                </Text>
                                                <Text style={styles.jobSeekerExperienceDescription}>
                                                    Lorem ipsum dolor sit amet consectetur. In lectus dict
                                                    umst dictumst facilisis curabitur. Viverra tellus
                                                    pellen tesque malesuada aenean vestibulum amet.
                                                </Text>
                                            </View>
                                        );
                                    }}
                                    showsVerticalScrollIndicator={false}
                                    scrollEnabled={false}
                                />
                            </View>
                        </View>
                    )}
                    {this.renderJobSeekerFooter()}
                </ScrollView>
            </ImageBackground>
        );
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    jobSeekerCVcontainer: {
        flex: 1,
        backgroundColor: "#FFFCF7",
    },
    styleScroll:{paddingTop:Scale(20)},
    jobSeekerCVSafeareaview: {marginBottom:Scale(-25),},
    jobSeekerCVSafeimage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
        justifyContent: "center",
        paddingTop:Scale(60)
    },
    jobSeekerCVSafeView: {
        flexDirection: "row",
        height: "100%",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: Scale(-30),
        marginHorizontal: Scale(20),
        paddingHorizontal: Scale(14),
    },
    jobSeakerHearderTitle: { fontSize: Scale(24), fontWeight: "700", color: "#FCFFF5" },
    jobSeakerBackarrow: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: "cover",
    },
    jobSeakerSectionTitle: {
        fontSize: Scale(14),
        fontWeight: "700",
        color: "#193441",
    },
    jobSeakerSectionContainer: {
        paddingHorizontal: Scale(24),
        marginTop: Scale(24),
    },
    jobSeekerName: {
        fontSize: Scale(32),
        color: "#193441",
    },
    jobSeekerShortBio: {
        fontSize: Scale(12),
        fontWeight: "400",
        color: "#193441",
        marginTop: Scale(8),
    },
    jobSeekerSkillsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginBottom: Scale(8),
    },
    jobSeekerSkillWrapper: {
        marginTop: Scale(8),
        marginRight: Scale(8),
        borderRadius: Scale(24),
        backgroundColor: "#91AA9D80",
        paddingVertical: Scale(6),
        paddingHorizontal: Scale(16),
    },
    jobSeekerSkill: {
        fontSize: Scale(10),
        fontWeight: "400",
        color: "#193441",
    },
    jobSeekerWorkExperienceContainer: {
        marginTop: Scale(12),
    },
    jobSeekerWorkExperience: {
        borderLeftWidth: Scale(4),
        borderColor: "#91AA9D",
        padding: Scale(20),
        backgroundColor: "#91AA9D1A",
        marginBottom: Scale(16),
    },
    jobSeekerExperienceTitleAndDate: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    jobSeekerExperienceTitle: {
        color: "#193441",
        fontSize: Scale(20),
        fontWeight: "700",
    },
    jobSeekerExperienceDate: {
        color: "#193441",
        fontSize: Scale(12),
        fontWeight: "600",
    },
    jobSeekerExperienceShipType: {
        color: "#193441",
        fontSize: Scale(12),
        fontWeight: "600",
        marginTop: Scale(8),
    },
    jobSeekerExperienceDescription: {
        color: "#193441",
        fontSize: Scale(12),
        fontWeight: "300",
        marginTop: Scale(10),
    },
    jobSeekerFooterContainer: {
        flexDirection: "row",
        paddingBottom: Scale(24),
    },
    jobSeekerRejectButton: {
        borderWidth: Scale(1),
        borderRadius: Scale(15),
        borderColor: "#193441",
        backgroundColor: "#FFFCF7",
        flex: 2,
        padding: Scale(10),
        justifyContent: "center",
        alignItems: "center",
    },
    jobSeekerRejectText: {
        color: "#193441",
        fontSize: Scale(18),
        fontWeight: "400",
    },
    jobSeekerAcceptButton: {
        borderWidth: Scale(1),
        borderRadius: Scale(15),
        borderColor: "#3E606F",
        backgroundColor: "#3E606F",
        flex: 3,
        padding: Scale(10),
        marginLeft: Scale(8),
        justifyContent: "center",
        alignItems: "center",
    },
    jobSeekerAcceptText: {
        color: "#FFFCF7",
        fontSize: Scale(18),
        fontWeight: "400",
    },
});
  // Customizable Area End