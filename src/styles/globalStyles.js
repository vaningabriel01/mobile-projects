import { StyleSheet } from 'react-native';

const colors = {
  primary: '#1A3A5C',
  primaryLight: '#2E6DA4',
  secondary: '#2D2D2D',
  background: '#F5F7FA',
  white: '#FFFFFF',
  textDark: '#1A1A2E',
  textMedium: '#4A4A6A',
  textLight: '#8888A8',
  accent: '#E8A020',
  cardShadow: '#00000020',
  barLow: '#A8D5F5',
  barMedium: '#4A9FD9',
  barHigh: '#1A3A5C',
};

const globalStyles = StyleSheet.create({
  // ─── Layout ───────────────────────────────────────────────
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  screenPadding: {
    paddingHorizontal: 20,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  // ─── Typography ───────────────────────────────────────────
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.white,
    letterSpacing: 0.5,
  },
  headerSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: '#B8D4F0',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.textDark,
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 13,
    fontWeight: '400',
    color: colors.textMedium,
    lineHeight: 20,
  },
  detailsTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.textDark,
    marginBottom: 12,
  },
  detailsText: {
    fontSize: 15,
    fontWeight: '400',
    color: colors.textMedium,
    lineHeight: 24,
  },
  chartLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: colors.textMedium,
    textAlign: 'center',
    marginTop: 6,
  },
  chartValue: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 4,
  },

  // ─── Header ───────────────────────────────────────────────
  header: {
    backgroundColor: colors.primary,
    paddingTop: 60,
    paddingBottom: 28,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },
  headerBadge: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  headerBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },

  // ─── Cards ────────────────────────────────────────────────
  card: {
    backgroundColor: colors.white,
    borderRadius: 18,
    marginHorizontal: 20,
    marginBottom: 18,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 10,
  },
  cardContent: {
    padding: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },

  // ─── Buttons ──────────────────────────────────────────────
  buttonPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 22,
  },
  buttonPrimaryPressed: {
    opacity: 0.75,
  },
  buttonPrimaryText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.3,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 16,
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
    marginLeft: 6,
  },

  // ─── Images ───────────────────────────────────────────────
  cardImage: {
    width: '100%',
    height: 200,
  },
  detailsImage: {
    width: '100%',
    height: 280,
  },
  detailsImageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
  },

  // ─── Chart ────────────────────────────────────────────────
  chartContainer: {
    backgroundColor: colors.white,
    borderRadius: 18,
    padding: 20,
    marginTop: 24,
    elevation: 3,
    shadowColor: colors.cardShadow,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  chartBarsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 120,
    marginTop: 16,
    paddingHorizontal: 8,
  },
  chartBarColumn: {
    alignItems: 'center',
    flex: 1,
  },
  chartBar: {
    width: 32,
    borderRadius: 8,
    minHeight: 12,
  },

  // ─── Details Screen Layout ────────────────────────────────
  detailsHeader: {
    backgroundColor: colors.primary,
  },
  detailsBody: {
    paddingHorizontal: 20,
    paddingTop: 24,
    paddingBottom: 40,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: '#EEF4FF',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.primaryLight,
  },

  // ─── Misc ─────────────────────────────────────────────────
  listContent: {
    paddingTop: 20,
    paddingBottom: 32,
  },
  divider: {
    height: 1,
    backgroundColor: '#EFEFEF',
    marginVertical: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 13,
    color: colors.textMedium,
    marginLeft: 6,
    fontWeight: '500',
  },
});

export { colors };
export default globalStyles;
