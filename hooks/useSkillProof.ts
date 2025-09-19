import { Reclaim } from '@reclaimprotocol/reclaim-react-native';
import { useState } from 'react';

export function useSkillProof(){
    const [proving,setProving]=useState(false);
    const [proofVerified,setProofVerified]= useState<string | null>(null);

    const proveSkill = async () => {
        setProving(true);
        setProofVerified(null) //replace with XION SDK
   
    try{
        const reclaim= new Reclaim({appId:'app-id'});
        const request= reclaim.requestProofs({
            title:"React Native Developer",
            context: "Verify your React Native skill via your public Github/LinkedIn profile",
        });
        const result= await request.send();
        setProofVerified(JSON.stringify(result));
    }catch(err){
        console.error("zkTLS error:",err);
        setProofVerified("Failed");
        
    }finally{
        setProving(false);
    }
};
    return {proving, proofVerified, proveSkill};
}