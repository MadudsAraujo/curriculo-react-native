import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Linking, TouchableOpacity, ScrollView } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* FOTO */}
      <View style={styles.fotoContainer}>
        <Image source={require('./assets/Foto.jpg')} style={styles.foto} />
      </View>

      {/* NOME */}
      <Text style={styles.nome}>Maria Eduarda Carneiro Araujo</Text>

      {/* SUBTÍTULO / OBJETIVO */}
      <Text style={styles.subtitulo}>
        Estudante de ADS com experiência prática em tecnologia e inovação.
        Buscando oportunidade em Desenvolvimento Web.
      </Text>

      {/* CONTATO */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <MaterialIcons name="phone-android" size={22} color="#d43b87" />
          <Text style={styles.tituloSecao}>Contato</Text>
        </View>

        <Text style={styles.texto}>📞 (81) 99238-9642</Text>

        <TouchableOpacity onPress={() => Linking.openURL('mailto:mariaeduardaccarneiroaraujo@gmail.com')}>
          <Text style={styles.link}>📧 mariaeduardaccarneiroaraujo@gmail.com</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => Linking.openURL('https://www.linkedin.com/in/eduarda-araujo-b0a8b9350/')}>
          <Text style={styles.link}>🔗 LinkedIn — eduarda-araujo</Text>
        </TouchableOpacity>
      </View>

      {/* EXPERIÊNCIA */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <FontAwesome5 name="briefcase" size={20} color="#d43b87" />
          <Text style={styles.tituloSecao}>Experiência Profissional</Text>
        </View>
        <Text>• Operadora de Telemarketing — Speed Mais (2025)</Text>
        <Text>• Aprendiz Administrativo — Ser Educacional (2024 - 2025)</Text>
      </View>

      {/* FORMAÇÃO */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <Ionicons name="school" size={22} color="#d43b87" />
          <Text style={styles.tituloSecao}>Formação Acadêmica</Text>
        </View>
        <Text>Análise e Desenvolvimento de Sistemas — Senac PE</Text>
        <Text>2024 — 2026 (Previsão)</Text>
      </View>

      {/* PROJETOS */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <FontAwesome5 name="lightbulb" size={20} color="#d43b87" />
          <Text style={styles.tituloSecao}>Projetos Acadêmicos</Text>
        </View>
        <Text>• Econect — App sustentável (2024)</Text>
        <Text>• CoCu — VR Turismo PE (2024)</Text>
        <Text>• Luma — Sistema de Pontos (2025)</Text>
        <Text>• MindCode — Robô NAO (2025)</Text>
        <Text>• Projeto Lobo — Em andamento</Text>
      </View>

      {/* HABILIDADES */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <MaterialIcons name="star" size={22} color="#d43b87" />
          <Text style={styles.tituloSecao}>Habilidades</Text>
        </View>
        <Text>✨ HTML • CSS • JavaScript</Text>
        <Text>✨ React • TypeScript</Text>
        <Text>✨ UI/UX Design</Text>
        <Text>✨ Proatividade e Comunicação</Text>
        <Text>✨ Trabalho em equipe</Text>
      </View>

      {/* CURSOS */}
      <View style={styles.card}>
        <View style={styles.titleRow}>
          <FontAwesome5 name="award" size={20} color="#d43b87" />
          <Text style={styles.tituloSecao}>Cursos e Certificações</Text>
        </View>
        <Text>• Full Stack — Rocketseat (Atual)</Text>
        <Text>• React — Rocketseat (Atual)</Text>
        <Text>• Inglês para Devs — Rocketseat (Atual)</Text>
        <Text>• Front-End — ADA Tech (2024)</Text>
      </View>

      <StatusBar style="auto" />
    </ScrollView>
  );
}

// 🌸 Estilo feminino
const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fde1f1', // Rosa suave
  },
  fotoContainer: {
    borderWidth: 4,
    borderColor: '#ff4fa3', // Rosa forte
    borderRadius: 100,
    padding: 4,
    marginTop: 20,
    marginBottom: 12,
  },
  foto: {
    width: 150,
    height: 150,
    borderRadius: 100,
  },
  nome: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#b21885',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitulo: {
    fontSize: 14,
    color: '#5e365e',
    textAlign: 'center',
    marginBottom: 18,
  },
  card: {
    width: '95%',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 18,
    elevation: 6,
    borderLeftWidth: 4,
    borderLeftColor: '#d43b87',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#d43b87',
  },
  link: {
    color: '#8e1fa5',
    textDecorationLine: 'underline',
    marginBottom: 6,
  },
  texto: {
    marginBottom: 6,
    color: '#222',
  }
});

