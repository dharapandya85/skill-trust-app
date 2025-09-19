import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props={
    label: string;
    onPress: () => void;
    danger?: boolean;
    disabled?: boolean;

};
export default function Button({label,onPress,danger,disabled}:Props){
    return(
        <TouchableOpacity
        style={[styles.button,danger && styles.danger, disabled && styles.disabled]}
        onPress={onPress}
        disabled={disabled}
        >
            <Text style={styles.text}>{label}</Text>
        </TouchableOpacity>
    );
}
const styles=StyleSheet.create({
    button:{
        backgroundColor:'#2b6ef6',
        paddingVertical:10,
        paddingHorizontal:14,
        borderRadius: 8,
    },
    text:{color: '#fff', fontWeight:'600'},
    danger:{backgroundColor:'#e04b4b'},
    disabled:{opacity:0.6},
});