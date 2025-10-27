import { StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RFValue } from "react-native-responsive-fontsize";
import { useRouter } from 'expo-router';
import { Linking} from 'react-native';


export default function HomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header (always visible at the top) */}
      <View style={styles.header}>
        {/* All items stacked vertically */}
        <Text style={styles.tags}>BuildUrPc.org</Text>
        <TouchableOpacity 
     style={styles.ButtonLinks}
     onPress={() => router.push('/shop')} // Use router.push with the file path
  >
        <Text style={styles.tags}>Shop</Text>
        </TouchableOpacity>
        <Text style={styles.tags}>Home</Text>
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
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.gridContainer}>
          <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/CPUBlog")}
          >
            <Text style={styles.titles}>CPU Central Processing Unit</Text>
            <Image 
              source={require('../../assets/images/cpu.png')} 
              style={styles.BlogsImages}
            />
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/GPUBlog")}
          >
            
            <Text style={styles.titles}>GPU Graphics</Text>
            <Image 
              source={require('../../assets/images/gpu.png')} 
              style={styles.BlogsImages}
            />
            </TouchableOpacity>
          
            <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/RamBlog")}
          >
            <Text style={styles.titles}>RAM Memory</Text>
            <Image 
              source={require('../../assets/images/ram.png')} 
              style={styles.BlogsImages}
            />
           </TouchableOpacity>
           
           <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/StorageBlog")}
          >
            <Text style={styles.titles}>Storage Hard Drive Or SSD</Text>
            <Image 
            
              source={require('../../assets/images/hdd.png')} 
              style={styles.BlogsImages}
            />
         </TouchableOpacity>

         <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/MotherBoardBlog")}
          >
            <Text style={styles.titles}>Motherboard</Text>
            <Image 
            
              source={require('../../assets/images/motherboard.png')} 
              style={styles.BlogsImages}
            />
          </TouchableOpacity>
         
          <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/PowerSupplyBlog")}
          >
            <Text style={styles.titles}>Power Supply</Text>
            <Image 
            
              source={require('../../assets/images/powerSupply.png')} 
              style={styles.BlogsImages}
            />
           </TouchableOpacity>

           <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/CoolingBlog")}
          >
            <Text style={styles.titles}>Cooling System</Text>
            <Image 
            
              source={require('../../assets/images/collingsystem.png')} 
              style={styles.BlogsImages}
            />
           </TouchableOpacity>

           <TouchableOpacity 
            style={styles.imageWrapper}
            onPress={() => router.push("/(tabs)/CaseBlog")}
          >
            <Text style={styles.titles}>Case</Text>
            <Image 
            
              source={require('../../assets/images/pcCase.png')} 
              style={styles.BlogsImages}
            />
              </TouchableOpacity>



        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111",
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
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 8,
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
  imageWrapper: {
    width: '53%',
    marginBottom: 16,
    aspectRatio: 1,
    alignItems: 'center',
  },
  BlogsImages: {
    width: '100%',
    height: '70%',
    borderRadius: 8,
  },
  titles: {
    color: "rgb(91, 91, 250)",
    fontSize: RFValue(12),
    fontWeight: "900",
    textAlign: 'left',
    marginBottom: 8,
    width: '100%',
  },
  ButtonLinks: {
 
    
    alignSelf: 'flex-start', // Prevents full width stretching
  },

});