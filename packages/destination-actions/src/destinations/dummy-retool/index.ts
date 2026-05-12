import { defaultValues, DestinationDefinition, Preset } from '@segment/actions-core'
import type { Settings } from './generated-types'

import trackEvent from './trackEvent'
import identifyUser from './identifyUser'
import groupUser from './groupUser'
import pageView from './pageView'
import screenView from './screenView'

const presets: Preset[] = [
  {
    name: 'Track Event',
    subscribe: 'type = "track"',
    partnerAction: 'trackEvent',
    mapping: defaultValues(trackEvent.fields),
    type: 'automatic'
  },
  {
    name: 'Page View',
    subscribe: 'type = "page"',
    partnerAction: 'pageView',
    mapping: defaultValues(pageView.fields),
    type: 'automatic'
  },
  {
    name: 'Identify User',
    subscribe: 'type = "identify"',
    partnerAction: 'identifyUser',
    mapping: defaultValues(identifyUser.fields),
    type: 'automatic'
  },
  {
    name: 'Screen View',
    subscribe: 'type = "screen"',
    partnerAction: 'screenView',
    mapping: defaultValues(screenView.fields),
    type: 'automatic'
  },
  {
    name: 'Group User',
    subscribe: 'type = "group"',
    partnerAction: 'groupUser',
    mapping: defaultValues(groupUser.fields),
    type: 'automatic'
  }
]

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
      },
      region: {
        label: 'Region',
        description: 'The data region for your account.',
        type: 'string',
        required: false,
        choices: [
          { label: 'US', value: 'us' },
          { label: 'EU', value: 'eu' },
          { label: 'APAC', value: 'apac' }
        ]
      }
    }
  },
  presets,
  actions: {
    trackEvent,
    identifyUser,
    groupUser,
    pageView,
    screenView
  }
}

export default destination
