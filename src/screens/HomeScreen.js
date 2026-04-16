import { View, Text, ScrollView, SafeAreaView } from 'react-native';
import TouristCard from '../components/TouristCard';
import globalStyles from '../styles/globalStyles';
import touristPoints from '../data/touristPoints';

export default function HomeScreen({ navigation }) {
  function handleCardPress(item) {
    navigation.navigate('Details', { point: item });
  }

  return (
    <SafeAreaView style={globalStyles.safeArea}>
      <ScrollView
        style={globalStyles.container}
        contentContainerStyle={globalStyles.listContent}
        showsVerticalScrollIndicator={false}>
        {/* Cabecalho */}
        <View style={globalStyles.header}>
          <View style={globalStyles.headerBadge}>
            <Text style={globalStyles.headerBadgeText}>Turismo</Text>
          </View>
          <Text style={globalStyles.headerTitle}>Guarulhos</Text>
          <Text style={globalStyles.headerSubtitle}>
            Conheca os pontos turisticos da cidade
          </Text>
        </View>

        {/* Subtitulo da lista */}
        <View
          style={[
            globalStyles.screenPadding,
            { marginTop: 24, marginBottom: 4 },
          ]}>
          <Text style={globalStyles.sectionTitle}>O que visitar</Text>
          <Text style={globalStyles.cardDescription}>
            5 destinos incriveis para explorar
          </Text>
        </View>

        {/* Lista de cards */}
        {touristPoints.map((item) => (
          <TouristCard
            key={item.id}
            item={item}
            onPress={() => handleCardPress(item)}
          />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
