import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AnimatedIcon } from '@/components/animated-icon';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

import { Occurrence } from '@/data/occurrences';
import { carregarOcorrencias } from '@/services/occurrence-storage';

export default function HomeScreen() {
  const [ocorrencias, setOcorrencias] = useState<Occurrence[]>([]);

  useEffect(() => {
    async function carregarDados() {
      const dados = await carregarOcorrencias();
      setOcorrencias(dados);
    }

    carregarDados();
  }, []);

  useFocusEffect(
    useCallback(() => {
      async function carregarDados() {
        const dados = await carregarOcorrencias();
        setOcorrencias(dados);
      }

      carregarDados();
    }, [])
  );

  const totalOcorrencias = ocorrencias.length;

  const totalPendentes = ocorrencias.filter(
    (item) => item.status === 'Pendente'
  ).length;

  const totalAndamento = ocorrencias.filter(
    (item) => item.status === 'Em Andamento'
  ).length;

  const totalResolvidas = ocorrencias.filter(
    (item) => item.status === 'Resolvido'
  ).length;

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

  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.heroSection}>
          <AnimatedIcon />
          <ThemedText type="title" style={styles.title}>
            Cidade Melhor
          </ThemedText>
        </ThemedView>

        <ThemedText type="code" style={styles.code}>
          Registro de Problemas Urbanos
        </ThemedText>

        <ThemedView style={styles.dashboardContainer}>
          <ThemedView
            type="backgroundElement"
            style={styles.dashboardCard}
          >
            <ThemedText type="subtitle">
              {totalOcorrencias}
            </ThemedText>

            <ThemedText type="small">
              Total
            </ThemedText>
          </ThemedView>

          <ThemedView
            type="backgroundElement"
            style={styles.dashboardCard}
          >
            <ThemedText
              type="subtitle"
              style={{ color: '#eab308' }}
            >
              {totalPendentes}
            </ThemedText>

            <ThemedText type="small">
              Pendentes
            </ThemedText>
          </ThemedView>

          <ThemedView
            type="backgroundElement"
            style={styles.dashboardCard}
          >
            <ThemedText
              type="subtitle"
              style={{ color: '#f97316' }}
            >
              {totalAndamento}
            </ThemedText>

            <ThemedText type="small">
              Andamento
            </ThemedText>
          </ThemedView>

          <ThemedView
            type="backgroundElement"
            style={styles.dashboardCard}
          >
            <ThemedText
              type="subtitle"
              style={{ color: '#22c55e' }}
            >
              {totalResolvidas}
            </ThemedText>

            <ThemedText type="small">
              Resolvidas
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView
          type="backgroundElement"
          style={styles.stepContainer}
        >
          <ThemedText type="subtitle">
            Últimas Ocorrências
          </ThemedText>

          {ocorrencias.length === 0 ? (
            <ThemedText>
              Nenhuma ocorrência cadastrada.
            </ThemedText>
          ) : (
            ocorrencias
              .slice()
              .reverse()
              .slice(0, 5)
              .map((ocorrencia) => (
                <ThemedView
                  key={ocorrencia.id}
                  style={[
                    styles.ocorrenciaItem,
                    {
                      backgroundColor: 'transparent',
                    },
                  ]}
                >
                  <ThemedText
                    style={{
                      color: obterCorStatus(ocorrencia.status),
                      fontWeight: '600',
                    }}
                  >
                    ● {ocorrencia.titulo} - {ocorrencia.bairro}
                  </ThemedText>

                  <ThemedText
                    type="small"
                    style={styles.dataOcorrencia}
                  >
                    {ocorrencia.data}
                  </ThemedText>
                </ThemedView>
              ))
          )}
        </ThemedView>

        <ThemedText
          type="small"
          style={styles.versionText}
        >
          v1.0
        </ThemedText>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    alignItems: 'center',
    gap: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  heroSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: Spacing.four,
    gap: Spacing.four,
  },
  title: {
    textAlign: 'center',
  },
  code: {
    textTransform: 'uppercase',
  },
  stepContainer: {
    gap: Spacing.three,
    alignSelf: 'center',
    maxWidth: 350,
    width: '100%',
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.four,
    borderRadius: Spacing.four,
  },
  dashboardContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: Spacing.two,
  },
  dashboardCard: {
    minWidth: 120,
    alignItems: 'center',
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
  ocorrenciaItem: {
    gap: 2,
  },
  dataOcorrencia: {
    color: '#9ca3af',
    marginLeft: 12,
  },
  versionText: {
    color: '#6b7280',
    textAlign: 'center',
    marginTop: 12,
  },
});