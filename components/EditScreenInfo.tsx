import { useState } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';

export const EditScreenInfo = ({ path }: { path: string }) => {
  
  const [count , setCount] = useState<number>(0);

  const counter = () => {
    setCount (prev => prev + 1);
  }

  return (
    <View>
      <View>
        <Text>valeur = {count}</Text>
        <TouchableOpacity onPress={(counter)}> 
          <Text>+ inrémenter</Text>  
        </TouchableOpacity>
      </View>
    </View>
  );
};