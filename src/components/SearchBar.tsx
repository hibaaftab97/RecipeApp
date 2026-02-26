import { TextInput,View } from "react-native";

type Props={
    value :string;
    onChangeText : (text:string) => void;
}
export default function SearchBar  ({value, onChangeText}:Props)  {
    return (
        <View>
            <TextInput value={value}
             onChangeText={onChangeText}
             placeholder="Search"
             style={{height:44, backgroundColor :'gray' , elevation:1, borderRadius:4}}/>
        </View>
    );
}