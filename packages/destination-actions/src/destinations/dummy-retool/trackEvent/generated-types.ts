// Generated file. DO NOT MODIFY IT BY HAND.

export interface Payload {
  /**
   * The name of the event to track.
   */
  event_name: string
  /**
   * The unique identifier for the user.
   */
  user_id: string
  /**
   * Additional properties to send with the event.
   */
  properties?: {
    [k: string]: unknown
  }
  /**
   * ISO 8601 timestamp of when the event occurred.
   */
  timestamp?: string
  /**
   * The IP address of the user at the time of the event.
   */
  context_ip?: string
}
