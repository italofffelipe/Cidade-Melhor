import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  Share,
  StyleSheet,
  TextInput,
} from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { MaxContentWidth, Spacing } from '@/constants/theme';

import { Occurrence, occurrences } from '@/data/occurrences';

import {
  carregarOcorrencias,
  salvarOcorrencias,
} from '@/services/occurrence-storage';

export default function OccurrencesScreen() {
  const [listaOcorrencias, setListaOcorrencias] =
    useState<Occurrence[]>(occurrences);

  const [filtroStatus, setFiltroStatus] =
    useState('Total');

  const [pesquisa, setPesquisa] =
    useState('');

  useEffect(() => {
    async function carregarDados() {
      const dadosSalvos = await carregarOcorrencias();

      if (dadosSalvos.length > 0) {
        setListaOcorrencias(dadosSalvos);
      }
    }

    carregarDados();
  }, []);

  async function atualizarLista() {
    const dadosSalvos = await carregarOcorrencias();

    if (dadosSalvos.length > 0) {
      setListaOcorrencias(dadosSalvos);
    }
  }

  useFocusEffect(
    useCallback(() => {
      atualizarLista();
    }, [])
  );

  async function excluirOcorrencia(id: number) {
    const novaLista = listaOcorrencias.filter(
      (ocorrencia) => ocorrencia.id !== id
    );

    setListaOcorrencias(novaLista);

    await salvarOcorrencias(novaLista);
  }

  async function atualizarStatus(id: number) {
    const novaLista = listaOcorrencias.map((ocorrencia) => {
      if (ocorrencia.id !== id) {
        return ocorrencia;
      }

      let novoStatus = 'Pendente';

      if (ocorrencia.status === 'Pendente') {
        novoStatus = 'Em Andamento';
      } else if (ocorrencia.status === 'Em Andamento') {
        novoStatus = 'Resolvido';
      }

      return {
        ...ocorrencia,
        status: novoStatus,
      };
    });

    setListaOcorrencias(novaLista);

    await salvarOcorrencias(novaLista);
  }

  async function compartirOcorrencia(ocorrencia: Occurrence) {
    try {
      let messageInicial = '';

      if (ocorrencia.status === 'Pendente') {
        messageInicial =
          '⚠️ Ocorrência registrada através do aplicativo Cidade Melhor.\n\nEsta solicitação ainda aguarda atendimento.';
      } else if (ocorrencia.status === 'Em Andamento') {
        messageInicial =
          '🚧 Ocorrência registrada através do aplicativo Cidade Melhor.\n\nEsta solicitação está em acompanhamento.';
      } else {
        messageInicial =
          '✅ Ocorrência registrada através do aplicativo Cidade Melhor.\n\nEsta solicitação foi resolvida.';
      }

      await Share.share({
        message:
          `${messageInicial}\n\n` +
          `Ocorrência: ${ocorrencia.titulo}\n` +
          `Bairro: ${ocorrencia.bairro}\n\n` +
          `Descrição:\n${ocorrencia.descricao}\n\n` +
          `Status: ${ocorrencia.status}\n` +
          `Data: ${ocorrencia.data}\n\n` +
          (
            ocorrencia.status === 'Resolvido'
              ? 'Juntos podemos construir uma cidade melhor.'
              : ocorrencia.status === 'Em Andamento'
              ? 'O problema já foi identificado e está sendo acompanhado.'
              : 'Vamos trabalhar juntos para melhorar nossa cidade.'
          ),
      });
    } catch (error) {
      console.log(error);
    }
  }

  function obterCorStatus(status: string) {
    switch (status) {
      case 'Pendente':
        return '#eab308';

      case 'Em Andamento':
        return '#f97316';

      case 'Resolvido':
        return '#22c55e';

      default:
        return '#ffffff';
    }
  }

  function obterCorBorda(status: string) {
    switch (status) {
      case 'Pendente':
        return '#eab308';

      case 'Em Andamento':
        return '#f97316';

      case 'Resolvido':
        return '#22c55e';

      default:
        return '#444';
    }
  }

  const ocorrenciasFiltradas =
    listaOcorrencias.filter((ocorrencia) => {
      const atendeStatus =
        filtroStatus === 'Total'
          ? true
          : ocorrencia.status === filtroStatus;

      const atendePesquisa =
        ocorrencia.titulo
          .toLowerCase()
          .includes(pesquisa.toLowerCase()) ||
        ocorrencia.bairro
          .toLowerCase()
          .includes(pesquisa.toLowerCase());

      return (
        atendeStatus &&
        atendePesquisa
      );
    });

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={{
        flexGrow: 1,
      }}
    >
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          Ocorrências
        </ThemedText>

        <ThemedText type="small" style={styles.subtitle}>
          Problemas registrados pelos cidadãos.
        </ThemedText>

        <ThemedView style={styles.statsContainer}>
          <Pressable
            style={styles.pressableCard}
            onPress={() => setFiltroStatus('Total')}
          >
            <ThemedView 
              style={[
                styles.statCard,
                filtroStatus === 'Total' && styles.cardSelecionado,
              ]}
            >
              <ThemedText>Total</ThemedText>
              <ThemedText type="subtitle">
                {listaOcorrencias.length}
              </ThemedText>
            </ThemedView>
          </Pressable>

          <Pressable
            style={styles.pressableCard}
            onPress={() =>
              setFiltroStatus(
                filtroStatus === 'Pendente' ? 'Total' : 'Pendente'
              )
            }
          >
            <ThemedView 
              style={[
                styles.statCard,
                filtroStatus === 'Pendente' && styles.cardSelecionado,
              ]}
            >
              <ThemedText>Pendentes</ThemedText>
              <ThemedText type="subtitle">
                {
                  listaOcorrencias.filter(
                    (o) => o.status === 'Pendente'
                  ).length
                }
              </ThemedText>
            </ThemedView>
          </Pressable>

          <Pressable
            style={styles.pressableCard}
            onPress={() =>
              setFiltroStatus(
                filtroStatus === 'Em Andamento' ? 'Total' : 'Em Andamento'
              )
            }
          >
            <ThemedView 
              style={[
                styles.statCard,
                filtroStatus === 'Em Andamento' && styles.cardSelecionado,
              ]}
            >
              <ThemedText>Andamento</ThemedText>
              <ThemedText type="subtitle">
                {
                  listaOcorrencias.filter(
                    (o) => o.status === 'Em Andamento'
                  ).length
                }
              </ThemedText>
            </ThemedView>
          </Pressable>

          <Pressable
            style={styles.pressableCard}
            onPress={() =>
              setFiltroStatus(
                filtroStatus === 'Resolvido' ? 'Total' : 'Resolvido'
              )
            }
          >
            <ThemedView 
              style={[
                styles.statCard,
                filtroStatus === 'Resolvido' && styles.cardSelecionado,
              ]}
            >
              <ThemedText>Resolvidas</ThemedText>
              <ThemedText type="subtitle">
                {
                  listaOcorrencias.filter(
                    (o) => o.status === 'Resolvido'
                  ).length
                }
              </ThemedText>
            </ThemedView>
          </Pressable>
        </ThemedView>

        <TextInput
          placeholder="Pesquisar por título ou bairro..."
          placeholderTextColor="#888"
          style={styles.searchInput}
          value={pesquisa}
          onChangeText={setPesquisa}
        />

        {ocorrenciasFiltradas.map((ocorrencia) => (
          <ThemedView
            key={ocorrencia.id}
            type="backgroundElement"
            style={[
              styles.card,
              {
                borderLeftWidth: 5,
                borderLeftColor: obterCorBorda(
                  ocorrencia.status
                ),
              },
            ]}
          >
            <ThemedText type="subtitle">
              {ocorrencia.titulo}
            </ThemedText>

            <ThemedText>
              Bairro: {ocorrencia.bairro}
            </ThemedText>

            <ThemedText>
              Descrição: {ocorrencia.descricao}
            </ThemedText>

            <ThemedText>
              Data: {ocorrencia.data}
            </ThemedText>

            <ThemedText
              style={{
                color: obterCorStatus(ocorrencia.status),
                fontWeight: '600',
              }}
            >
              ● {ocorrencia.status}
            </ThemedText>

            <ThemedView style={styles.actionsContainer}>
              <Pressable
                style={styles.editButton}
                onPress={() =>
                  atualizarStatus(ocorrencia.id)
                }
              >
                <ThemedText style={styles.editButtonText}>
                  Atualizar Status
                </ThemedText>
              </Pressable>

              <Pressable
                style={styles.shareButton}
                onPress={() =>
                  compartirOcorrencia(ocorrencia)
                }
              >
                <ThemedText style={styles.shareButtonText}>
                  Compartilhar
                </ThemedText>
              </Pressable>

              <Pressable
                style={styles.deleteButton}
                onPress={() =>
                  excluirOcorrencia(ocorrencia.id)
                }
              >
                <ThemedText style={styles.deleteButtonText}>
                  Excluir
                </ThemedText>
              </Pressable>
            </ThemedView>
          </ThemedView>
        ))}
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
    gap: Spacing.four,
  },

  title: {
    textAlign: 'center',
  },

  subtitle: {
    textAlign: 'center',
  },

  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  pressableCard: {
    flex: 1,
    minWidth: 120,
  },

  statCard: {
    width: '100%',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    backgroundColor: '#1e1e1e',
  },

  card: {
    padding: Spacing.four,
    borderRadius: Spacing.four,
    gap: Spacing.two,
  },

  actionsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10,
    backgroundColor: 'transparent',
  },

  editButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#f59e0b',
  },

  editButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  shareButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#2563eb',
  },

  shareButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  deleteButton: {
    flex: 1,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: '#dc2626',
  },

  deleteButtonText: {
    color: '#ffffff',
    fontWeight: '600',
  },

  cardSelecionado: {
    borderWidth: 2,
    borderColor: '#2563eb',
  },

  searchInput: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 10,
    padding: 12,
    backgroundColor: '#1e1e1e',
    color: '#ffffff',
    marginTop: 10,
  },
});