import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'
import { rm } from 'fs/promises'
import { bitcoinConfFile } from '../fileModels/bitcoin.conf'

export const current = VersionInfo.of({
  version: '#knots:29.5.1:4',
  releaseNotes: {
    en_US: `Horizon's #knots:29.5.1:3 (better checks for assumeUTXO loads) plus a magnet link download for the UTXO snapshot action: it accepts a magnet link as well as an http(s) URL, downloads it with aria2c and defaults to the torrent of the block 976000 snapshot. Bitcoin Knots is unchanged (v29.5.1.knots20260508).`,
    es_ES: `El #knots:29.5.1:3 de Horizon (mejores comprobaciones al cargar la instantánea assumeUTXO) más la descarga por enlace magnet en la acción de instantánea UTXO: acepta un enlace magnet además de una URL http(s), lo descarga con aria2c y trae por defecto el torrent de la instantánea del bloque 976000. Bitcoin Knots no cambia (v29.5.1.knots20260508).`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: async ({ effects }) => {},
    other: {
      // `#knotsrdts` (the "Bitcoin Knots plus BIP-110" build) is being
      // retired. Users on it can move here; preserve their RDTS acceptance
      // so the consensusrules critical-task gate doesn't re-fire. No
      // `down` — `#knotsrdts` is being de-listed, so the inverse path
      // can't be selected by a user.
      ['^#knotsrdts:29.3']: {
        up: async ({ effects }) => {},
      },
    },
  },
})
