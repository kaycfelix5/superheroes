
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  background: '#080D18',
  surface: '#111A2B',
  surfaceLight: '#1A2940',
  border: '#26344D',
  text: '#F4F7FC',
  muted: '#98A7BE',
  blue: '#4D91FF',
  blueDark: '#17345D',
  red: '#FF5368',
  green: '#55D6A2',
};

export default function Home() {
  const [herois, setHerois] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);

  const { width } = useWindowDimensions();

  const pequeno = width < 360;
  const imageWidth = pequeno ? 88 : 102;
  const imageHeight = pequeno ? 132 : 146;
  const padding = pequeno ? 16 : 22;

  // Buscar heróis na API
  const carregaHeroes = async () => {
    try {
      setCarregando(true);
      setErro(null);

      const response = await fetch(
        'https://superheroes-api-one.vercel.app/api/herois'
      );

      if (!response.ok) {
        throw new Error('Não foi possível carregar os heróis.');
      }

      const data = await response.json();

      const lista = Array.isArray(data)
        ? data
        : Array.isArray(data?.herois)
          ? data.herois
          : [];

      setHerois(lista);

    } catch (error) {
      setErro(error.message || 'Erro inesperado.');

    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => {
    carregaHeroes();
  }, []);

  // Cartão individual
  const renderItem = ({ item, index }) => {
    const habilidades = Array.isArray(item.habilidade)
      ? item.habilidade.join(', ')
      : item.habilidade || 'Não informado';

    return (
      <View style={styles.card}>

        <View
          style={[
            styles.imageContainer,
            {
              width: imageWidth,
              height: imageHeight,
            },
          ]}
        >
          {item.foto ? (
            <Image
              source={{ uri: item.foto }}
              style={styles.image}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imagePlaceholder}>
              <Text style={styles.placeholderIcon}>✦</Text>
              <Text style={styles.placeholderText}>
                SEM FOTO
              </Text>
            </View>
          )}

          <View style={styles.numberBadge}>
            <Text style={styles.numberText}>
              {String(index + 1).padStart(2, '0')}
            </Text>
          </View>
        </View>

        <View style={styles.cardContent}>

          <View style={styles.cardTop}>
            <View style={styles.tag}>
              <View style={styles.tagDot} />
              <Text style={styles.tagText}>HERÓI</Text>
            </View>

            <Text style={styles.cardNumber}>
              #{index + 1}
            </Text>
          </View>

          <Text
            style={[
              styles.heroName,
              pequeno && { fontSize: 16 },
            ]}
            numberOfLines={2}
          >
            {item.nome || 'Herói sem nome'}
          </Text>

          <View style={styles.powerContainer}>
            <Text style={styles.powerIcon}>⚡</Text>

            <View style={styles.powerContent}>
              <Text style={styles.powerLabel}>
                FORÇA
              </Text>

              <Text
                style={styles.powerValue}
                numberOfLines={1}
              >
                {item.forca ?? 'Não informada'}
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <Text style={styles.skillLabel}>
            HABILIDADES
          </Text>

          <Text
            style={styles.skillValue}
            numberOfLines={3}
          >
            {habilidades}
          </Text>

        </View>
      </View>
    );
  };

  // Mensagens de estado
  const renderState = () => {
    if (carregando && herois.length === 0) {
      return (
        <View style={styles.stateContainer}>
          <ActivityIndicator
            size="large"
            color={COLORS.blue}
          />

          <Text style={styles.stateTitle}>
            Carregando heróis...
          </Text>

          <Text style={styles.stateDescription}>
            Preparando o catálogo de personagens.
          </Text>
        </View>
      );
    }

    if (erro && herois.length === 0) {
      return (
        <View style={styles.stateContainer}>
          <Text style={styles.stateIcon}>!</Text>

          <Text style={styles.stateTitle}>
            Não foi possível carregar
          </Text>

          <Text style={styles.stateDescription}>
            {erro}
          </Text>

          <Pressable
            onPress={carregaHeroes}
            style={styles.retryButton}
          >
            <Text style={styles.retryText}>
              Tentar novamente
            </Text>
          </Pressable>
        </View>
      );
    }

    if (!carregando && herois.length === 0) {
      return (
        <View style={styles.stateContainer}>
          <Text style={styles.stateIcon}>✦</Text>

          <Text style={styles.stateTitle}>
            Nenhum herói encontrado
          </Text>

          <Text style={styles.stateDescription}>
            Não existem personagens disponíveis.
          </Text>
        </View>
      );
    }

    return null;
  };

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={['top', 'left', 'right', 'bottom']}
    >

      {/* CABEÇALHO */}
      <View
        style={[
          styles.header,
          { paddingHorizontal: padding },
        ]}
      >

        <View style={styles.brandRow}>

          <View style={styles.logo}>
            <Text style={styles.logoText}>S</Text>
          </View>

          <View style={styles.brandContent}>
            <Text style={styles.brandName}>
              SUPERHEROES
            </Text>

            <Text style={styles.brandSubtitle}>
              UNIVERSE DATABASE
            </Text>
          </View>

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>ONLINE</Text>
          </View>

        </View>

        <View style={styles.introduction}>

          <Text style={styles.eyebrow}>
            EXPLORE O UNIVERSO
          </Text>

          <Text
            style={[
              styles.title,
              pequeno && { fontSize: 29, lineHeight: 34 },
            ]}
          >
            Heróis que
            {'\n'}
            <Text style={styles.titleAccent}>
              fazem história.
            </Text>
          </Text>

          <Text style={styles.description}>
            Descubra personagens, conheça seus poderes
            e explore suas habilidades.
          </Text>

        </View>

        <View style={styles.sectionHeader}>

          <View>
            <Text style={styles.sectionTitle}>
              Todos os heróis
            </Text>

            <Text style={styles.sectionSubtitle}>
              CATÁLOGO DE PERSONAGENS
            </Text>
          </View>

          <View style={styles.counter}>
            <Text style={styles.counterNumber}>
              {herois.length}
            </Text>

            <Text style={styles.counterLabel}>
              HERÓIS
            </Text>
          </View>

        </View>

      </View>

      {/* CONTEÚDO */}
      {renderState() || (
        <FlatList
          data={herois}
          keyExtractor={(item, index) =>
            String(item.id ?? index)
          }
          renderItem={renderItem}
          contentContainerStyle={[
            styles.list,
            { paddingHorizontal: padding },
          ]}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={carregando && herois.length > 0}
              onRefresh={carregaHeroes}
              tintColor={COLORS.blue}
              colors={[COLORS.blue]}
            />
          }
          ListFooterComponent={
            <Text style={styles.footer}>
              FIM DO CATÁLOGO · SUPERHEROES
            </Text>
          }
        />
      )}

      {erro && herois.length > 0 && (
        <View style={styles.warning}>
          <Text style={styles.warningText}>
            Falha na atualização. Exibindo dados anteriores.
          </Text>
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  // Cabeçalho
  header: {
    paddingTop: 10,
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  logo: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.blue,
    justifyContent: 'center',
    alignItems: 'center',
  },

  logoText: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    fontStyle: 'italic',
  },

  brandContent: {
    flex: 1,
    marginLeft: 10,
  },

  brandName: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 2,
  },

  brandSubtitle: {
    color: COLORS.muted,
    fontSize: 9,
    letterSpacing: 1.4,
    marginTop: 3,
  },

  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
    marginRight: 5,
  },

  statusText: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  // Apresentação
  introduction: {
    paddingTop: 27,
    paddingBottom: 23,
  },

  eyebrow: {
    color: COLORS.blue,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 10,
  },

  title: {
    color: COLORS.text,
    fontSize: 34,
    lineHeight: 39,
    fontWeight: '900',
    letterSpacing: -1,
  },

  titleAccent: {
    color: COLORS.blue,
  },

  description: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
    maxWidth: 310,
  },

  // Seção
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 15,
    paddingBottom: 13,
  },

  sectionTitle: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: '900',
  },

  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.3,
    marginTop: 4,
  },

  counter: {
    alignItems: 'flex-end',
  },

  counterNumber: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: '900',
  },

  counterLabel: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1,
  },

  // Lista
  list: {
    paddingBottom: 25,
    flexGrow: 1,
  },

  // Cartões
  card: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 17,
    padding: 10,
    marginBottom: 12,
    minHeight: 155,
  },

  imageContainer: {
    borderRadius: 11,
    overflow: 'hidden',
    backgroundColor: COLORS.surfaceLight,
    position: 'relative',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  imagePlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  placeholderIcon: {
    color: COLORS.blue,
    fontSize: 34,
  },

  placeholderText: {
    color: COLORS.muted,
    fontSize: 7,
    fontWeight: '900',
  },

  numberBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    backgroundColor: 'rgba(8,13,24,0.85)',
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },

  numberText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '900',
  },

  cardContent: {
    flex: 1,
    minWidth: 0,
    paddingLeft: 11,
    justifyContent: 'center',
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  tag: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  tagDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.red,
    marginRight: 5,
  },

  tagText: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  cardNumber: {
    color: '#71829A',
    fontSize: 8,
    fontWeight: '800',
  },

  heroName: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 8,
    marginBottom: 9,
  },

  // Força
  powerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 9,
    padding: 7,
  },

  powerIcon: {
    color: '#FFD36B',
    fontSize: 17,
    marginRight: 8,
  },

  powerContent: {
    flex: 1,
    minWidth: 0,
  },

  powerLabel: {
    color: COLORS.muted,
    fontSize: 7,
    fontWeight: '900',
    letterSpacing: 1,
  },

  powerValue: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: '800',
    marginTop: 2,
  },

  // Habilidades
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 8,
  },

  skillLabel: {
    color: COLORS.blue,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },

  skillValue: {
    color: '#BAC7D9',
    fontSize: 10,
    lineHeight: 14,
    marginTop: 4,
  },

  // Estados
  stateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },

  stateTitle: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: '900',
    textAlign: 'center',
    marginTop: 17,
  },

  stateDescription: {
    color: COLORS.muted,
    textAlign: 'center',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
  },

  stateIcon: {
    color: COLORS.blue,
    fontSize: 45,
    fontWeight: '900',
  },

  retryButton: {
    backgroundColor: COLORS.blue,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    marginTop: 20,
  },

  retryText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 12,
  },

  // Rodapé
  footer: {
    color: '#66758B',
    textAlign: 'center',
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 1.4,
    paddingVertical: 12,
  },

  warning: {
    backgroundColor: '#382B18',
    padding: 10,
  },

  warningText: {
    color: '#F3D59B',
    textAlign: 'center',
    fontSize: 10,
  },

});
