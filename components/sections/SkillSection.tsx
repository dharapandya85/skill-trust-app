import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useSkillProof } from '../../hooks/useSkillProof';
import Button from '../Button';

export default function SkillSection(){
    const {proving,proofVerified,proveSkill}= useSkillProof();

    return(
        <View>
            <Text>Prove your React Native skill via zkTLS(simulated)</Text>

            <View style={{flexDirection: 'row',marginTop:12, alignItems: 'center'}}>
                <Button label="Prove Skill" onPress={proveSkill} disabled={proving}/>
                {proving && <ActivityIndicator style={{marginLeft: 12}} />}
            </View>

            {proofVerified !=null && (
                <Text style={{marginTop: 10}}>
                    Proof status: {proofVerified? 'Verified':'Failed'}
                </Text>
            )}
        </View>
    );
}