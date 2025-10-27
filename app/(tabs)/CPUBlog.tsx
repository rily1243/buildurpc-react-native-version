import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';

export default function CPUBlog() {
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
        <Text style={styles.pageTitle}>CPU Explanation</Text>
    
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

    <Text style={styles.cpuBlogTitles}>
    cpu meaning
    </Text>
    
    <Text style={[
  styles.cpuBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
   The CPU, or central processing unit, is the computer's brain, crucial for executing instructions and processing data.
    </Text>

  
  <Image 
    source={require('../../assets/images/cpu.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.cpuBlogTitles}>Where to install CPU?</Text>


<Text style={styles.cpuBlogPElements}>
  The CPU location (Central Processing Unit) is on the{' '}
  <Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
    motherboard
  </Text>
  , the main circuit board of a computer. It fits into a specially designed socket aligning its 
  pins with contact points, ensuring a precise connection. Modern CPUs use a{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://www.pcmag.com/encyclopedia/term/zif-socket#:~:text=(Zero%20Insertion%20Force%20socket)%20A,See%20PGA.')}>
    Zero Insertion Force (ZIF) socket
  </Text>
  , allowing easy placement without damage. A lever or latch locks the CPU in place, ensuring good contact.
</Text>

<Text style={styles.cpuBlogTitles}>
Functions of the CPU.
</Text>

<Text style={styles.cpuBlogPElements}>
  The functions of the CPU involve executing instructions and processing data. It handles{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://www.savemyexams.com/a-level/computer-science/ocr/17/revision-notes/7-problem-solving-and-programming/7-1-programming-techniques/arithmetic-logical-and-boolean-operators/')}>
    numerical data for arithmetic operations, character data for text processing, and Boolean data for logic.
  </Text>
  {' '}The CPU also processes multimedia data like images and audio. It executes arithmetic and logical instructions, transfers data between 
  registers and memory, and directs program flow with control instructions. Input and output instructions manage communication with external devices, while bit manipulation
  instructions operate on individual bits. By fetching, decoding, and executing instructions, the CPU orchestrates operations to run applications and process information.
</Text>

<Text style={styles.cpuBlogTitles}>
CPU heat control.
</Text>

<Text style={styles.cpuBlogPElements}>
CPU{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CoolingBlog')}>
  heat control
</Text>
{' '}involves several components, including thermal paste and a CPU heatsink. The heatsink dissipates heat from the CPU to prevent overheating, while thermal 
paste enhances heat transfer between the CPU and the heatsink. For effective CPU heat control, regular maintenance is essential. This includes cleaning dust from the computer's
 fans, as dust buildup can impair the cooling system's efficiency and potentially damage the CPU. Additionally, it's important to replace the thermal paste every 2 to 3 years,
  as it tends to dry out over time. Neglecting these tasks can compromise CPU heat control capabilities and lead to overheating issues.
</Text>

<Text style={styles.cpuBlogTitles}>
CPU Cores and Processors and CPU Threads Explained
</Text>

<Text style={styles.cpuBlogPElements}>
CPU Cores Explained. CPU cores, or CPU processors, are processing units inside a CPU (Central Processing Unit) that execute instructions independently and communicate with other 
cores to perform instructions efficiently and quickly. Each core executes different instructions, manages different tasks, and communicates with one another to evenly distribute
 the workload, ensuring that no core gets overloaded. CPU Cores vs. Threads: CPU cores are independent processors that execute instructions, while threads are the smallest units 
 of processing that can be scheduled by the operating system. A thread represents a sequence of programmed instructions that the CPU can execute.
</Text>

<Text style={styles.cpuBlogTitles}>
How many cores are good for gaming and other tasks?
</Text>

<Text style={styles.cpuBlogPElements}>
For modern gaming, video editing, and general multitasking, a good computer should have specific core and thread configurations based on the type of workload. When it comes to gaming,
 having at least 4 cores and 8 threads is the minimum requirement for a decent experience in most titles, while 6 cores and 12 threads are recommended for handling modern games more 
 effectively. For optimal performance, especially in demanding titles and to ensure the system is future-proof, 8 cores and 16 threads would be ideal. How many cores for video editing?
  For video editing and content creation, 4 cores and 8 threads are suitable for basic editing tasks, but for 1080p projects and moderate 4K editing, a 6-core, 12-thread CPU is recommended 
  to maintain good performance. If the workload includes intensive 4K editing, rendering, or multitasking with other applications, an 8-core, 16-thread or higher CPU configuration is 
  recommended to ensure a smooth and efficient workflow. For general multitasking and running various modern applications, 4 cores and 8 threads will cover basic needs, but 6 cores and 
  12 threads provide better support for smooth multitasking and handling multiple applications simultaneously without slowdowns. workflow. For general multitasking and running various 
  modern applications, 4 cores and 8 threads will cover basic needs, but 6 cores and 12 threads provide better support for smooth multitasking and handling multiple applications 
  simultaneously without slowdowns.
</Text>

      </View>

      </ScrollView>

      </SafeAreaView>
    )
    }

    const styles = StyleSheet.create({
   
      cpuBlogPElements: {
        color: '#FFFFFF',
        fontSize: RFValue(12),
        fontWeight: "400",
        textAlign: 'left',
        marginBottom: 5,
        width: '100%',
        lineHeight: RFValue(16), // Added for consistent line height
      },
      linkText: {
        textDecorationLine: 'underline',
        color: 'blue',
        fontSize: RFValue(12), // Match the parent text size
        fontWeight: "400", // Match the parent font weight
        lineHeight: RFValue(16), // Match the parent line height
      },

        container: {
            flex: 1,
            backgroundColor: "#111",
          },
       
          header: {
            flexDirection: "column",
            justifyContent: "flex-start",
            alignItems: "flex-start",
            backgroundColor: "black",
            height: 220, // Increased height for vertical items
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
            elevation: 10,
            paddingHorizontal: 10,
            paddingVertical: 10,
            gap: 8, // Adds space between vertical items
          },
          tags: {
            color: "white",
            fontSize: RFValue(12),
            textAlign: "left", // Changed to left alignment
            marginVertical: 2,
          },
          pageTitle: {
            color: "white",
            fontSize: RFValue(9),
            fontWeight: "bold",
            fontStyle: "italic",
            textAlign: "left", // Changed to left alignment
            marginVertical: 12,
          },
          scrollContent: {
            paddingTop: 200,
            flexGrow: 1,
          },
          gridContainer: {
            flexDirection: 'column',
            flexWrap: 'wrap',
            justifyContent: 'flex-start',
            gap: 16,
          },
          cpuBlogTitles: {
            color: "#FFFFFF",
            fontSize: RFValue(14),
            fontWeight: "900",
            textAlign: 'left',
            marginBottom: 8,
            width: '100%',
          },
      
          BlogImage: {
            height: 250,
            width: '100%',
            maxWidth: 400,
            alignSelf: 'flex-start',
          },
          ButtonLinks: {
 
    
            alignSelf: 'flex-start', // Prevents full width stretching
          },
        
    })