import { StatusBar, Text, TouchableOpacity, View } from "react-native";
import { createStyles, useTheme } from "react-native-buildstrap";
import { Ionicons } from "@expo/vector-icons";
import { customStyles } from "../styles/CustomStyles";

export default function HomeScreen() {
  const styles = createStyles(customStyles()); // Use diretamente como um objeto
  const { toggleTheme, isDark } = useTheme();
  return (
    <View style={[styles.container, styles.bgToggle]}>
      <Text style={[styles.textToggle, styles.mb1]}>Página Inicial</Text>
      <TouchableOpacity
        onPress={toggleTheme}
        style={[styles.bgInfo, styles.px2, styles.py1, styles.roundedCircle]}
      >
        {isDark ? <Ionicons name="sunny" size={24} color="white"></Ionicons> : <Ionicons name="moon" size={24} color="white"></Ionicons>}
      </TouchableOpacity>
      <Text style={[styles.mt2, styles.text]}>Meu estilo próprio</Text>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"}/>
    </View>
  );
}