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
    FlatList,
    ActivityIndicator
} from "react-native";
import * as IMG_CONST from "./assets";
import Entypo from 'react-native-vector-icons/Entypo';
import Scale from "../../../components/src/Scale";
import Feather from "react-native-vector-icons/Feather";
import { SearchBar } from 'react-native-elements';
// Customizable Area End

import LocationScreenController, {
    Props,
} from "./LocationScreenController";

export default class LocationScreen extends LocationScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start

        // Customizable Area End
    }

    headerOfLocation = () => {
        return (
            <>
                <View style={styles.HeaderOfLocationMain}>
                    <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.backgroundHeaderLocationCss}>
                        <TouchableOpacity style={{ top: Scale(4), right: Scale(15) }} testID={"btnLocationGoback"} onPress={() => this.props.navigation.goBack()}>
                            <Entypo name="chevron-small-left" size={Scale(34)} color="#FFFFFF" />
                        </TouchableOpacity>
                        <Text style={{ fontSize: Scale(24), fontWeight: "700", color: '#FCFFF5', right: Scale(15) }}>Location</Text>
                        <Text></Text>
                    </ImageBackground>
                </View>
            </>
        )
    }
    /* istanbul ignore next */
    renderCheckIcon = (item) => {
        const isSelected =
            this.state.userType === "oppurtunity"
                ? this.state.selectedLocation === item
                : this.state.selectedLocationOfRec === item;

        return isSelected ? <Feather name="check" size={24} color="black" /> : <View style={{ height: 24, width: 24 }} />;
    };

    /* istanbul ignore next */
    renderLocationItem = ({ item }: any) => {
        return (
            <TouchableOpacity
                style={styles.locationRow}
                onPress={() => {
                    this.LocationPatchApiCall(item)
                }}
            >
                <View style={{ flex: 1, padding: Scale(10) }}>
                    <Text style={{ color: "rgba(25, 52, 65, 1)", fontSize: 16, fontWeight: "700" }}>{item}</Text>
                </View>

                {this.renderCheckIcon(item)}
            </TouchableOpacity>
        )
    }

    SearchBox = () => {
        return (
            <View style={{ marginTop: Scale(24) }}>
                <SearchBar
                    testID="candidateListSearchBar"
                    lightTheme round
                    placeholder="Search with City or State Name"
                    value={this.state.searchCity}
                    inputStyle={{ fontSize: 16 }}
                    containerStyle={[
                        styles.boxShadowSearch,
                        {
                            borderRadius: Scale(24), width: '95%', alignSelf: 'center', backgroundColor: '#FFFFFF',  borderColor: 'transparent',
                        }
                    ]}
                    inputContainerStyle={{ alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: Scale(10), height: Scale(39), }}
                    onChangeText={(text: string) => this.searchLocation(text)}
                   
                />
            </View>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.LocationContainer}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundLocation}>
                        {this.headerOfLocation()}
                        {this.SearchBox()}
                        {
                            this.state.listLocation.length <= 0 ?
                            <View style = {{flex:1, justifyContent:"center", alignItems:"center"}}>
                                <ActivityIndicator  size={"large"} color='#2A4E57' />
                            </View>
                            :
                        <FlatList
                            testID="locationFlastList"
                            data={this.state.listLocation}
                            keyExtractor={(item) => item}
                            renderItem={({ item }) => this.renderLocationItem({ item })}
                            style={{ flex: 1, paddingTop: 15 }}
                            contentContainerStyle={{ paddingBottom: 70 }}
                        />
                        }

                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    LocationContainer: { flex: 1 },
    backgroundLocation: { flex: 1 },
    HeaderOfLocationMain: { justifyContent: 'center' },
    backgroundHeaderLocationCss: {
        height: Scale(120), width: '100%',
               flexDirection: 'row',
               justifyContent: 'space-around',
               alignItems: 'center',
               paddingTop: Scale(30),
    },
    locationRow: {
        flexDirection: 'row',
        paddingVertical: Scale(10),
        width: '90%',
        alignSelf: 'center',
        borderBottomColor: '#D1DBBD',
        borderBottomWidth: 0.5,
        alignItems: 'center'
    },
    boxShadowSearch: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    }
})
// Customizable Area End