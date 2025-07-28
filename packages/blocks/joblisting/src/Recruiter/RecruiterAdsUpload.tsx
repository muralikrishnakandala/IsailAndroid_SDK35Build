//@ts-nocheck
import {
    Text, StyleSheet, View, SafeAreaView, TouchableOpacity,ImageBackground,
    Image, ScrollView, Modal, Picker, ActivityIndicator
} from 'react-native'
// Customizable Area Start
import React from 'react'
import RecruiterAdsUploadController from './RecruiterAdsUploadController';
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import { Dropdown } from 'react-native-element-dropdown';
export const configJSON = require("../config");
// Customizable Area End
export default class RecruiterAdsUpload extends RecruiterAdsUploadController {
    // Customizable Area Start
    renderHeadEditRecUploadAds = () => {
        return (
            <SafeAreaView>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImgSyleOfAds} >
                    <View style={styles.editCvHeaderViewOfAds}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.editCvBackArrowOfAds} />
                        </TouchableOpacity>
                        <Image source={IMG_CONST.Centerlogo_img} style={styles.editCVHeaderCenterLogoOfAds} />
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    renderEditCvFormRecUploadAds = () => {
        const jobTitle=this.state.ResponceDataId.map(
            (job)=>({label:job.attributes.job_title, value: job.id})
        )
        return (
            <View>
                <Text style={styles.editcvTitleOfAds}>Upload Ad</Text>
                <Text style={styles.labelTxtStyleOfAds}>Joblisting</Text>
                <Dropdown
                    testID="PickerId"
                    style={styles.dropdownJobPost}
                    placeholderStyle={styles.placeholderStyleJobPost}
                    selectedTextStyle={styles.selectedTextStyleJobPost}
                    inputSearchStyle={styles.inputSearchStyleJobPost}
                    iconStyle={styles.iconStyleJobPost}
                    containerStyle={{ padding: Scale(15), width: '90%' }}
                    itemContainerStyle={{ padding: Scale(6) }}
                    maxHeight={300}
                    value={this.state.Joblisting_ids}
                    placeholder={configJSON.categoryPlaceHolder}
                    data={jobTitle}
                    onChange={this.handleJoblisting}
                    renderItem={this.renderItemofCategory} 
                    labelField={"label"} 
                    valueField={"value"}
                    />
            </View>
        )
    }

    popUpModelRecUploadJob = () => {
        return (
            <Modal
                testID="modelid"
                transparent={true}
                animationType="fade"
                visible={this.state.modalVisibleAds}
                onRequestClose={() => {
                    this.setState({ modalVisibleAds: false });
                }}
            >
                <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#00000060" }}>
                    <View style={{ width: Scale(320), justifyContent: "space-around", height: Scale(150), borderRadius: Scale(15), alignItems: "center", backgroundColor: "#fff" }}>
                        <View>
                            <Image source={IMG_CONST.postAddSuccess} style={{ width: 50, height: 50, alignSelf: 'center', marginBottom: Scale(15) }} />
                            <Text style={{ fontSize: 14, fontWeight: '600' }}>Ads Uploaded successfully!</Text>
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }
   
    renderItemofCategory = (item: { label: string, value: string }) => {
        return (
            <View  style={styles.itemJobPost}>  
                <Text style={styles.textItemJobPost}>{item.label}</Text>
            </View>
        )
    };
    renderContinueRecUploadJob = () => {
        /* istanbul ignore next */
        return (
            <TouchableOpacity testID={"onUploadAds1"} style={styles.applyNowViewOfAds}
                onPress={() => this.onUploadAds()}
            >
                {this.state.isLoadingText ? <ActivityIndicator size={"small"} color='#fff' style={{ right: Scale(5), zIndex: 999, marginLeft: Scale(170) }} /> : <Text style={styles.applyNowTxtOfAds}>Post Ad</Text>}
                <TouchableOpacity testID={"onUploadAds2"} style={styles.shareViewOfAds} activeOpacity={0.9} onPress={() => this.onUploadAds()}>
                    <Image source={IMG_CONST.image_vector} style={{ height: Scale(24), width: Scale(24) }} />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.containerOfAds}>
                <ScrollView showsVerticalScrollIndicator={false} >
                {this.renderHeadEditRecUploadAds()}
                    {this.renderEditCvFormRecUploadAds()}
                    {this.popUpModelRecUploadJob()}
                    {this.renderContinueRecUploadJob()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    containerOfAds: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerImgSyleOfAds: {
        height: Scale(122),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center'
    },
    editCvHeaderViewOfAds: {
        flexDirection: 'row',
        width: Scale(220),
        marginLeft: Scale(15),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20)
    },
    editCvBackArrowOfAds: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    txtInputOfAds: {
        marginHorizontal: Scale(20),
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1), paddingVertical: Scale(7),
        marginTop: Scale(8)
    },
    editcvTitleOfAds: {
        fontSize: Scale(36), fontWeight: '700',
        color: '#193441',
        marginHorizontal: Scale(20)
    },
    editCVHeaderCenterLogoOfAds: {
        height: Scale(32),
        width: Scale(70)
    },
    labelTxtStyleOfAds: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(50),
        lineHeight: Scale(19.07),
        color: '#193441',
    },
    shareViewOfAds: {
        height: Scale(56),
        width: Scale(56), borderRadius: Scale(40),
        backgroundColor: '#FCFFF5',
        justifyContent: 'center',
        alignItems: 'center', marginRight: Scale(3)
    },
    applyNowViewOfAds: {
        height: Scale(64), width: '90%',
        marginHorizontal: Scale(20),
        backgroundColor: '#3E606F',
        borderRadius: Scale(40), alignItems: 'center',
        flexDirection: 'row', marginTop: Scale(100),
        justifyContent: 'space-between',
    },
    applyNowTxtOfAds: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        marginLeft: Scale(140)
    },
    dropdownJobPost: {
        marginTop: Scale(5),
        height: Scale(40),
        width: "90%",
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
    },
    placeholderStyleJobPost: {
        fontSize: Scale(14.5),
    },
    selectedTextStyleJobPost: {
        fontSize: Scale(14),
    },
    iconStyleJobPost: {
        width: 20,
        height: 20,
    },
    inputSearchStyleJobPost: {
        height: 40,
        fontSize: Scale(15),
    },
    itemJobPost: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemJobPost: {
        flex: 1,
        fontSize: Scale(15.5),
    },
})
// Customizable Area End