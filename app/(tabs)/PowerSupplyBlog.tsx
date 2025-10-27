import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';


export default function PowerSupplyBlog() {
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
        <Text style={styles.pageTitle}>Power Supply Explanation</Text>
    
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

          <Text style={styles.PSUBlogTitles}>
          PC Power Supply Explained
    </Text>
    
    <Text style={[
  styles.PSUBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
A PC power supply, or PSU, converts the current from your wall outlet into usable power for your computer.
    </Text>

  
  <Image 
    source={require('../../assets/images/powerSupply.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.PSUBlogTitles}>Where do you install the PC power supply?</Text>


<Text style={styles.PSUBlogPElements}>
In most modern computer cases, the power supply is usually installed at the bottom. However, in some modern 
cases or older designs, the power supply is often installed at the top of the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CaseBlog')}>
  case
</Text>
. In these setups, the fan may be oriented either upwards or downwards.
</Text>

<Text style={styles.PSUBlogTitles}>power supply Function.</Text>


<Text style={styles.PSUBlogPElements}>
The PC power supply in a computer converts power from your outlet ({' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/AC_power')}>
  AC
</Text>
{' '}) into power ({' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Direct_current')}>
  DC
</Text>
{' '}) that can be used by your computer's components. It distributes this power evenly across your computer's parts, ensuring that each component gets the right amount—not too much, not too little.
</Text>

<Text style={styles.PSUBlogTitles}>Best wattage for PC power supply</Text>


<Text style={styles.PSUBlogPElements}>
In generall most computers need a power supply with a 500W to 750W power requirments to determine exactly how much power does your pc need you can use a{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.msi.com/power-supply-calculator')}>
  Power supply calculator.
</Text>
</Text>

<Text style={styles.PSUBlogTitles}>Power Supply heat control and maintenance.</Text>


<Text style={styles.PSUBlogPElements}>
A good temperature range for a power supply is 30°C to 50°C. Anything above this range is too hot and can harm your power supply. To keep temperatures in check, ensure proper 
airflow to the PSU in your{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CaseBlog')}>
  computer case
</Text>
. You can monitor the PSU temperature using a{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://openhardwaremonitor.org/')}>
  temperature monitoring app.
</Text>
Avoid overloading your power supply. If you upgrade your system or add another{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/GPUBlog')}>
  GPU
</Text>
, make sure your power supply can handle the extra load. If it can't, install a more powerful PSU.
</Text>

<Text style={styles.PSUBlogTitles}>uninterruptible power supply</Text>


<Text style={styles.PSUBlogPElements}>
the uninterruptible power supply or ups units power supply is a device that allows your computer to keep your computer running for a short period of time after a poweroutage
 long enought for you to shut down your computer to prevent any damege or losing work and data in case of a power outage the most popular uninterruptible power supply brands
  are as follows:{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.apc.com/us/en/')}>
  APC by Schneider Electric
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.cyberpowerpc.com/')}>
  CyberPower
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups.html')}>
  Eaton
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://tripplite.eaton.com/products/ups-battery-backup~11')}>
  Tripp Lite
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.vertiv.com/en-emea/products-catalog/critical-power/uninterruptible-power-supplies-ups/')}>
  Vertiv (Liebert series)
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.riello-ups.com/')}>
  Riello
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.eaton.com/us/en-us/products/backup-power-ups-surge-it-power-distribution/backup-power-ups.html')}>
  MGE (by Eaton)
</Text>
.
</Text>

<Text style={styles.PSUBlogTitles}>uninterrupted power supply types</Text>


<Text style={styles.PSUBlogPElements}>
There are several types of Uninterruptible Power Supply (UPS) systems. The most commonly used type for computers and small office setups is the{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Uninterruptible_power_supply')}>
  Offline/Standby UPS
</Text>
. For small to medium-sized businesses or networking equipment, the Line-Interactive UPS is typically preferred. In data centers, critical servers, and large enterprises where uptime is 
crucial, the Online/Double-Conversion UPS is most commonly used. Each type of UPS is designed to meet specific needs depending on the scale and importance of the equipment being protected.
</Text>

<Text style={styles.PSUBlogTitles}>computer psu types</Text>


<Text style={styles.PSUBlogPElements}>
There are many PSU types. The main ones used for computers are{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Power_supply_unit_(computer)')}>
  ATX PSU
</Text>
, the most common type used for mid- to large tower computers. SFX PSU is used for compact systems or{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CaseBlog')}>
  small tower builds
</Text>
. Non-Modular PSU, which has all cables permanently attached, which lowers costs but reduces flexibility in managing cables. Semi-Modular PSU, which has some cables 
 fixed and others that can be connected as needed, offers a balance between reduced costs and cable management. Fully Modular PSU All cables can be detached and provide the best 
 cable management and airflow, ideal for high-end builds.
</Text>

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
      PSUBlogTitles: {
        color: "#FFFFFF",
        fontSize: RFValue(14),
        fontWeight: "900",
        textAlign: 'left',
        marginBottom: 8,
        width: '100%',
        lineHeight: RFValue(18),
        alignSelf: 'flex-start',
      },
      PSUBlogPElements: {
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