//@ts-nocheck
import { Text, StyleSheet, View, TouchableOpacity, ImageBackground, ScrollView } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import PrivacyPolicyScreenController from './PrivacyPolicyScreenController';
import HTML from 'react-native-render-html';
import Entypo from 'react-native-vector-icons/Entypo';

// Customizable Area End
export default class PrivacyPolicyScreen extends PrivacyPolicyScreenController {
    // Customizable Area Start

    // Customizable Area End
    render() {
        // Customizable Area Start
        const sourcePrivcy = {
            html: this.state.privacy.attributes.description
        };
        const tagsStyles = {
            p: { fontSize: Scale(15.5), width: '100%' },
        };

        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.PrivicyContainer}>
                <View>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.headerPrivicyImgBack} >
                        <View style={styles.headerPrivicyContainer}>
                            <TouchableOpacity
                                testID="btnPrivcyGoBack"
                                style={{ right: Scale(15), top: Scale(4) }}
                                onPress={() => this.props.navigation.goBack()}
                            >
                                <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                            </TouchableOpacity>
                            <Text style={styles.hearderTermTitle}>Privacy Policy</Text>
                            <TouchableOpacity></TouchableOpacity>
                        </View>
                    </ImageBackground>
                </View>
                <View style={styles.privacyHead}>
                    <ScrollView
                        showsVerticalScrollIndicator={false}>
                        {this.state.privacy.attributes.description ?
                            <View style={styles.description}>
                                <View style={{ width: "90%", alignSelf:'center',flexWrap: 'wrap',marginBottom:Scale(25) }}>
                                    <HTML source={sourcePrivcy}
                                        tagsStyles={tagsStyles}
                                    />
                                </View>
                            </View>
                            :
                            <Text
                                style={styles.nodataTEst}>
                                No Data...
                            </Text>
                        }
                    </ScrollView>
                </View>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    nodataTEst:{ color: "#000", alignSelf: 'center', marginTop: Scale(22)},
    privacyHead :{ flex: 1,width:'100%' },
    description:{  flexWrap: 'wrap',width:'90%',alignSelf:'center', marginTop: Scale(22) },
    PrivicyContainer: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerPrivicyImgBack: {
        height: Scale(130),
        marginBottom:Scale(-10),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
    },
    headerPrivicyContainer: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTermTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5', right: 15 },
    arrowTermBack: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    }
})
// Customizable Area End