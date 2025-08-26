//@ts-nocheck
import React from 'react'
// Customizable Area Start
import { Text, StyleSheet, View, TouchableOpacity, ImageBackground, ScrollView } from 'react-native'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import FAQScreenController from './FAQScreenController';
import Entypo from 'react-native-vector-icons/Entypo';
import HTML from 'react-native-render-html';

// Customizable Area End
export default class FAQScreen extends FAQScreenController {
    // Customizable Area Start

    // Customizable Area End
    render() {
        // Customizable Area Start
        const sourceFaq = {
            html: this.state.faqState
        };
        const tagsStyles = {
            p: { marginVertical: 5, fontSize: Scale(15.5), width: '100%', },
        };
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.FAQContainer}>
                <View>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.headerFAQImgBack} >
                        <View style={styles.headerfaqContainer}>
                            <TouchableOpacity
                                style={{ width:"20%" }}
                                testID="btnTermConditionGoBack"
                                onPress={() => this.props.navigation.goBack()}
                            >
                                <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                            </TouchableOpacity>
                            <View style={{ width: "60%", alignItems: 'center', justifyContent: 'center' }}>
                            <Text style={styles.hearderFAQTitle}>FAQs</Text>
                            </View>
                            <View style={{ width: "20%" }}><Text></Text></View>
                            {/* <TouchableOpacity></TouchableOpacity> */}
                        </View>
                    </ImageBackground>
                </View>
                <View style={{ flex: 1, marginTop: Scale(32),width:'100%',}}>
                    <ScrollView showsVerticalScrollIndicator={false}>
                        {this.state.faqState ?
                            <View style={{flexWrap: 'wrap',width:'90%',alignSelf:'center', }}>
                                <View style={{ width: "90%", alignSelf:'center',flexWrap: 'wrap',marginBottom:Scale(25), }}>
                                        <HTML source={sourceFaq}
                                            tagsStyles={tagsStyles}
                                        />
                                </View>
                            </View>
                            :
                            <Text
                                style={{ color: "#000", alignSelf: 'center',}}>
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
    FAQContainer: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerFAQImgBack: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(30),
    },
    headerfaqContainer: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderFAQTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5' },
})
// Customizable Area End