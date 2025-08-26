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
    Image,FlatList
} from "react-native";
import * as IMG_CONST from "../assets";
import Scale from "../../../../components/src/Scale";

// Customizable Area End

import FrequencyScreenController from "./FrequencyScreenController";
import Feather from "react-native-vector-icons/Feather";

export default class FrequencyScreen extends FrequencyScreenController {

    renderFrequnecyHeader = () => {
        return (
            <View style={styles.frequnecyadsheaderview}>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.frequencyadsheaderimage} >
                    <View style={styles.frequencySafeView}>
                        <TouchableOpacity testID='btnGoBack' style={styles.backContainer} onPress={() => this.props.navigation.goBack()}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.frequencyBackArrow} />
                        </TouchableOpacity>
                        <View style={{ alignItems: "center", justifyContent: 'center', position: "absolute", width: "100%" }}>
                            <Text style={{ color: "#fff", fontSize: Scale(24), fontWeight: '700' }}>Display Frequency</Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    renderFrequencyItem = (item: any, index: number) => {
        const frequency = item.attributes
        /* istanbul ignore next */
        return (
            <TouchableOpacity style={{ borderBottomWidth: 1, borderBottomColor: '#D1DBBD', alignContent: 'center', justifyContent: 'space-between',flexDirection:'row',alignItems:'center' }} testID="btnSelectFrequency"
                onPress={() => this.selectFrequency(frequency.value, frequency.joblistings_count,frequency.name)}
            >
                <Text style={{ paddingVertical: Scale(18),fontWeight:"700",fontSize:Scale(16) }}>{frequency.name}</Text>
                {this.state.selectedFrequency === frequency.name ? <Feather name="check" size={22} color="black" /> : <View style={{ height: 24, width: 24 }} />}
            </TouchableOpacity>
        )
    }

    renderFrequency = () => {
        
        return (
            <View>
                <FlatList
                    testID="frequencyList"
                    contentContainerStyle={{ marginHorizontal: Scale(20) }}
                    showsVerticalScrollIndicator={false}
                    data={this.state.ads}
                    keyExtractor={(item) => item?.attributes?.name}
                    renderItem={({ item, index }) => this.renderFrequencyItem(item, index)}
                />
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.frequencySafeAreaView}>
                    <ImageBackground source={IMG_CONST.Backgroung_img} resizeMode="cover" style={styles.frequencybackground}>
                        {this.renderFrequnecyHeader()}
                        {this.renderFrequency()}
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    backContainer:{zIndex:100},
    frequencySafeAreaView: { flex: 1 },
    frequencybackground: { flex: 1 },
    frequencyadsheaderimage: {
        height: Scale(160),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        paddingBottom:Scale(20)
    },
    frequnecyadsheaderview: {
        height: Scale(122)
    },
    frequencySafeView: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: Scale(-20)

    },
    frequencyBackArrow: {
        height: Scale(22),
        width: Scale(22),
        marginLeft: Scale(15)
    }
})
// Customizable Area End