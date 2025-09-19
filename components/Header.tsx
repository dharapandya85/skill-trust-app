import React from 'react';
import { StyleSheet, Text } from 'react-native';

type Props={title: string};

export default function Header({title}:Props){
    return<Text style={styles.title}>{title}</Text>
}
const styles=StyleSheet.create({
    title:{fontSize:26, fontWeight:'700',marginBottom:12},
});