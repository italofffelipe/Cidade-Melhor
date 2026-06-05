import AsyncStorage from '@react-native-async-storage/async-storage';

import { Occurrence } from '@/data/occurrences';

const STORAGE_KEY = '@cidade_melhor_ocorrencias';

export async function salvarOcorrencias(
  ocorrencias: Occurrence[]
) {
  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(ocorrencias)
  );
}

export async function carregarOcorrencias() {
  const dados = await AsyncStorage.getItem(
    STORAGE_KEY
  );

  if (!dados) {
    return [];
  }

  return JSON.parse(dados) as Occurrence[];
}