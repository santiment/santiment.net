import { getCookie, setCookie } from 'san-webkit-next/utils'

export const SOURCE = 'xmas_2026_popup'

const COOKIE_KEY = '_SN_XMAS26'
const CAMPAIGN_END = new Date('2026-12-24T00:00:00Z')

export const saveXmasPopupClosed = () => setCookie(COOKIE_KEY, '+')

export const checkXmasPopupHidden = () =>
  Boolean(getCookie(COOKIE_KEY)) || Date.now() >= CAMPAIGN_END.getTime()
