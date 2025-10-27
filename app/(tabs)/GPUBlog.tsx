import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';

export default function GPUBlog() {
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
        <Text style={styles.pageTitle}>GPU Explanation</Text>
    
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

      <Text style={styles.gpuBlogTitles}>
      gpu meaning
    </Text>
    
    <Text style={[
  styles.gpuBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
  The GPU, or graphics processing unit, is crucial for{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Parallel_rendering')}>
    rendering graphics and processing parallel tasks
  </Text>
  {' '}efficiently.
    </Text>

  
  <Image 
    source={require('../../assets/images/gpu.png')} 
    style={styles.BlogImage}
  />

<Text style={styles.gpuBlogTitles}>How to install a new video card</Text>


<Text style={styles.gpuBlogPElements}>
GPU installation (Graphics Processing Unit) is into a{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/PCI_Express')}>
  PCIe
</Text>
{' '}(Peripheral Component Interconnect Express) slot on the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
  motherboard
</Text>
, which is the primary circuit board inside a computer case. Begin by turning off and unplugging the computer to prevent electrical damage. Open the case by removing the side panel, typically held with screws or latches. Locate the PCIe slot, usually near the bottom of the motherboard, and remove the corresponding metal slot cover from the case if present. Align the GPU with the PCIe slot, ensuring that the connectors match and the card's bracket lines up with the case's expansion slots. Gently press the GPU into the slot until it clicks into place, ensuring a secure fit. Fasten the GPU to the case with screws through its bracket, and connect any required power cables from the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)')}>
  PSU
</Text>
{' '}(Power Supply Unit) to the GPU. Replace the side panel, reattach any screws or latches, plug the computer back in, and power it on. The system should detect the new GPU, and you may need to{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.avg.com/en/signal/how-to-update-graphics-drivers')}>
  install or update the drivers
</Text>
{' '}for optimal performance. Always consult your GPU and motherboard manuals for specific instructions.
</Text>

<Text style={styles.gpuBlogTitles}>
Functions of the GPU.
</Text>

<Text style={styles.gpuBlogPElements}>
The GPU (Graphics Processing Unit) is made for{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.techtarget.com/searchdatacenter/definition/parallel-processing#:~:text=Parallel%20processing%20can%20complete%20multiple,one%20task%20at%20a%20time.')}>
  parallel processing
</Text>
, enabling it to execute numerous operations simultaneously. Unlike CPUs, which are tailored for sequential task execution, GPUs excel in handling complex calculations required for rendering graphics, video processing, and other data-intensive operations. They are built with thousands of smaller cores designed for massive parallel computations, making them highly efficient at tasks involving large datasets and repetitive calculations. In{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.bankrate.com/investing/what-is-bitcoin-mining/#:~:text=When%20computers%20on%20the%20network,technology%20that%20powers%20many%20cryptocurrencies.')}>
  crypto mining
</Text>
, GPUs are valuable due to their ability to perform numerous hash calculations at once, which is crucial for validating transactions and securing blockchain networks. This parallel processing capability allows miners to solve cryptographic puzzles faster rewards.In{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.datacamp.com/blog/what-is-machine-learning#:~:text=Machine%20learning%20is%20a%20subset,discover%20general%20patterns%20in%20data.')}>
  machine learning
</Text>
, GPUs significantly accelerate the training of deep learning models. Their architecture supports rapid processing of large datasets and complex algorithms by executing multiple calculations simultaneously, drastically reducing training time and enabling advancements in fields like natural language processing and computer vision.For scientific computing, GPUs facilitate the modeling and analysis of large-scale simulations in disciplines such as climate science, molecular dynamics, and quantum mechanics. Their parallel processing power allows researchers to perform intricate calculations and simulations more efficiently than traditional CPUs, leading to faster and more accurate results.In 3D modeling, GPUs are crucial for rendering detailed graphics and animations in real time. They handle computations for texture mapping, shading, and lighting, which are essential for creating realistic visual effects in applications like gaming, virtual reality, and film production.
</Text>

<Text style={styles.gpuBlogTitles}>
GPU heat control.
</Text>

<Text style={styles.gpuBlogPElements}>
gpu heat range is from 30c to 85c To prevent GPU overheating, several key factors are essential for optimal thermal performance. First, ensure proper airflow within the computer case; adequate ventilation is crucial, and airflow should not be obstructed by dust or cables. Regularly clean intake and exhaust fans to prevent dust buildup, which can impair cooling efficiency. Second, monitor GPU temperatures with applications to detect any abnormal heat levels early. If temperatures consistently rise too high, check that thermal paste is not dry and that dust or cables are not blocking air intake. Proper application and regular replacement of thermal paste between the GPU and heatsink are also critical for effective heat transfer. Over time, thermal paste can degrade, leading to reduced{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CoolingBlog')}>
  cooling
</Text>
{' '}performance. By maintaining these practices, you reduce the risk of GPU overheating and ensure the longevity of your graphics card.
</Text>

<Text style={styles.gpuBlogTitles}>
What is v ram and how much vram do i need?
</Text>

<Text style={styles.gpuBlogPElements}>
The recommended VRAM for gaming would be 6GB to 8GB, while the minimum would be 4GB to 6GB. For 4K resolution and ultra settings, 8GB to 12GB of VRAM is recommended. For video editing, minimum requirements would be 4GB to 6GB to cover basic editing tasks and work with standard footage. For 4K editing, 8GB to 12GB of VRAM is recommended for smoother playback and rendering, especially with multiple layers or effects. For 8K editing, 12GB of VRAM is essential for handling massive files and complex projects without performance issues. Finally, for 3D rendering and professional work, the minimum requirements are as follows: for basic 3D work, 4GB to 8GB of VRAM is good for smaller projects, while for complex 3D projects and CAD, 8GB to 12GB of VRAM is required for detailed models and larger scenes. For machine learning and AI workloads, 12GB or more of VRAM is necessary for handling large datasets and intensive computation.
</Text>

        </View>

        </ScrollView>

        </SafeAreaView>
)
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
      },
      gridContainer: {
        flexDirection: 'column',
        flexWrap: 'wrap',
        justifyContent: 'flex-start',
        gap: 16,
      },
      gpuBlogPElements: {
        color: '#FFFFFF',
        fontSize: RFValue(12),
        fontWeight: "400",
        textAlign: 'left',
        marginBottom: 5,
        width: '100%',
        lineHeight: RFValue(16),
      },
      linkText: {
        textDecorationLine: 'underline',
        color: 'blue',
        fontSize: RFValue(12),
        fontWeight: "400",
        lineHeight: RFValue(16),
      },
      gpuBlogTitles: {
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