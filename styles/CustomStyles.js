import { StyleSheet } from "react-native";

export function customStyles(){
    const body= {  
        container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
}
return StyleSheet.create(body)
}