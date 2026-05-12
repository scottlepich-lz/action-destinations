import { ActionDefinition } from '@segment/actions-core'
import type { Settings } from '../generated-types'
import type { Payload } from './generated-types'

const action: ActionDefinition<Settings, Payload> = {
  title: 'Screen View',
  description: 'Track a mobile screen view',
  defaultSubscription: 'type = "screen"',
  fields: {
    user_id: {
      label: 'User ID',
      type: 'string',
      description: 'The user who viewed the screen.',
      required: false,
      default: {
        '@path': '$.userId'
      }
    },
    screen_name: {
      label: 'Screen Name',
      type: 'string',
      description: 'The name of the screen viewed.',
      required: true,
      default: {
        '@path': '$.name'
      }
    }
  },
  perform: (_request, { payload }) => {
    return { action: 'screenView', ...payload }
  }
}

export default action
