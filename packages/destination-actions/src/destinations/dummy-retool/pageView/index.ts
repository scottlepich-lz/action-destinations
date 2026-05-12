import { ActionDefinition } from '@segment/actions-core'
import type { Settings } from '../generated-types'
import type { Payload } from './generated-types'

const action: ActionDefinition<Settings, Payload> = {
  title: 'Page View',
  description: 'Track a page view event',
  defaultSubscription: 'type = "page"',
  fields: {
    user_id: {
      label: 'User ID',
      type: 'string',
      description: 'The user who viewed the page.',
      required: false,
      default: {
        '@path': '$.userId'
      }
    },
    page_name: {
      label: 'Page Name',
      type: 'string',
      description: 'The name of the page viewed.',
      required: true,
      default: {
        '@path': '$.name'
      }
    },
    page_url: {
      label: 'Page URL',
      type: 'string',
      description: 'The full URL of the page.',
      required: false,
      default: {
        '@path': '$.properties.url'
      }
    },
    referrer: {
      label: 'Referrer',
      type: 'string',
      description: 'The referrer URL.',
      required: false,
      default: {
        '@path': '$.properties.referrer'
      }
    }
  },
  perform: (_request, { payload }) => {
    return { action: 'pageView', ...payload }
  }
}

export default action
