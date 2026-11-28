import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '#blake:1.2.0:1',
  releaseNotes: {
    en_US: 'Update to the latest packaging template, start-sdk 4.1.0 and add automatic cookie reloading.',
    es_ES:
      'Actualización a la última plantilla de empaquetado y a start-sdk 4.1.0. La cookie de autenticación RPC se recarga automáticamente.',
    de_DE:
      'Aktualisierung auf die neueste Paketvorlage und auf start-sdk 4.1.0. Das RPC-Authentifizierungs-Cookie wird automatisch neu geladen.',
    pl_PL:
      'Aktualizacja do najnowszego szablonu pakowania i do start-sdk 4.1.0. Plik cookie uwierzytelniania RPC jest automatycznie wczytywany ponownie.',
    fr_FR:
      "Mise à jour vers le dernier modèle d'empaquetage et vers start-sdk 4.1.0. Le cookie d'authentification RPC est rechargé automatiquement.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
    other: {
      ['*']: {
        up: async ({ effects }) => {},
      },
    },
  },
})
