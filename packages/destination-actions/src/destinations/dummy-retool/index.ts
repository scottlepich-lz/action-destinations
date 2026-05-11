import type { DestinationDefinition } from '@segment/actions-core'
import type { Settings } from './generated-types'

const destination: DestinationDefinition<Settings> = {
  name: 'Dummy Retool',
  slug: 'actions-dummy-retool',
  mode: 'cloud',
  authentication: {
    scheme: 'custom',
    fields: {
      api_key: {
        label: 'API Key',
        description: 'Your Dummy API key.',
        type: 'password',
        required: true
      }
    }
  },
  actions: {}
}

export default destination
