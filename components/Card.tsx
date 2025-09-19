import React, { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
type Props={children:ReactNode};
export default function Card({children}:Props){
    return <View style={styles.card}>{children}</View>
}
const styles=StyleSheet.create({
    card:{
        backgroundColor:'#fff',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset:{width:0,height:4},
        shadowOpacity:0.06,
        shadowRadius:8,
        elevation:3,
    },
});