import { useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  TextInput,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';

import {
  carregarOcorrencias,
  salvarOcorrencias,
} from '@/services/occurrence-storage';

import { Occurrence } from '@/data/occurrences';

export default function NewOccurrenceScreen() {
  const [titulo, setTitulo] = useState('');
  const [bairro, setBairro] = useState('');
  const [descricao, setDescricao] = useState('');
  const [mensagemSucesso, setMensagemSucesso] = useState('');

  async function cadastrarOcorrencia() {
    if (!titulo.trim() || !bairro.trim() || !descricao.trim()) {
      Alert.alert(
        'Campos obrigatórios',
        'Preencha todos os campos.'
      );
      return;
    }

    const novaOcorrencia: Occurrence = {
      id: Date.now(),
      titulo,
      bairro,
      descricao,
      status: 'Pendente',
      data: new Date().toLocaleDateString('pt-BR'),
    };

    const ocorrenciasSalvas: Occurrence[] =
      await carregarOcorrencias();

    const novaLista: Occurrence[] = [
      ...ocorrenciasSalvas,
      novaOcorrencia,
    ];

    await salvarOcorrencias(novaLista);

    setMensagemSucesso(
      'Ocorrência cadastrada com sucesso.'
    );

    setTimeout(() => {
      setMensagemSucesso('');
    }, 3000);

    setTitulo('');
    setBairro('');
    setDescricao('');
  }

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <ThemedView style={styles.container}>
        <ThemedText
          type="title"
          style={{ textAlign: 'center' }}
        >
          Nova Ocorrência
        </ThemedText>

        <ThemedText>
          Título da Ocorrência
        </ThemedText>

        <TextInput
          placeholder="Digite um título para a ocorrência"
          placeholderTextColor="#888"
          style={styles.input}
          value={titulo}
          onChangeText={(texto) => {
            setTitulo(texto);
            if (mensagemSucesso) setMensagemSucesso('');
          }}
        />

        <ThemedText
          type="small"
          style={styles.examplesText}
        >
          Exemplos: Buraco, Iluminação,
          Alagamento, Esgoto a Céu Aberto,
          Poste com Risco Elétrico,
          Lixo Acumulado, Dengue e
          Calçada Danificada.
        </ThemedText>

        <ThemedText>
          Bairro
        </ThemedText>

        <TextInput
          placeholder="Digite o bairro"
          placeholderTextColor="#888"
          style={styles.input}
          value={bairro}
          onChangeText={(texto) => {
            setBairro(texto);
            if (mensagemSucesso) setMensagemSucesso('');
          }}
        />

        <ThemedText>
          Descrição da Ocorrência
        </ThemedText>

        <TextInput
          placeholder="Descreva o problema e informe um ponto de referência"
          placeholderTextColor="#888"
          style={[styles.input, styles.descriptionInput]}
          multiline
          value={descricao}
          onChangeText={(texto) => {
            setDescricao(texto);
            if (mensagemSucesso) setMensagemSucesso('');
          }}
        />

        <Pressable
          style={styles.button}
          onPress={cadastrarOcorrencia}
        >
          <ThemedText style={styles.buttonText}>
            Cadastrar Ocorrência
          </ThemedText>
        </Pressable>

        {mensagemSucesso ? (
          <ThemedText style={styles.successText}>
            {mensagemSucesso}
          </ThemedText>
        ) : null}
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#000000',
  },

  container: {
    flex: 1,
    minHeight: '100%',
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
    padding: Spacing.four,
    paddingTop: 80,
    gap: Spacing.three,
  },

  input: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#1e1e1e',
    color: '#ffffff',
  },

  descriptionInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },

  button: {
    marginTop: 10,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#2563eb',
  },

  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  successText: {
    color: '#22c55e',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: '600',
  },

  examplesText: {
    color: '#9ca3af',
    marginTop: -8,
    marginBottom: 4,
  },
});