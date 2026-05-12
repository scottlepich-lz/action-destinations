// Generated file. DO NOT MODIFY IT BY HAND.

export interface Payload {
  /**
   * Unique identifier for the user.
   */
  user_id: string
  /**
   * The user email address.
   */
  email?: string
  /**
   * Key-value pairs of user traits to set.
   */
  traits?: {
    [k: string]: unknown
  }
  /**
   * Anonymous identifier for the user before they are identified.
   */
  anonymous_id?: string
  /**
   * ISO 8601 timestamp of when the user was first seen.
   */
  created_at?: string
}
