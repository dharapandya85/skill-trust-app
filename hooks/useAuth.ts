//import { useState } from 'react';
import { useAbstraxionAccount } from '@burnt-labs/abstraxion-react-native';

export function useAuth(){
    // const [signedIn,setSignedIn]=useState(false);
    // const [address,setAddress]= useState<string | null>(null);

    // const login= () => {
    //     setSignedIn(true);
    //     setAddress('') //replace with XION SDK
    // };
    // const logout =()=>{
    //     setSignedIn(false);
    //     setAddress(null);
    // };
    const {account, login, logout}= useAbstraxionAccount();
    return {
    signedIn : !!account,
    address: account?.address??null,
    login, 
    logout
};
}