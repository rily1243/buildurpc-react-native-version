import React, { useState } from 'react';
import { 
  StyleSheet, 
  TouchableOpacity, 
  View, 
  Text, 
  Image,
  ScrollView, 
  TextInput, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  Modal,
  TouchableWithoutFeedback
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { useRouter } from 'expo-router';
import { Picker } from '@react-native-picker/picker'; // Import Picker

export default function AssemblyPage() {
    const router = useRouter();

    const [inputValues, setInputValues] = useState({
        First: "",
        last: "",
        EMAIL: "",
        ADDRES: "",
        message: "",
        assemblyOptionFirst: "option1First", // Default option
        assemblyOptionSecond: "option1Second",
    });

    

    type FormState = {
      First: string;
      last: string;
      EMAIL: string;
      ADDRES: string;
      message: string;
      assemblyOptionFirst: string;
      assemblyOptionSecond: string;
  };
  
  type FieldName = keyof FormState;
  
  const handleChange = (fieldName: FieldName, value: string) => {
      setInputValues({
          ...inputValues,
          [fieldName]: value,
      });
  };

    const handleSubmit = async () => {
        // Check if any of the fields are empty
        const { First, last, EMAIL } = inputValues;
        if (!First || !last || !EMAIL) {
            Alert.alert("Error", "All fields must be filled.");
            return; // Stop submission if any field is empty
        }

        try {
            const response = await fetch('http://localhost:5000/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(inputValues), // Send form data as JSON
            });

            if (response.ok) {
                const result = await response.json();
                Alert.alert("Success", "Thank you! We will provide the details shortly.");
                // reset form
                setInputValues({
                    First: "",
                    last: "",
                    EMAIL: "",
                    ADDRES: "",
                    message: "",
                    assemblyOptionFirst: "option1First",
                    assemblyOptionSecond: "option1Second",
                });
            } else {
                console.error('Error submitting data');
                Alert.alert("Error", "Failed to submit data. Please try again.");
            }
        } catch (error) {
            console.error('Error:', error);
            Alert.alert("Error", "Network error. Please check your connection.");
        }
    };

    return (
        <SafeAreaView style={styles.container}>
             <View style={styles.header}>
        {/* All items stacked vertically */}
        <Text style={styles.tags}>BuildUrPc.org</Text>
        <TouchableOpacity 
     style={styles.ButtonLinks}
     onPress={() => router.push('/shop')} // Use router.push with the file path
  >
        <Text style={styles.tags}>Shop</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => router.push("/(tabs)")}>
        <Text style={styles.tags}>Home</Text>
        </TouchableOpacity>
        <Text style={styles.pageTitle}>A Complete Guide to Building a PC</Text>
    
        <TouchableOpacity 
     style={styles.ButtonLinks}
     onPress={() => router.push('/assembly')} // Use router.push with the file path
  >
        <Text style={styles.tags}>Assembly</Text>
       
        </TouchableOpacity>

        <TouchableOpacity 
     style={styles.ButtonLinks}
     onPress={() => router.push('/contact')} // Use router.push with the file path
  >
    <Text style={styles.tags}>Contact</Text>
  </TouchableOpacity>
      </View>

            <KeyboardAvoidingView 
                style={styles.keyboardAvoid}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView 
                    contentContainerStyle={styles.formContainer}
                    showsVerticalScrollIndicator={false}
                >
                    <View style={styles.gridContainer}>
                        <TextInput
                            style={styles.inputTags}
                            placeholder='First Name'
                            placeholderTextColor="#999"
                            value={inputValues.First}
                            onChangeText={(text) => handleChange('First', text)}
                        />

                        <TextInput
                            style={styles.inputTags}
                            placeholder='Last Name'
                            placeholderTextColor="#999"
                            value={inputValues.last}
                            onChangeText={(text) => handleChange('last', text)}
                        />

                        <TextInput
                            style={styles.inputTags}
                            placeholder='Email'
                            placeholderTextColor="#999"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={inputValues.EMAIL}
                            onChangeText={(text) => handleChange('EMAIL', text)}
                        />

                        <View style={styles.pickerContainer}>
                            <Picker
                                style={styles.picker}
                                selectedValue={inputValues.assemblyOptionFirst}
                                onValueChange={(value) => handleChange('assemblyOptionFirst', value)}
                                dropdownIconColor="#fff"
                            >
                                <Picker.Item label="Have your PC built with parts you provide." value="option1First" />
                                <Picker.Item label="Request the parts and have the pc built" value="option2First" />
                                <Picker.Item label="Request the Parts and build it Yourself." value="option3First" />
                                <Picker.Item label="Maintenance and Repair for a Computer." value="option4First" />
                            </Picker>
                        </View>

                        <View style={styles.pickerContainer}>
                            <Picker
                                style={styles.picker}
                                selectedValue={inputValues.assemblyOptionSecond}
                                onValueChange={(value) => handleChange('assemblyOptionSecond', value)}
                                dropdownIconColor="#fff"
                            >
                                <Picker.Item label="We pick up and deliver." value="option1Second" />
                                <Picker.Item label="you drop off and pick up." value="option2Second" />
                            </Picker>
                        </View>

                        <TouchableOpacity 
                            style={styles.buttonForm} 
                            onPress={handleSubmit}
                        >
                            <Text style={styles.buttonText}>Submit</Text>
                        </TouchableOpacity>

                        <Text style={styles.assemblyPageDescription}>
                            Our team of professionals will assemble your computer with expert
                            cable management, tailored to any PC type and components. We take the hassle out of assembling your computer, ensuring your components 
                            are put together flawlessly. With our affordable prices, you'll avoid the risk of damaging any parts while enjoying a perfectly assembled system.
                        </Text>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

        
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111",
    },
    keyboardAvoid: {
        flex: 1,
    },
    header: {
      flexDirection: "column",
      justifyContent: "flex-start",
      alignItems: "flex-start",
      backgroundColor: "black",
      height: 220,
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      elevation: 10,
      paddingHorizontal: 16,
      paddingVertical: 10,
      gap: 8,
    },
    pageTitle: {
      color: "white",
      fontSize: RFValue(12),
      fontWeight: "bold",
      fontStyle: "italic",
      textAlign: "left",
      marginVertical: 12,
    },
    tags: {
      color: "white",
      fontSize: RFValue(12),
      textAlign: "left",
      marginVertical: 2,
    },
    activeTab: {
        fontWeight: 'bold',
        color: '#007AFF',
    },
    formContainer: {
        paddingTop: 200,
        paddingHorizontal: 16,
        paddingBottom: 40,
        maxWidth: 500,
        alignSelf: 'center',
        width: '100%',
    },
    gridContainer: {
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 20,
        borderColor: 'gray',
        borderWidth: 2,
        borderRadius: 12,
        padding: 20,
        backgroundColor: 'rgba(30, 30, 30, 0.8)',
    },
    inputTags: {
        height: 50,
        width: '100%',
        padding: 10,
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 4,
        backgroundColor: 'rgb(72, 72, 72)',
        color: 'white',
        fontSize: RFValue(14),
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: 'gray',
        borderRadius: 4,
        backgroundColor: 'rgb(72, 72, 72)',
        overflow: 'hidden',
    },
    picker: {
        height: 50,
        width: '100%',
        color: 'white',
    },
    buttonForm: {
        backgroundColor: '#007AFF',
        width: '65%',
        alignSelf: 'center',
        marginTop: 10,
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
    },
    buttonText: {
        color: 'white',
        fontSize: RFValue(14),
        fontWeight: 'bold',
    },
    assemblyPageDescription: {
        fontSize: RFValue(14),
        color: 'white',
        width: '100%',
        lineHeight: RFValue(20),
        marginTop: 20,
        textAlign: 'center',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        backgroundColor: 'black',
        padding: 16,
        borderTopWidth: 1,
        borderTopColor: '#333',
    },
    footerElements: {
        color: 'white',
        fontSize: RFValue(12),
    },
    ButtonLinks: {
 
    
        alignSelf: 'flex-start', // Prevents full width stretching
      },
});