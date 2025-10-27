import { StyleSheet, View, Text, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { Link } from 'expo-router';
import { Image } from "react-native"
import { useRouter } from 'expo-router';
import { Dimensions } from 'react-native';
import { Linking, Pressable } from 'react-native';

export default function StorageBlog() {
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
        <Text style={styles.pageTitle}>Storage Explanation</Text>
    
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

      <Text style={styles.StorageBlogTitles}>
      Storage meaning and types ssd v hdd
    </Text>
    
    <Text style={[
  styles.storageBlogPElements, 
  {backgroundColor: 'plum', color: '#FFFFFF'}
]}>
Storage in a computer, either in the form of an HDD (Hard Disk Drive) or 
          SSD (Solid State Drive), is responsible for storing and retrieving data. An SSD offers faster speeds but typically comes with less 
          storage capacity and a  higher cost. Alternatively, an HDD provides more storage at a lower cost but operates at slower speeds.
    </Text>

  
  <Image 
    source={require('../../assets/images/hdd.png')} 
    style={styles.BlogImage}
    resizeMode="contain"
  />

<Text style={styles.StorageBlogTitles}>Where should storage be installed</Text>


<Text style={styles.storageBlogPElements}>
The computer's storage, whether in the form of an SSD or HDD, is installed in{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/Drive_bay')}>
  drive bays
</Text>
. These bays are typically located in the front or bottom section of the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/CaseBlog')}>
  case
</Text>
. The drives are connected to the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/MotherBoardBlog')}>
  motherboard
</Text>
{' '}via{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://en.wikipedia.org/wiki/SATA')}>
  SATA
</Text>
{' '}(Serial ATA) cables for data transfer and are powered by a separate cable from the{' '}
<Text style={styles.linkText} onPress={() => router.push('/(tabs)/PowerSupplyBlog')}>
  power supply
</Text>
.
</Text>

<Text style={styles.StorageBlogTitles}>
types of storage devices
</Text>

<Text style={styles.storageBlogPElements}>
The key differences between HDDs (Hard Disk Drives) and SSDs (Solid State Drives) include read and write speeds, cost per gigabyte, durability, power consumption, 
and noise production. Read and Write Speeds: SSDs offer significantly faster read and write speeds compared to HDDs. SSD speeds can be up to twice as fast as those 
of HDDs. Cost per Gigabyte: HDDs are generally cheaper per gigabyte, making them a more cost-effective choice for larger storage capacities. SSDs, while faster, are 
more expensive per gigabyte and typically offer less storage overall. Durability: SSDs are more durable than HDDs because they have no moving parts. This lack of 
mechanical components makes SSDs less susceptible to damage from shock or trauma. In contrast, HDDs have moving parts, which can be damaged more easily. Power Consumption:
 SSDs are more power-efficient and use less power on average compared to HDDs. HDDs consume more power due to their mechanical components. Noise Production: SSDs operate
  silently since they have no moving parts. HDDs, however, produce noise due to their spinning disks and moving read/write heads. Overall Recommendation: SSDs are ideal 
  if you prioritize speed and don't need massive storage or if cost is less of a concern. HDDs are better if you need a lot of storage space at a lower cost per gigabyte,
   even though they come with slower speeds.
</Text>

<Text style={styles.StorageBlogTitles}>
Storage heat control and maintenance.
</Text>

<Text style={styles.storageBlogPElements}>
Clicking noises in an HDD or slower{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.itamg.com/data-storage/hard-drive/speed/#:~:text=For%20example%2C%20a%20typical%20HDD,around%20500%20megabytes%20per%20second.')}>
  read/write speeds
</Text>
{' '}in an SSD are signs of wear and tear. If you notice these issues, use{' '}
<Text style={styles.linkText} onPress={() => Linking.openURL('https://www.hdsentinel.com/')}>
  software to check your drive's health
</Text>
. Proper airflow from the fans is crucial for maintaining optimal temperatures. For an HDD, the ideal temperature range is 30°C to 40°C (86°F to 104°F) when idle and 35°C to 45°C
 (95°F to 113°F) when operating. For an SSD, the optimal temperature is 30°C to 40°C (86°F to 104°F) when idle, and 30°C to 70°C (86°F to 158°F) when in use.
</Text>

<Text style={styles.StorageBlogTitles}>
how much computer storage do i need
</Text>

<Text style={styles.storageBlogPElements}>
The amount of storage you need varies depending on how you use your computer. For a gaming PC, the minimum recommended storage is a 1 TB SSD or 1 TB HDD. For better performance,
 a 2 TB SSD or 2 TB HDD is recommended, while the ideal storage would be 3 to 4 TB SSD or an additional 3 to 4 TB HDD. If you're into video editing, you'll need more space. The 
 minimum requirement is a 500 GB SSD, but for optimal performance, it's recommended to have at least 1 TB SSD or more. Ideally, a 2 TB or larger NVMe SSD is best due to its 
 faster read/write speeds. For graphic design, the minimum recommended space is a 256 GB SSD, while 512 GB SSD is recommended for smoother workflow. Ideally, a 1 TB SSD would
  be the best option to ensure ample space for large design files and software installations.
</Text>

<Text style={styles.StorageBlogTitles}>
hard drive types
</Text>

<Text style={styles.storageBlogPElements}>
There are several types of hard disks, including traditional hard disk drives (HDDs), external hard disk drives (external HDDs), and solid-state hybrid drives (SSHDs). 
Traditional hard disk drives are the most common; these mechanical drives store data on spinning platters coated with magnetic material and utilize read/write heads to 
access data. External hard disk drives are portable HDDs that connect to a computer via USB or other interfaces, and they can be either traditional HDDs or solid-state 
drives (SSDs). Finally, SSHDs are hybrid drives that combine traditional spinning platters with a small amount of solid-state storage. They use the SSD portion to cache 
frequently accessed data, resulting in improved performance.
</Text>

<Text style={styles.StorageBlogTitles}>
ssd drive types
</Text>

<Text style={styles.storageBlogPElements}>
There are several types of SSDs, with the main ones being SATA SSDs, NVMe SSDs, and M.2 SSDs. SATA SSDs use the SATA interface, offering faster speeds than traditional HDDs but are
 limited by the SATA III standard (up to 6 Gbps), making them ideal for upgrading laptops and desktops. NVMe SSDs utilize the PCIe interface, providing much higher data transfer speeds 
 (up to 32 Gbps or more) and are best suited for high-performance applications, gaming, and tasks requiring rapid data access. M.2 SSDs, on the other hand, are a compact form factor that
  can use either SATA or NVMe interfaces and are commonly used in modern laptops and desktops for their space-saving design and fast performance. When comparing SATA SSDs to NVMe SSDs,
   NVMe SSDs are generally superior due to their higher speed, lower latency, and modern form factors, making them the preferred choice for high-performance computing tasks. However,
    if you are on a budget or have modest computing needs, a SATA SSD can still provide a significant performance improvement over a traditional HDD.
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
          StorageBlogTitles: {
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
          storageBlogPElements: {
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
          ButtonLinks: {
 
    
            alignSelf: 'flex-start', // Prevents full width stretching
          },
    })