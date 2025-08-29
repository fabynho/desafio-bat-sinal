import { Image, View } from "react-native";
import { styles } from "./Style";
import BatLogoImg from "../../../assets/bat-logo2.png";
import { BatButton } from "../../components/BatButton/BatButton";
import { BatForm } from "../../components/BatForm/BatForm";
import { useState } from "react";




export default function Home() {
    const [showForm, setShowForm] = useState(false);


    return (
        <>
       
        {!showForm ? (
        <View style={styles.container}>
            
            <View>
                <Image 
                    source={BatLogoImg}
                    style={{
                        resizeMode: 'contain',
                        height: 180
                    }}
                />

                
            </View>
            <View style={{ width: '90%', margin: 20 }}>
                <BatButton onPress={() => setShowForm(true)}/>
            </View>
        </View>
        ) : (
            
            <BatForm onClose={() => setShowForm(false)}/>
           
            )}
        </>
    )
}