import { View, Text, Image, Pressable } from 'react-native';
import globalStyles from '../styles/globalStyles';

export default function TouristCard({ item, onPress }) {
  return (
    <View style={globalStyles.card}>
      <Image
        source={item.image}
        style={globalStyles.cardImage}
        resizeMode="cover"
      />

      <View style={globalStyles.cardContent}>
        <Text style={globalStyles.cardTitle}>{item.name}</Text>
        <Text style={globalStyles.cardDescription} numberOfLines={2}>
          {item.shortDescription}
        </Text>

        <View style={globalStyles.cardFooter}>
          <View style={globalStyles.row}>
            {item.tags.slice(0, 2).map((tag, index) => (
              <View key={index} style={[globalStyles.tag, { marginRight: 6 }]}>
                <Text style={globalStyles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          <Pressable
            style={({ pressed }) => [
              globalStyles.buttonPrimary,
              pressed && globalStyles.buttonPrimaryPressed,
            ]}
            onPress={onPress}>
            <Text style={globalStyles.buttonPrimaryText}>Saber Mais</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
