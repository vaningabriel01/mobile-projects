import { View, Text, Image, ScrollView, Pressable } from 'react-native';
import globalStyles, { colors } from '../styles/globalStyles';

// Determina a cor da barra conforme o nível de movimento
function getBarColor(level) {
  if (level === 'high') return colors.barHigh;
  if (level === 'medium') return colors.barMedium;
  return colors.barLow;
}

// Componente do gráfico de horários de pico (feito com Views)
function PeakHoursChart({ peakHours }) {
  const maxValue = 100;
  const maxBarHeight = 100;

  return (
    <View style={globalStyles.chartContainer}>
      <Text style={globalStyles.sectionTitle}>📊 Horários de Pico</Text>
      <Text style={globalStyles.cardDescription}>
        Movimentação estimada por período
      </Text>

      <View style={globalStyles.chartBarsRow}>
        {peakHours.map((item, index) => {
          const barHeight = (item.value / maxValue) * maxBarHeight;

          return (
            <View key={index} style={globalStyles.chartBarColumn}>
              <Text style={globalStyles.chartValue}>{item.value}%</Text>
              <View
                style={[
                  globalStyles.chartBar,
                  {
                    height: barHeight,
                    backgroundColor: getBarColor(item.level),
                  },
                ]}
              />
              <Text style={globalStyles.chartLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>

      {/* Legenda */}
      <View
        style={[
          globalStyles.row,
          { marginTop: 16, gap: 16, flexWrap: 'wrap' },
        ]}>
        {[
          { label: 'Tranquilo', color: colors.barLow },
          { label: 'Moderado', color: colors.barMedium },
          { label: 'Movimentado', color: colors.barHigh },
        ].map((legend, index) => (
          <View key={index} style={[globalStyles.row, { marginRight: 12 }]}>
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 3,
                backgroundColor: legend.color,
                marginRight: 5,
              }}
            />
            <Text style={globalStyles.chartLabel}>{legend.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export default function DetailsScreen({ navigation, route }) {
  const { point } = route.params;

  return (
    <ScrollView
      style={globalStyles.container}
      showsVerticalScrollIndicator={false}>
      {/* Imagem de topo com botão de voltar sobreposto */}
      <View>
        <Image
          source={point.image}
          style={globalStyles.detailsImage}
          resizeMode="cover"
        />
        <View
          style={[
            globalStyles.detailsHeader,
            {
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              backgroundColor: 'transparent',
            },
          ]}>
          <Pressable
            style={({ pressed }) => [
              globalStyles.backButton,
              pressed && { opacity: 0.7 },
            ]}
            onPress={() => navigation.goBack()}>
            <Text style={{ fontSize: 22, color: colors.white }}>←</Text>
            <Text style={globalStyles.backButtonText}>Voltar</Text>
          </Pressable>
        </View>
      </View>

      {/* Conteúdo */}
      <View style={globalStyles.detailsBody}>
        {/* Tags */}
        <View style={globalStyles.tagRow}>
          {point.tags.map((tag, index) => (
            <View key={index} style={globalStyles.tag}>
              <Text style={globalStyles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>

        {/* Título */}
        <Text style={globalStyles.detailsTitle}>{point.name}</Text>

        {/* Informações rápidas */}
        <View style={globalStyles.infoRow}>
          <Text>🕐</Text>
          <Text style={globalStyles.infoText}>{point.openingHours}</Text>
        </View>
        <View style={globalStyles.infoRow}>
          <Text>📍</Text>
          <Text style={globalStyles.infoText}>{point.address}</Text>
        </View>

        <View style={globalStyles.divider} />

        {/* Descrição completa */}
        <Text style={globalStyles.detailsText}>{point.fullDescription}</Text>

        {/* Gráfico de horários de pico */}
        <PeakHoursChart peakHours={point.peakHours} />
      </View>
    </ScrollView>
  );
}
