//@ts-nocheck
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import Scale from '../../../components/src/Scale';
/* istanbul ignore next */
export const CardDetails = ({ CardType, cardHolder, expiryDate, cardNumber, cardImage, cardName }: {
    CardType: string,
    cardHolder: string,
    expiryDate: string,
    cardNumber: string,
    cardImage: object,
    cardName: string,
}) => {
    const cardHolderName = cardHolder?.length > 40 ? `${cardHolder?.slice(0, 40)}...` : cardHolder
    return(
    <View style={[styles.cardViewStyle, { backgroundColor: CardType === "Selected" ? "#3E606F" : "#FCFFF2",borderColor:CardType === "Selected" ? "#FCFFF2" : "#3E606F" }]}>
        <View style={styles.cardSubViewStyle}>
            <Text style={[styles.cardDetailText, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>CARD HOLDER NAME</Text>
            <Text style={[styles.cardDetailText, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>{"VALID THRU"}</Text>
        </View>
        <View style={styles.tanyaView}>
            <Text style={[styles.cardHolderTxt, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>{cardHolderName}</Text>
            <Text style={[styles.expiryDateTxt, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>{expiryDate}</Text>
        </View>
        <Text style={[styles.cardNumberLabeltxt, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>CARD NUMBER</Text>
        <View style={styles.cardNumberView}>
            <Text style={[styles.cardNoTxt, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F", }]}>XXXX XXXX XXXX {cardNumber}</Text>
            <View style={{alignItems:'center',right:Scale(8)}}>
            <Image source={cardImage} style={styles.cardImageStyle} />
            <Text style={[styles.mastercardStyle, { color: CardType === "Selected" ? '#FCFFF5' : "#3E606F"}]}>{cardName}</Text>
            </View>
        </View>
    </View>
)};

const styles = StyleSheet.create({
    cardViewStyle: {
        borderWidth: 1,
        height: Scale(165),
        width: Scale(370),
        alignSelf: 'center',
        marginTop: Scale(30),
        borderRadius: Scale(20)
    },
    cardSubViewStyle: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    tanyaView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: Scale(10)
    },
    cardDetailText: {
        fontSize: Scale(8),
        marginTop: Scale(20),
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        fontWeight: '600',
        lineHeight: Scale(11)
    },
    cardHolderTxt: {
        fontSize: Scale(14),
        fontWeight: '700',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        lineHeight: Scale(19.07)
    },
    expiryDateTxt: {
        fontSize: Scale(16),
        fontWeight: '600',
        paddingLeft: Scale(20),
        paddingRight: Scale(20),
        lineHeight: Scale(19.07)
    },
    cardNumberLabeltxt: {
        marginTop: Scale(30),
        marginLeft: Scale(20),
        fontSize: Scale(8),
        fontWeight: '600',
        lineHeight: Scale(11)
    },
    cardNumberView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cardNoTxt: {
        fontSize: Scale(16),
        fontWeight: '500',
        marginLeft: Scale(20),
        lineHeight: Scale(22)
    },
    cardImageStyle: {
        height: Scale(30),
        width: Scale(40),
        marginRight: Scale(20),
        resizeMode: 'contain',
        left:Scale(8)
    },
    mastercardStyle:{
        fontSize:Scale(8),
        bottom:Scale(4),
        fontWeight:'700'
    }
})