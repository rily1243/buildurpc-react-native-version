import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';

export default function  MotherBoardBlog() {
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
        <Text style={styles.pageTitle}>Mother Board Explanation</Text>
    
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

      <Text style={styles.MBBlogTitles}>
      PC MotherBoard Meaning
    </Text>
    
    <Text style={[
  styles.MBBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
The motherboard, also known as the mainboard or system board, is the 
          central printed circuit board (PCB) in a computer. It is found in all computers 
           and connects the CPU, GPU, RAM, and many other components to the PC.
    </Text>

  
  <Image 
    source={require('../../assets/images/motherboard.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.MBBlogTitles}>Where to install motherboard?</Text>


<Text style={styles.MBBlogPElements}>
Depending on your PC, the PC motherboard is placed either horizontally or vertically. In desktop cases, the PC motherboard is typically mounted vertically on one 
side of the case, with components like the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CPUBlog')}>
  CPU
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/GPUBlog')}>
  GPU
</Text>
, and{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/RamBlog')}>
  RAM
</Text>
{' '}installed on it. On the other hand, if your case is horizontal, the PC motherboard is generally placed on the bottom half of the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CaseBlog')}>
  case
</Text>
. It is secured with screws and standoffs to ensure proper alignment.
</Text>

<Text style={styles.MBBlogTitles}>
Function of the PC mother board
</Text>

<Text style={styles.MBBlogPElements}>
The main function of the motherboard is to provide expansion slots (such as those used to install a{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/GPUBlog')}>
  GPU
</Text>
), hold the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CPUBlog')}>
  CPU
</Text>
{' '}and{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/RamBlog')}>
  RAM
</Text>
, and host the chipset that facilitates communication between the CPU, RAM, and storage. It also provides USB ports and handles various general functions. Essentially, the motherboard serves as the central hub where many of your computer's critical components are installed and interconnected, making it the primary operational platform for your system.
</Text>

<Text style={styles.MBBlogTitles}>
Key Components Installed on a PC Motherboard
</Text>

<Text style={styles.MBBlogPElements}>
  The Motherboard houses a variety of components in a PC, including:
</Text>

<View style={styles.bulletContainer}>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>CPU Socket:</Text> This is where the CPU is installed.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Chipset:</Text> Manages communication between the CPU, memory, and peripheral devices.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>BIOS/UEFI Chip:</Text> Stores the firmware for booting up the system and initializing hardware.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>RAM (Random Access Memory) Slots:</Text> Slots for installing RAM modules, which provide temporary storage for active processes.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Power Connectors:</Text> Supply power to the motherboard and connected components.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Expansion Slots:</Text> Used for installing additional cards like GPUs, sound cards, and network cards.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Storage Connectors:</Text> Include SATA ports and M.2 slots for connecting hard drives and SSDs.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Integrated Graphics Board:</Text> Handles video output if the CPU includes integrated graphics.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>I/O Ports (Rear Panel):</Text> Includes USB ports, audio jacks, and network ports for connecting external devices.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Front Panel Connectors:</Text> Connect power buttons, LEDs, and other case functions to the motherboard.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Front Panel USB and Audio Headers:</Text> Connects the front-panel USB ports and audio jacks to the motherboard.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>CMOS Battery:</Text> Powers the BIOS/UEFI memory to retain system settings when the PC is turned off.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Cooling Solutions:</Text> Includes fan headers and heatsinks to manage temperatures of the CPU and other components.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Integrated Sound Card:</Text> Handles audio processing and output.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Integrated Network Interface Card (NIC):</Text> Provides wired network connectivity for the PC.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>LED Indicators:</Text> Display status information such as power and activity indicators.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Debugging and Overclocking Tools:</Text> Help with system troubleshooting and performance enhancement.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Secure Boot and TPM (Trusted Platform Module) Header:</Text> Supports secure boot processes and encryption functions.</Text>
  <Text style={styles.MBBlogPElements}>• <Text style={styles.bulletLabel}>Wi-Fi and Bluetooth Module:</Text> Provides wireless connectivity for internet and peripheral devices.</Text>
</View>

<Text style={styles.MBBlogTitles}>
computer motherboard types
</Text>

<Text style={styles.MBBlogPElements}>
There are many mainboard types;{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/ATX')}>
  ATX Advanced Technology eXtended
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/MicroATX')}>
  Micro-ATX mATX
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Mini-ITX')}>
  Mini-ITX
</Text>
,{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/ATX')}>
  E-ATX Extended ATX
</Text>
, and XL-ATX.{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/ATX')}>
  ATX motherboards
</Text>
{' '}are the standard and most popular type for desktops, offering extensive features and expandability while being compatible with most setups. Micro-ATX is a slightly smaller version of ATX with fewer expansion slots, making it suitable for budget or mid-range builds. Mini-ITX is a compact form factor used for small tower computer builds, ideal for space-saving and HTPC setups. E-ATX is a larger version of ATX, providing more space for additional features and components, commonly used in high-end or enthusiast builds. XL-ATX is an even larger form factor than E-ATX, offering maximum expansion capability and typically used for server or extreme gaming setups.
</Text>

      </View>
      </ScrollView>
     </SafeAreaView>
     
)}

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
      MBBlogPElements: {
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
      MBBlogTitles: {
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
        marginLeft: 16,
        width: '100%',
        alignSelf: 'flex-start',
        marginBottom: 12,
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
})