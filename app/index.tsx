import type { AbstraxionConfig, ContractGrantDescription } from '@burnt-labs/abstraxion-react-native';
import { AbstraxionProvider } from '@burnt-labs/abstraxion-react-native';
import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text } from 'react-native';
import Card from '../components/Card';
import AccountSection from "../components/sections/AccountSection";
import SkillSection from "../components/sections/SkillSection";

// Example contract grants
const contracts: ContractGrantDescription[] = [
  {
    contractAddress: "xion1xxxxxxxxxxxxxxxxxxxx", // your deployed skill registry contract
    grantType: "execute", // could also be "query" or other supported grant types
    permissions: ["*"],   // adjust to specific methods if needed
  },
];
const config:AbstraxionConfig={
    rpcUrl:"",
    contracts,
    stake:"100000",
    back:"",
    treasury:"",
    indexUrl:"",
    gasPrice:"",
    callbackUrl:"",

};
//import {AbstraxionProvider,useAbstraxionAccount} from '@burnt-labs/abstraxion-react-native';
export default function App(){
    return(
        <AbstraxionProvider config={config}>
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.inner}>
                <Text style={styles.title}>Skill Trust Platform</Text>
                <Card>
                    <AccountSection/>
                </Card>
                 <Card>
                    <SkillSection/>
                </Card>
            </ScrollView>
        </SafeAreaView>
        </AbstraxionProvider>
    );
}
const styles=StyleSheet.create({
    container:{flex:1, backgroundColor:'#f6f7fb'},
    inner:{padding:20},
    title:{fontSize: 26, fontWeight: '700', marginBottom: 12},
});