import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';


export default function RamBlog() {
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
        <Text style={styles.pageTitle}>RAM Explanation</Text>
    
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
            
          <Text style={styles.RamBlogTitles}>
    RAM Meaning
</Text>
    
    <Text style={[
  styles.ramBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
  RAM, or random access memory, is responsible for temporarily storing data that is not stored permanently, such as the contents of an open document or an application in use.
    </Text>

  
  <Image 
    source={require('../../assets/images/ram.png')} 
    style={styles.BlogImage}
    resizeMode="contain"
  />

<Text style={styles.RamBlogTitles}>Where should RAM be installed?</Text>


<Text style={styles.ramBlogPElements}>
RAM is installed on the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
  motherboard
</Text>
{' '}near the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CPUBlog')}>
  CPU
</Text>
. You'll see empty slots next to the CPU sockets—this is where you insert the RAM.
</Text>

<Text style={styles.RamBlogTitles}>
Function of RAM
</Text>

<Text style={styles.ramBlogPElements}>
The main function of RAM, as the name 'random access memory' suggests, is to apply temporary storage for tasks that the computer performs that do not need to be stored permanently. For example, website images.
</Text>

<Text style={styles.RamBlogTitles}>
How much RAM do i need?
</Text>

<Text style={styles.ramBlogPElements}>
  The amount of RAM you need for your system can be subjective, as it depends on how you use your computer. For example, if you frequently edit videos, work with{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://www.adobe.com/products/substance3d/discover/what-is-3d-modeling.html#:~:text=3D%20modeling%20is%20the%20process,modeling%20with%20the%20right%20tools.')}>
    3D modeling
  </Text>
  , develop software with large codebases, play demanding video games, or use high-resolution software for{' '}
  <Text style={styles.linkText} onPress={() => Linking.openURL('https://www.rasmussen.edu/degrees/design/blog/what-is-graphic-design/#:~:text=First%2C%20what%20is%20graphic%20design,visuals%20to%20communicate%20certain%20messages.')}>
    graphic design
  </Text>
  {' '}and editing, you would need several gigabytes of RAM.
</Text>

<Text style={styles.ramBlogPElements}>Video Games:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 8 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 12 GB to 16 GB</Text>
</View>

<Text style={styles.ramBlogPElements}>Video Editing and Post-Production:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 16 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 32 GB to 64 GB or more, especially for 4K video editing.</Text>
</View>

<Text style={styles.ramBlogPElements}>3D Modeling and Animation:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 16 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 32 GB to 64 GB or more, depending on the complexity of the models and scenes.</Text>
</View>

<Text style={styles.ramBlogPElements}>Game Development:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 16 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 32 GB to 64 GB, particularly for large projects with detailed assets.</Text>
</View>

<Text style={styles.ramBlogPElements}>Software Development:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 8 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 16 GB to 32 GB, especially when working with virtual machines, large codebases, or multiple development environments.</Text>
</View>

<Text style={styles.ramBlogPElements}>Data Science and Machine Learning:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 16 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 32 GB to 128 GB or more, depending on the size of datasets and complexity of models.</Text>
</View>

<Text style={styles.ramBlogPElements}>Graphic Design:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 8 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 16 GB to 32 GB, especially when working with large, high-resolution files.</Text>
</View>

<Text style={styles.ramBlogPElements}>Virtualization and Cloud Computing:</Text>
<View style={styles.bulletContainer}>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Minimum:</Text> 16 GB</Text>
  <Text style={styles.ramBlogPElements}>• <Text style={styles.bulletLabel}>Recommended:</Text> 32 GB to 128 GB or more, depending on the number of virtual machines or containers being run simultaneously.</Text>
</View>

<Text style={styles.RamBlogTitles}>
is memory and ram the same
</Text>

<Text style={styles.ramBlogPElements}>
RAM vs Storage: Understanding the Key DifferencesThe main difference between RAM (Random Access Memory) and{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/StorageBlog')}>
  storage
</Text>
{' '}(long-term saved memory) in a PC is their purpose and function. RAM is used to store temporary data that doesn't need to be saved permanently. For example, it holds data for a website you are browsing or an application you are currently using.On the other hand, storage is used to save data for long-term use, such as files on your computer, images, downloaded software, or video games. Unlike RAM, storage retains information even when the computer is turned off.When comparing RAM vs SSD (Solid State Drive), it's important to note that SSDs are a type of storage device. While both RAM and SSDs are used to access data quickly, RAM is much faster because it's designed for immediate data access, whereas SSDs are optimized for long-term storage and retrieval.This highlights the key differences between RAM vs storage: RAM is essential for smooth multitasking and fast access to temporary data, while storage, including SSDs, is crucial for retaining your files and applications permanently.
</Text>

<Text style={styles.RamBlogTitles}>
how much ram do i have
</Text>

<Text style={styles.ramBlogPElements}>
to check how much ram your computer has on windows, open task maneger Press Ctrl + Shift + Esc to open Task Manager.Click on Performance tab. Select Memory on the left side. You will see the total 
amount of RAM listed on the right. how much ram does my mac have Click on the Apple logo in the top left corner of the screen.Select About This Mac. In the Overview tab, you'll see the total amount 
of RAM listed next to Memory. for liniux Open terminal window. Type free -h and press Enter. The total RAM will be displayed in the output. Alternatively, you can use cat /proc/meminfo to see more
 detailed memory information.
</Text>

<Text style={styles.RamBlogTitles}>
how do i know if i need more ram
</Text>

<Text style={styles.ramBlogPElements}>
Test Your RAM If your computer is performing slowly, especially when running multiple applications, it may be due to insufficient RAM. Frequent crashes and freezes can also be signs that
 you need to test your RAM. Additionally, if your video games are running at a low frame rate or sluggishly, this might indicate a RAM deficiency.For optimal gaming performance, the recommended
  amount of RAM is 16 GB. Testing your RAM can help identify any performance issues and determine whether an upgrade is necessary.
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
      RamBlogTitles: {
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
      ramBlogPElements: {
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
      linkText: {
        textDecorationLine: 'underline',
        color: 'blue',
        fontSize: RFValue(12),
        fontWeight: "400",
        lineHeight: RFValue(16),
      },
      bulletContainer: {
        marginLeft: 16,
        width: '100%',
        alignSelf: 'flex-start',
      },
      bulletLabel: {
        fontWeight: 'bold',
      },
      ButtonLinks: {
 
    
        alignSelf: 'flex-start', // Prevents full width stretching
      },
  })