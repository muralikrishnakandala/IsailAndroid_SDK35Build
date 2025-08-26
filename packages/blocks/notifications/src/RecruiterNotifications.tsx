//@ts-nocheck
import {
    Text, StyleSheet, View, ImageBackground, SafeAreaView, TouchableOpacity, Image, FlatList
} from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import RecruiterNotificationsController from '../src/RecruiterNotificationsController'
import * as IMG_CONST from './assets';
import moment from "moment";


// Customizable Area End
export default class RecruiterNotifications extends RecruiterNotificationsController {
    // Customizable Area Start

    RecruiterNotificationHead = () => {
        return (
            <View style={styles.RecruiterNotificationsafeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.RecruiterNotificationsafeimage} >
                    <View style={styles.safeViewRecruiterNotification}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backarrowRecruiterNotification} />
                        </TouchableOpacity>
                        <Text style={styles.hearderTitleRecruiterNotification}>Notifications</Text>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </View>
        )
    }
    
    formatTimestamp = (dateSequence) => {
        const dateObject = new Date(dateSequence);
        const hours = dateObject.getHours();
        const minutes = dateObject.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
        const formattedTime = `${formattedHours}:${minutes < 10 ? '0' : ''}${minutes} ${ampm}`;
        return formattedTime;
      }; 
    /* istanbul ignore next */
    renderNotifications = (item: any) => {
        const Createdtime = this.formatTimestamp(item?.attributes?.created_at)
        const CreatedDate = moment(item?.attributes?.created_at).utc().fromNow(true) 
        const itemId = item.id
        const is_read = item?.attributes?.is_read
        return (
            <TouchableOpacity style={[styles.renderNotificationsMainViewRec, { backgroundColor: is_read ? "#FFFFFF80" : "#F4D8D280" }]} testID={"handleNotificationPress"} onPress={() => {
                this.handleNotificationPress(itemId,is_read,item)}}>
                <View style={styles.renderNotificationsMain2ViewRec}>
                    <View style={styles.renderNotificationsMain3ViewRec}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image source={IMG_CONST.message1} style={styles.ImageStyleRec} />
                            <View style={styles.titleMessagemainRec}>
                                <Text style={styles.titleTextRec}>{item?.attributes?.notify_type}</Text>
                                <Text style={styles.messageTextRec}>{item?.attributes?.remarks}</Text>
                            </View>
                        </View>
                        <Text style={{}}>{Createdtime}</Text>
                    </View>
                    <Text style={{alignSelf:'flex-end',left:Scale(20),top:Scale(10),fontWeight:'700'}}>{CreatedDate} ago</Text>
                </View>
            </TouchableOpacity>
        )

    }

    RecruiterNotificationFlatList = () => {
        return (
            <>
                <View style={styles.flatListMain_ViewRec}>
                    {!this.state.RecGetNotification && <Text style={styles.noDataAvail}>No Notification Available</Text>}
                    <FlatList
                        testID="btnFlatlist"
                        contentContainerStyle={{ paddingBottom: 20 }}
                        showsVerticalScrollIndicator={false}
                        data={this.state.RecGetNotification}
                        renderItem={({ item, index }) => this.renderNotifications(item, index)}
                        bounces={false}
                    />
                </View>
            </>
        )
    }

    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.containerJobseekerNotification}>
                <View style={{ flex: 1 }}>
                    {this.RecruiterNotificationHead()}
                    {this.RecruiterNotificationFlatList()}
                </View>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    containerJobseekerNotification: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    RecruiterNotificationsafeareaview: {
    },
    RecruiterNotificationsafeimage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(30),
    },
    safeViewRecruiterNotification: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTitleRecruiterNotification: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5', right: 15 },
    backarrowRecruiterNotification: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    noDataAvail: {
        alignSelf: 'center'
    },
    renderNotificationsMainViewRec: {
        padding: Scale(20),
        width: '100%', alignSelf: 'center',
        borderBottomColor: '#CDD4D3',
        borderBottomWidth: 1
    },
    renderNotificationsMain2ViewRec: {
        width: '90%',
        alignSelf: 'center'
    },
    renderNotificationsMain3ViewRec: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    ImageStyleRec: {
        height: Scale(38),
        width: Scale(35),
        top: Scale(7)
    },
    titleMessagemainRec: {
        width: '83%',
        left: Scale(15)
    },
    titleTextRec: {
        fontSize: Scale(16),
        fontWeight: 'bold'
    },
    messageTextRec: {
        color: '#3E606F',
        fontSize: Scale(15)
    },
    flatListMain_ViewRec: {
        flex: 1,
        width: '100%',
        alignSelf: 'center',
        marginTop: Scale(-15),
    },
})
// Customizable Area End