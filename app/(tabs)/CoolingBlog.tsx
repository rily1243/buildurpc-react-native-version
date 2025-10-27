import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';


export default function CoolingBlog() {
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
        <Text style={styles.pageTitle}>Cooling System</Text>
    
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
  
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={styles.gridContainer}>

          <Text style={styles.CoolingBlogTitles}>
          Cooling system Types
    </Text>
    
    <Text style={[
  styles.coolingBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
There are two main types of cooling systems in computers: air cooling and liquid cooling. Air cooling uses fans and heat sinks to dissipate heat 
and effectively air cool{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CPUBlog')}>
  CPU
</Text>
{' '}along with other components like the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/GPUBlog')}>
  GPU
</Text>
{' '}and{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
  motherboard
</Text>
. In contrast, liquid cooling, or water cooling, circulates 
a liquid coolant through a closed-loop system to absorb and transfer heat away from critical components such as the CPU, GPU, and motherboard.
    </Text>

  
  <Image 
    source={require('../../assets/images/collingsystem.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.CoolingBlogTitles}>Water cooled pc</Text>


<Text style={styles.coolingBlogPElements}>
A water cooling PC dissipates heat using a liquid coolant that flows through a{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Water_block')}>
  water block
</Text>
{' '}connected to the CPU and GPU. This water block channels heat away from the CPU and GPU. The heated coolant then passes through a{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Radiator')}>
  radiator
</Text>
, which transfers the heat from the liquid to the air. This method 
 is more efficient and quieter than traditional air cooling but can be more expensive and harder to install. Liquid cooling in CPU and liquid cooling
  GPU are more effective than air cooling for both components.
</Text>

<Text style={styles.CoolingBlogTitles}>Air cooled pc</Text>


<Text style={styles.coolingBlogPElements}>
An air-cooled PC uses fans and heat sinks to dissipate heat from the computer. It relies solely on air, rather than liquid, to manage heat. This method 
tends to be noisier and less efficient at heat dissipation compared to liquid cooling. However, it is less expensive and suitable for PCs that do not 
require constant overclocking or have hardware that isn't frequently pushed to its limits. Additionally, an air-cooled PC does not require the extra installations
 needed for a liquid-cooled setup, making it a simpler option for those looking for an easy and straightforward cooling solution. For such cases, air 
 cooling is usually sufficient.
</Text>

<Text style={styles.CoolingBlogTitles}>how to install liquid cooling pc</Text>


<Text style={styles.coolingBlogPElements}>
  All the parts needed to install a liquid cooling system in a PC are listed below.
</Text>

<Text style={styles.coolingBlogPElements}>Components to Buy:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>CPU Water Block:</Text> A block that sits directly on the CPU to transfer heat to the coolant.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>GPU Water Block (if cooling GPU):</Text> A block designed for cooling the GPU, if you plan to include it in your loop.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Radiator:</Text> A heat exchanger that dissipates heat from the coolant into the air. Radiators come in various sizes (e.g., 120mm, 240mm, 360mm) depending on your case and cooling needs.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Fans:</Text> Fans that mount to the radiator to increase airflow and improve heat dissipation.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Pump:</Text> A component that circulates the coolant through the system.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Reservoir:</Text> A container to hold the coolant and allow for easy filling and maintenance.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Coolant:</Text> The liquid that absorbs and transports heat. It's typically a mix of distilled water and additives to prevent corrosion and microbial growth.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Tubing:</Text> Hoses that connect the various components of the cooling loop.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Fittings:</Text> Connectors for securing the tubing to the water blocks, radiator, and reservoir.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Mounting Hardware:</Text> Brackets, screws, and other hardware needed for installation.</Text>
</View>

<Text style={styles.coolingBlogPElements}>Installation Steps:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Prepare Your Case:</Text> Make sure your PC case supports liquid cooling. You may need to remove certain components or panels.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Apply Thermal Paste:</Text> Apply thermal paste to the CPU if it's not pre-applied.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Mount CPU Water Block:</Text> Mount the CPU water block onto the CPU, following the manufacturer's instructions. Secure it with the provided brackets and screws.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Install GPU Water Block (if applicable):</Text> Remove the existing GPU cooler. Install the GPU water block according to the manufacturer's instructions.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Mount Radiator:</Text> Install the radiator in a location with good airflow. This could be at the top, front, or bottom of the case, depending on your case design. Attach the fans to the radiator.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Install Pump and Reservoir:</Text> Mount the pump and reservoir in a convenient location within your case, ensuring they are securely fixed and easy to access.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Connect Tubing:</Text> Cut the tubing to the required lengths and attach it to the fittings on the water blocks, radiator, pump, and reservoir. Ensure all connections are tight and secure to prevent leaks.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Fill System:</Text> Fill the reservoir with coolant. Slowly add coolant while turning the pump on (if your pump has a fill mode) to circulate the liquid through the system. Check for leaks during this process and address any issues.</Text>
  <Text style={styles.coolingBlogPElements}>• <Text style={styles.bulletLabel}>Power Up and Test:</Text> Once the system is filled and leak-tested, power up your PC and{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://openhardwaremonitor.org/')}>
    monitor the temperatures
  </Text>
  {' '}to ensure everything is functioning correctly. Adjust fan speeds and pump settings as needed for optimal performance.</Text>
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
      CoolingBlogTitles: {
        color: "#FFFFFF",
        fontSize: RFValue(14),
        fontWeight: "900",
        textAlign: 'left',
        marginBottom: 8,
        width: '100%',
        lineHeight: RFValue(18),
        alignSelf: 'flex-start',
      },
      coolingBlogPElements: {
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
      pageTitle: {
        color: "white",
        fontSize: RFValue(9),
        fontWeight: "bold",
        fontStyle: "italic",
        textAlign: "left",
        marginVertical: 12,
      },
      BlogImage: {
        height: 250,
        width: '100%',
        maxWidth: 400,
        alignSelf: 'flex-start',
      },
      bulletContainer: {
        marginLeft: 16,
        width: '100%',
        alignSelf: 'flex-start',
      },
      bulletLabel: {
        fontWeight: 'bold',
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