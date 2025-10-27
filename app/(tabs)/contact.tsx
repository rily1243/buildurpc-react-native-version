import React, { useState } from 'react';
import { 
  StyleSheet, 
  TouchableOpacity, 
  View, 
  Text, 
  ScrollView, 
  TextInput, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { useRouter } from 'expo-router';

type FormValues = {
  first: string;
  EMAIL: string;
  Phone: string;
  MESSAGE: string;
};

export default function ContactPage() {
  const router = useRouter();
  const [inputValues, setInputValues] = useState<FormValues>({
    first: '',
    EMAIL: '',
    Phone: '',
    MESSAGE: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (name: keyof FormValues, value: string) => {
    setInputValues(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const submit = async () => {
    // Validation
    const { first, EMAIL, Phone, MESSAGE } = inputValues;
    if (!first || !EMAIL || !Phone || !MESSAGE) {
      Alert.alert("Error", "All fields must be filled.");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(EMAIL)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    setIsSubmitting(true);

    try {
      // use your actual back end server domain here
      const response = await fetch('http://localhost:5000/api/submit',  {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(inputValues),
      });

      if (response.ok) {
        const result = await response.json();
        Alert.alert('Success', 'Thank you! One of our agents will reply soon.');
        
        // Clear form after successful submission
        setInputValues({
          first: '',
          EMAIL: '',
          Phone: '',
          MESSAGE: ''
        });
      } else {
        const errorData = await response.json();
        Alert.alert('Error', errorData.message || 'Failed to submit form. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      Alert.alert('Error', 'Network error. Please check your connection and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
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

      {/* Scrollable content */}
      <KeyboardAvoidingView 
        style={styles.keyboardAvoid}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView 
          contentContainerStyle={styles.formContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gridContainer}>
            <Text style={styles.formTitle}>Send us a message here.</Text>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputTags}
                placeholder='Name'
                value={inputValues.first}
                onChangeText={(value) => handleChange('first', value)}
                placeholderTextColor="#999"
                editable={!isSubmitting}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputTags}
                placeholder='Email'
                value={inputValues.EMAIL}
                onChangeText={(value) => handleChange('EMAIL', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor="#999"
                editable={!isSubmitting}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.inputTags}
                placeholder='Phone Number'
                value={inputValues.Phone}
                onChangeText={(value) => handleChange('Phone', value)}
                keyboardType="phone-pad"
                placeholderTextColor="#999"
                editable={!isSubmitting}
              />
            </View>
            
            <View style={styles.inputContainer}>
              <TextInput
                style={[styles.inputTags, styles.textArea]}
                placeholder='Message'
                value={inputValues.MESSAGE}
                onChangeText={(value) => handleChange('MESSAGE', value)}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                placeholderTextColor="#999"
                editable={!isSubmitting}
              />
            </View>
            
            <TouchableOpacity 
              style={[
                styles.buttonForm, 
                isSubmitting && styles.buttonDisabled
              ]} 
              onPress={submit}
              disabled={isSubmitting}
            >
              <Text style={styles.buttonText}>
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Text>
            </TouchableOpacity>
          </View>

          <View style={styles.emailContainerContact}>
            <Text style={styles.emailTextContact}>
              Email us at
            </Text>
            <Text style={styles.emailTextContact}>
              rily1243@gmail.com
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
  formContainer: {
    paddingTop: 240,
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
  inputContainer: {
    marginBottom: 0,
  },
  pageTitle: {
    color: "white",
    fontSize: RFValue(9),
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
  inputTags: {
    height: 50,
    width: '100%',
    color: 'white',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 8,
    fontSize: RFValue(14),
    backgroundColor: 'rgba(50, 50, 50, 0.8)',
  },
  textArea: {
    height: 120,
    paddingTop: 12,
  },
  formTitle: {
    fontSize: RFValue(18),
    color: 'white',
    fontWeight: 'bold',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 10,
  },
  buttonForm: {
    backgroundColor: '#007AFF',
    width: '50%',
    alignSelf: 'center',
    marginTop: 10,
    borderRadius: 25,
    padding: 15,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  buttonDisabled: {
    backgroundColor: '#666',
    opacity: 0.6,
  },
  buttonText: {
    color: 'white',
    fontSize: RFValue(16),
    fontWeight: 'bold',
  },
  emailTextContact: {
    fontSize: RFValue(16),
    textDecorationLine: 'none',
    color: 'white',
    fontWeight: 'bold',
    fontStyle: 'italic',
    textAlign: 'center',
    marginVertical: 5,
  },
  emailContainerContact: {
    marginTop: 40,
    alignItems: 'center',
    paddingVertical: 20,
  },
  ButtonLinks: {
 
    
    alignSelf: 'flex-start', // Prevents full width stretching
  },
});