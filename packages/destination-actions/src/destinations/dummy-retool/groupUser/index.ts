import { ActionDefinition } from '@segment/actions-core'
import type { Settings } from '../generated-types'
import type { Payload } from './generated-types'

const action: ActionDefinition<Settings, Payload> = {
  title: 'Group User',
  description: 'Associate a user with a group, team, or organization',
  defaultSubscription: 'type = "group"',
  fields: {
    user_id: {
      label: 'User ID',
      type: 'string',
      description: 'The user to associate with the group.',
      required: true,
      default: {
        '@path': '$.userId'
      }
    },
    group_id: {
      label: 'Group ID',
      type: 'string',
      description: 'The unique identifier for the group.',
      required: true,
      default: {
        '@path': '$.groupId'
      }
    },
    group_traits: {
      label: 'Group Traits',
      type: 'object',
      description: 'Traits to associate with the group.',
      required: false,
      default: {
        '@path': '$.traits'
      }
    },
    role: {
      label: 'Role',
      type: 'string',
      description: 'Internal field for group role assignment.',
      required: false,
      unsafe_hidden: true,
      default: {
        '@path': '$.traits.role'
      }
    }
  },
  perform: (_request, { payload }) => {
    return { action: 'groupUser', ...payload }
  }
}

export default action
