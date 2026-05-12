import { ActionDefinition } from '@segment/actions-core'
import type { Settings } from '../generated-types'
import type { Payload } from './generated-types'

const action: ActionDefinition<Settings, Payload> = {
  title: 'Track Event',
  description: 'Send an event to the Dummy API with enhanced metadata',
  defaultSubscription: 'type = "track"',
  fields: {
    event_name: {
      label: 'Event Name',
      type: 'string',
      description: 'The name of the event to track.',
      required: true,
      default: {
        '@path': '$.event'
      }
    },
    user_id: {
      label: 'User ID',
      type: 'string',
      description: 'The unique identifier for the user.',
      required: true,
      default: {
        '@path': '$.userId'
      }
    },
    properties: {
      label: 'Event Properties',
      type: 'object',
      description: 'Additional properties to send with the event.',
      required: false,
      default: {
        '@path': '$.properties'
      }
    },
    timestamp: {
      label: 'Timestamp',
      type: 'string',
      description: 'ISO 8601 timestamp of when the event occurred.',
      required: false,
      default: {
        '@path': '$.timestamp'
      }
    },
    context_ip: {
      label: 'IP Address',
      type: 'string',
      description: 'The IP address of the user at the time of the event.',
      required: false,
      default: {
        '@path': '$.context.ip'
      }
    },
    context_locale: {
      label: 'Locale',
      type: 'string',
      description: 'The locale/language of the user.',
      required: false,
      default: {
        '@path': '$.context.locale'
      }
    },
    revenue: {
      label: 'Revenue',
      type: 'number',
      description: 'Revenue amount associated with the event.',
      required: true,
      default: {
        '@path': '$.properties.revenue'
      }
    },
    currency: {
      label: 'Currency',
      type: 'string',
      description: 'The currency code for revenue.',
      required: false,
      choices: [
        { label: 'US Dollar', value: 'USD' },
        { label: 'Euro', value: 'EUR' },
        { label: 'British Pound', value: 'GBP' }
      ],
      default: {
        '@path': '$.properties.currency'
      }
    }
  },
  perform: (_request, { payload }) => {
    return { action: 'trackEvent', ...payload }
  }
}

export default action
