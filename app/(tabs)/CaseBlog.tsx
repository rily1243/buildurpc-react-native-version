import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';

export default function CaseBlog() {
    const router = useRouter();
    const { width } = Dimensions.get('window');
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
        <Text style={styles.pageTitle}>Computer Case Explanation</Text>
    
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

      <ScrollView contentContainerStyle={styles.scrollContent}>

      <View style={styles.gridContainer}>

      <Text style={styles.caseBlogTitles}>
      Computer Case Meaning
    </Text>
    
    <Text style={[
  styles.caseBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
A PC case, also known as a chassis, tower, or enclosure, is the physical structure that houses the PC components. It protects 
them from physical trauma, dust, and other debris that could interfere with their functionality.
    </Text>

  
  <Image 
    source={require('../../assets/images/pcCase.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.caseBlogTitles}>
Best pc cases for you
    </Text>

    <Text style={styles.caseBlogPElements}>
    The best PC case for you can vary depending on your component sizes, aesthetic preferences, airflow needs, and budget. A full tower PC case is ideal for 
    builds with multiple{' '}
    <Text style={styles.linkText} onPress={() => router.push('/(tabs)/GPUBlog')}>
      GPUs
    </Text>
    , extensive{' '}
    <Text style={styles.linkText} onPress={() => router.push('/(tabs)/CoolingBlog')}>
      cooling systems
    </Text>
    , and many{' '}
    <Text style={styles.linkText} onPress={() => router.push('/(tabs)/StorageBlog')}>
      HDDs
    </Text>
    . A mid tower is the most common PC case size and is suitable for most builds, 
    offering a balance between size and expandability. A mini tower PC case is only suitable for compact builds that are usually limited to microATX or mini-ITX{' '}
    <Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
      motherboards
    </Text>
    .
</Text>



<Text style={styles.caseBlogTitles}>Best Mid Tower Case Brands</Text>

<Text style={styles.caseBlogPElements}>All the models listed below can be bought around most parts of the world</Text>

<View style={styles.bulletContainer}>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>NZXT</Text> – Known for sleek designs and good airflow. Popular models include the <Text style={styles.link} onPress={() => Linking.openURL('https://nzxt.com/category/pc-components/cases?srsltid=AfmBOopgPU1YUwxsnL7W6WdH3gVepcv8eCK1jTnulLMvVgqqZKwgNJWD')}>NZXT H510</Text> and H510i.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Corsair</Text> – Offers a wide range of cases with excellent build quality and features. Consider the <Text style={styles.link} onPress={() => Linking.openURL('https://www.corsair.com/us/en/c/pc-cases?srsltid=AfmBOorlPogbGIwb8FDo0N0YuJQ7RKnWjqhBazbelozSZSNjLV8vhxtS')}>Corsair 4000D Airflow</Text> or 5000D Airflow.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Fractal Design Meshify</Text> – Renowned for minimalistic design and solid performance. The <Text style={styles.link} onPress={() => Linking.openURL('https://www.fractal-design.com/products/cases/meshify/')}>Meshify C</Text> and Define 7 are popular choices.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Cooler Master</Text> – Known for its good cooling solutions and build quality. The <Text style={styles.link} onPress={() => Linking.openURL('https://www.coolermaster.com/en-global/catalog/pc-cases/')}>MasterBox Q300L</Text> and H500 are well-regarded.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>be quiet!</Text> – Focuses on quiet operation and quality construction. The <Text style={styles.link} onPress={() => Linking.openURL('https://www.bequiet.com/en/case')}>Pure Base 500</Text> and Dark Base 700 are top models.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Lian Li</Text> – Known for premium aluminum cases and excellent airflow. The <Text style={styles.link} onPress={() => Linking.openURL('https://lian-li.com/')}>PC-O11 Dynamic</Text> is a standout model.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Thermaltake</Text> – Offers a variety of cases with innovative designs and good cooling options. The <Text style={styles.link} onPress={() => Linking.openURL('https://www.thermaltake.com/products/chassis.html')}>Versa H21</Text> and Tower 500 are notable.
    </Text>
  </View>
</View>

<Text style={styles.caseBlogTitles}>Best Large Tower Case Brands</Text>

<Text style={styles.caseBlogPElements}>All the models listed below can be bought around most parts of the world</Text>

<View style={styles.bulletContainer}>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Corsair 5000D Airflow</Text> – Features a mesh front panel for superior airflow and a spacious interior that supports up to 420mm radiators. Includes effective cable management and removable dust filters.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>NZXT H510 Elite</Text> – Combines style with functionality, featuring tempered glass panels and smart cable management. Supports 280mm radiators and provides good airflow with two pre-installed 140mm fans.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Fractal Design Meshify 2 XL</Text> – Known for its excellent airflow with a full mesh front panel. Offers a roomy interior, multiple fan mounting options, and modular design for easy customization.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Cooler Master HAF 700 EVO</Text> – Built for high-performance cooling with a 200mm front fan and support for additional fans and radiators. Features a tool-free design and a spacious interior.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Thermaltake Tower 500</Text> – Unique cube design with versatile cooling options, including support for a 360mm radiator. Includes a fan controller and good cable management.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Be Quiet! Dark Base Pro 901</Text> – Designed for quiet operation with a modular design and support for up to a 420mm radiator. Features vibration-dampening mounts and ample space for components.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Lian Li PC-O11 Dynamic XL</Text> – Sleek design with tempered glass panels and excellent cooling potential. Supports multiple radiators and offers a modular layout for high-end components.
    </Text>
  </View>
</View>

<Text style={styles.caseBlogTitles}>Best Mini Tower PC Case Brands</Text>

<Text style={styles.caseBlogPElements}>All the models listed below can be bought around most parts of the world</Text>

<View style={styles.bulletContainer}>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>NZXT</Text> – Known for sleek designs and excellent airflow, NZXT offers mini tower cases like the H210 and H210i that are both aesthetically pleasing and highly functional.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Fractal Design</Text> – A popular choice for minimalistic and efficient cases, Fractal Design's Define Mini C and Meshify C Mini are known for their build quality, cooling options, and sound dampening.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Corsair</Text> – Corsair is well-regarded for their durable and versatile cases. The Corsair 280X and 4000D Airflow series are great examples of mini tower cases that offer good airflow, cable management, and expandability.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Cooler Master</Text> – Cooler Master offers a wide range of cases, including the popular MasterBox Q300L, which is known for its modular design, compact size, and airflow options.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Phanteks</Text> – Phanteks' mini tower cases, like the Enthoo Evolv Shift and P200A, are known for their premium build quality, modular designs, and excellent cooling performance.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>Thermaltake</Text> – Thermaltake offers versatile and affordable mini tower cases like the Versa H18, which features good cooling options and a modern design with tempered glass panels.
    </Text>
  </View>
  <View style={styles.bulletItem}>
    <Text style={styles.bulletPoint}>•</Text>
    <Text style={styles.bulletText}>
      <Text style={styles.bulletLabel}>SilverStone</Text> – SilverStone is known for compact and space-efficient cases. The PS15 and SG13 are excellent choices for those looking to build a small yet powerful system without compromising on cooling or design.
    </Text>
  </View>
</View>



  </View>
  </ScrollView>
 </SafeAreaView>
    );
}

const styles = StyleSheet.create({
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
        paddingHorizontal: 10,
        paddingVertical: 10,
        gap: 8,
      },
      tags: {
        color: "white",
        fontSize: RFValue(12),
        textAlign: "left",
        marginVertical: 2,
      },
      pageTitle: {
        color: "white",
        fontSize: RFValue(9),
        fontWeight: "bold",
        fontStyle: "italic",
        textAlign: "left",
        marginVertical: 12,
      },
      container: {
        flex: 1,
        backgroundColor: "#111",
      },
      scrollContent: {
        paddingTop: 200,
        flexGrow: 1,
        paddingHorizontal: 10,
      },
      gridContainer: {
        flexDirection: 'column',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 16,
        width: '100%',
        alignItems: 'flex-start',
      },
      caseBlogPElements: {
        color: '#FFFFFF',
        fontSize: RFValue(12),
        fontWeight: "400",
        textAlign: 'left',
        marginBottom: 5,
        width: '100%',
        lineHeight: RFValue(16),
        flexWrap: 'wrap',
        overflow: 'hidden',
        alignSelf: 'flex-start',
      },
      caseBlogTitles: {
        color: "#FFFFFF",
        fontSize: RFValue(14),
        fontWeight: "900",
        textAlign: 'left',
        marginBottom: 8,
        width: '100%',
        lineHeight: RFValue(18),
        alignSelf: 'flex-start',
      },
      BlogImage: {
        height: 250,
        width: '100%',
        maxWidth: 400,
        alignSelf: 'flex-start',
      },
      bulletContainer: {
        width: '100%',
        marginBottom: 16,
      },
      bulletItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 8,
        width: '100%',
      },
      bulletPoint: {
        color: '#FFFFFF',
        fontSize: RFValue(12),
        marginRight: 8,
        lineHeight: RFValue(16),
      },
      bulletText: {
        color: '#FFFFFF',
        fontSize: RFValue(12),
        fontWeight: "400",
        textAlign: 'left',
        lineHeight: RFValue(16),
        flex: 1,
        flexWrap: 'wrap',
      },
      bulletLabel: {
        fontWeight: 'bold',
      },
      link: {
        color: 'blue',
        textDecorationLine: 'underline',
      },
      linkText: {
        textDecorationLine: 'underline',
        color: 'blue',
        fontSize: RFValue(12),
        fontWeight: "400",
        lineHeight: RFValue(16),
      },
      ButtonLinks: {
 
    
        alignSelf: 'flex-start', // Prevents full width stretching
      },
});