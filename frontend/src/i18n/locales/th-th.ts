import { PartialDeep } from 'type-fest'

import { thTH as publicForm } from './features/public-form'
import Translation from './types'

export const thTH: PartialDeep<Translation> = {
  translation: {
    features: {
      publicForm,
    },
  },
}

