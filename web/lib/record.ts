import record from '@/data/record.json'
import { checkRecord } from './record-check'

/** Everything in data/record.json, once it has passed the checks. */
export const checked = checkRecord(record)
