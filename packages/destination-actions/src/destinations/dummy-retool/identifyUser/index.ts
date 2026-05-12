import { ActionDefinition } from '@segment/actions-core'
import type { Settings } from '../generated-types'
import type { Payload } from './generated-types'

const action: ActionDefinition<Settings, Payload> = {
  title: 'Identify User',
  description: 'Create or update a user profile with traits, segments, and computed attributes',
  defaultSubscription: 'type = "identify"',
  fields: {
    user_id: {
      label: 'User ID',
      type: 'string',
      description: 'Unique identifier for the user.',
      required: true,
      default: {
        '@path': '$.userId'
      }
    },
    email: {
      label: 'Email Address',
      type: 'string',
      description: 'The user email address.',
      required: false,
      default: {
        '@path': '$.traits.email'
      }
    },
    traits: {
      label: 'User Traits',
      type: 'object',
      description: 'Key-value pairs of user traits to set.',
      required: false,
      default: {
        '@path': '$.traits'
      }
    },
    anonymous_id: {
      label: 'Anonymous ID',
      type: 'string',
      description: 'Anonymous identifier for the user before they are identified.',
      required: false,
      default: {
        '@path': '$.anonymousId'
      }
    },
    created_at: {
      label: 'Created At',
      type: 'string',
      description: 'ISO 8601 timestamp of when the user was first seen.',
      required: false,
      default: {
        '@path': '$.traits.createdAt'
      }
    }
  },
  perform: (_request, { payload }) => {
    return { action: 'identifyUser', ...payload }
  }
}

export default action
