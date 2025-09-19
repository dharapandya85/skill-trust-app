import React from 'react';
import { Text, View } from 'react-native';
import { useAuth } from '../../hooks/useAuth';
import Button from '../Button';

export default function AccountSection(){
    const {signedIn,address, login, logout}= useAuth();
return(
    <View>
        <Text>Status:{signedIn?'Signed in':'Signed out'}</Text>
        <Text>Address: {address ?? '-'}</Text>

        <View>
            {!signedIn?(
                <Button label="Sign in (simulate)" onPress={login} />
            ):( <Button label="Sign out" onPress={logout} danger/>
            )}
        </View>
    </View>
);
}