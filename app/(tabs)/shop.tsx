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

// Define TypeScript interfaces
interface Product {
  id: string;
  name: string;
  img: any; // Using 'any' for require() images
  brand: string;
  specs: string;
}

interface InputValues {
  First: string;
  last: string;
  EMAIL: string;
  ADDRES: string;
  message: string;
}

export default function ShopPage() {
    const router = useRouter();
    const [activeProduct, setActiveProduct] = useState<string | null>(null);
    const [inputValues, setInputValues] = useState<InputValues>({
        First: "",
        last: "",
        EMAIL: "",
        ADDRES: "",
        message: "",
    });

    const products: Product[] = [
        { id: 'RAM', name: 'Buy RAM', img: require('../../assets/images/RAMWholeSale.png'), brand: 'Memoria', specs: 'Memory capacity: 8GB, 16GB, 32GB' },
        { id: 'PowerSupply', name: 'Buy Power Supply', img: require('../../assets/images/PowerSupplyWholeSale.png'), brand: 'Green Leaf', specs: 'Power: 1000W' },
        { id: 'Case', name: 'Buy Case', img: require('../../assets/images/pc-case-wholeSale.png'), brand: 'Lone Brave', specs: 'Type: Mid Tower' },
        { id: 'MB', name: 'Buy Mother Board', img: require('../../assets/images/MotherBoardWholeSale.png'), brand: 'B560M/H510M', specs: 'B560M/H510M' },
        { id: 'HDD', name: 'Buy HDD', img: require('../../assets/images/HDDWholeSale.png'), brand: 'DELL', specs: 'Capacity: 4TB UP TO 18TB' },
        { id: 'SSD', name: 'Buy SSD', img: require('../../assets/images/1TBAND2TBSSDWholeSale.png'), brand: 'NEXTDRIVE NEBULA Series', specs: 'Capacity: 1TB UP TO 2TB' },
        { id: 'CPU', name: 'Buy CPU', img: require('../../assets/images/CPUWholeSale.png'), brand: 'RYZEN 5 3600', specs: 'RYZEN 5 3600' },
        { id: 'GPU', name: 'Buy GPU', img: require('../../assets/images/GPUWholeSale.png'), brand: 'ASUS', specs: 'GTX 1660, RTX 2060 SUPER, GTX 1650.' },
        { id: 'PcMonitor', name: 'Buy Pc Monitor', img: require('../../assets/images/computerScreenWholeSale.png'), brand: 'Generic', specs: 'Size: 18.5 inches to 24 inches' },
        { id: 'HeadPhones', name: 'Buy Head Phones', img: require('../../assets/images/ComputerHeadPhonesWholeSale.png'), brand: 'Onikuma K19', specs: '50mm Driver Stereo Sound' },
        { id: 'KeyBoard', name: 'Buy Key Board', img: require('../../assets/images/KeyBoardWholeSale.png'), brand: 'Generic', specs: 'Mechanical RGB' },
        { id: 'mouse', name: 'Buy Mouse', img: require('../../assets/images/MouseWholeSale.png'), brand: 'Generic', specs: 'Mechanical LED' },
    ];

    const handleProductClick = (productId: string): void => {
        setActiveProduct(productId);
    };

    const handleExit = (): void => {
        setActiveProduct(null);
    };

    const handleChange = (field: keyof InputValues, value: string): void => {
        setInputValues(prev => ({ ...prev, [field]: value }));
    };

    const submit = async (): Promise<void> => {
        const { First, last, EMAIL, ADDRES, message } = inputValues;
        
        if (!First || !last || !EMAIL || !ADDRES || !message) {
            Alert.alert("Error", "All fields must be filled.");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(inputValues),
            });

            if (response.ok) {
                const result = await response.json();
                Alert.alert("Success", "Thank you! We will provide the details shortly.");
                // Reset form
                setInputValues({
                    First: "",
                    last: "",
                    EMAIL: "",
                    ADDRES: "",
                    message: "",
                });
                handleExit();
            } else {
                console.error('Error submitting data');
                Alert.alert("Error", "There was a problem submitting your request.");
            }
        } catch (error) {
            console.error('Error:', error);
            Alert.alert("Error", "Network error. Please try again.");
        }
    };

    const currentProduct = products.find(p => p.id === activeProduct);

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

            {/* Purchase Modal */}
            <Modal
                visible={!!activeProduct}
                animationType="slide"
                transparent={true}
                onRequestClose={handleExit}
            >
                <TouchableWithoutFeedback onPress={handleExit}>
                    <View style={styles.modalOverlay}>
                        <TouchableWithoutFeedback>
                            <View style={styles.modalContent}>
                                <TouchableOpacity style={styles.exitButton} onPress={handleExit}>
                                    <Text style={styles.exitButtonText}>X</Text>
                                </TouchableOpacity>
                                
                                <ScrollView style={styles.formContainer}>
                                    <TextInput
                                        style={styles.input}
                                        placeholder="First Name"
                                        value={inputValues.First}
                                        onChangeText={(text) => handleChange('First', text)}
                                        placeholderTextColor="#888"
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Last Name"
                                        value={inputValues.last}
                                        onChangeText={(text) => handleChange('last', text)}
                                        placeholderTextColor="#888"
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Email"
                                        value={inputValues.EMAIL}
                                        onChangeText={(text) => handleChange('EMAIL', text)}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        placeholderTextColor="#888"
                                    />
                                    <TextInput
                                        style={styles.input}
                                        placeholder="Delivery Address"
                                        value={inputValues.ADDRES}
                                        onChangeText={(text) => handleChange('ADDRES', text)}
                                        placeholderTextColor="#888"
                                    />
                                    <TextInput
                                        style={[styles.input, styles.textArea]}
                                        placeholder="Special Request"
                                        value={inputValues.message}
                                        onChangeText={(text) => handleChange('message', text)}
                                        multiline={true}
                                        numberOfLines={4}
                                        placeholderTextColor="#888"
                                    />
                                    
                                    <TouchableOpacity style={styles.submitButton} onPress={submit}>
                                        <Text style={styles.submitButtonText}>Submit</Text>
                                    </TouchableOpacity>
                                </ScrollView>

                                {currentProduct && (
                                    <View style={styles.productInfo}>
                                        <Text style={styles.productInfoText}>
                                            Brand: {currentProduct.brand}
                                        </Text>
                                        <Text style={styles.productInfoText}>
                                            Specs: {currentProduct.specs}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

            {/* Main content */}
            <KeyboardAvoidingView 
                style={styles.keyboardAvoid}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <ScrollView 
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={true}
                >
                    <View style={styles.mainContent}>
                        {products.map((product) => (
                            <TouchableOpacity 
                                key={product.id}
                                style={styles.productItem}
                                onPress={() => handleProductClick(product.id)}
                            >
                                <Text style={styles.shopProductsTitles}>{product.name}</Text>
                                <View style={styles.productGridItemsShopPage}>
                                    <Image 
                                        source={product.img} 
                                        style={styles.shopGridsImages}
                                    />
                                </View>
                            </TouchableOpacity>
                        ))}
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

// ... styles remain the same ...
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#111",
    },
    header: {
        flexDirection: 'column',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        alignItems: 'flex-start',
        backgroundColor: 'black',
        height: 'auto',
        minHeight: 60,
        padding: 16,
        position: 'absolute', 
        zIndex: 1,
        gap: 20,
        width: '100%',
        overflow: 'hidden',
    },
    keyboardAvoid: {
        flex: 1,
        marginTop: 230,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingBottom: 20,
    },
    mainContent: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingVertical: 20,
        gap: 20,
    },
    productItem: {
        width: '90%',
        marginBottom: 10,
    },
    productGridItemsShopPage: {
        borderWidth: 2,
        borderColor: 'gray',
        borderStyle: 'solid',
        alignItems: 'center',
        padding: 20,
        borderRadius: 8,
    },
    pageTitle: {
        fontSize: RFValue(12),
        textDecorationLine: 'none',
        color: 'white',
        fontWeight: 'bold',
        fontStyle: 'italic',
    },
    tags: {
        color: "white",
        fontSize: RFValue(12),
        textAlign: "left",
        marginVertical: 2,
    },
    shopProductsTitles: {
        margin: 0,
        width: '100%',
        color: '#88dbff',
        fontSize: 36,
        fontWeight: '900',
        textAlign: 'center',
        marginBottom: 10,
    },
    shopGridsImages: {
        width: 200,
        height: 200,
        marginBottom: 16,
        alignSelf: 'center',
    },
    // Modal Styles
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: '#222',
        borderRadius: 10,
        padding: 20,
        width: '90%',
        maxHeight: '80%',
    },
    exitButton: {
        alignSelf: 'flex-end',
        padding: 5,
    },
    exitButtonText: {
        color: 'white',
        fontSize: 20,
        fontWeight: 'bold',
    },
    formContainer: {
        maxHeight: 600,
    },
    input: {
        backgroundColor: '#333',
        color: 'white',
        padding: 15,
        borderRadius: 5,
        marginBottom: 15,
        fontSize: 16,
    },
    textArea: {
        height: 100,
        textAlignVertical: 'top',
    },
    submitButton: {
        backgroundColor: '#88dbff',
        paddingHorizontal: 15,
        borderRadius: 5,
        alignItems: 'center',
        alignSelf: 'center',
        marginTop: 0,
        maxWidth: 100,
    },
    submitButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    productInfo: {
        marginTop: 20,
        padding: 10,
        backgroundColor: '#333',
        borderRadius: 5,
    },
    productInfoText: {
        color: 'white',
        fontSize: 16,
        marginBottom: 5,
    },
    ButtonLinks: {
 
    
        alignSelf: 'flex-start', // Prevents full width stretching
      },
});