//@ts-nocheck
import { Text, StyleSheet, View, TouchableOpacity, ImageBackground, ScrollView } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import TermConditionScreenController from './TermConditionScreenController';
import Entypo from 'react-native-vector-icons/Entypo';
import HTML from 'react-native-render-html';

// Customizable Area End
export default class TermConditionScreen extends TermConditionScreenController {
    // Customizable Area Start

    // Customizable Area End
    render() {
        // Customizable Area Start
        const sourceTerms = {
            html: this.state.terms.attributes.description
        };
        const tagsStyles = {
            p: { marginVertical: 5, fontSize: Scale(15.5), width: '100%' },
        };
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.termConditionContainer}>
                <View>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={{...styles.headerTermImgBack,marginBottom:Scale(-10)}} >
                        <View style={styles.headerTermContainer}>
                            <TouchableOpacity
                                style={{width:"18%"}}
                                testID="btnTermConditionGoBack"
                                onPress={() => this.props.navigation.goBack()}
                            >
                                <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                            </TouchableOpacity>
                            <View style = {{ width: "64%", alignItems: "center", alignContent: "center" }}>

                            <Text style={styles.hearderTermTitle}>Terms and conditions</Text>
                            </View>
                            <View style = {{width:"18%"}}><Text></Text></View>
                        </View>
                    </ImageBackground>
                </View>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{ flex: 1, marginTop: Scale(32),width:'100%' }}>
                        {this.state.terms.attributes.description ?
                            <View style={{flexWrap: 'wrap',width:'90%',alignSelf:'center' }}>
                                <View style={{ width: "90%", alignSelf:'center',flexWrap: 'wrap',marginBottom:Scale(25) }}>
                                        <HTML source={sourceTerms}
                                            tagsStyles={tagsStyles}
                                        />
                                </View>
                            </View>
                            :
                            <Text
                                style={{ color: "#000", alignSelf: 'center' }}>
                                No Data...
                            </Text>
                        }
                </View>
                <View style={{paddingBottom:Scale(30)}}/>
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    termConditionContainer: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerTermImgBack: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(20),
    },
    headerTermContainer: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTermTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5' },
    arrowTermBack: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    }
})
// Customizable Area End