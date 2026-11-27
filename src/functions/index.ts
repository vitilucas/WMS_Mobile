import { isDate, isNull } from '@hproinformatica/hpro-functions'

/* Constants */
const MIN_DATE = '0001-01-01 00:00:00.000'
const MAX_DATE = '9999-12-31 23:59:59.999'

interface DateObject {
	YYYY: string
	MM: string
	DD: string
}
interface DateObjectPartial extends Partial<DateObject> {}

interface TimeObject {
	hh: string
	mm: string
	ss: string
	mmm: string
}
interface TimeObjectPartial extends Partial<TimeObject> {}

interface DateTimeObject extends DateObject, TimeObject {}
interface DateTimeObjectPartial extends DateObjectPartial, TimeObjectPartial {}

type DateStringDD = `${string[2]}`
type DateStringMM = `${string[2]}`
type DateStringYYYY = `${string[4]}`
type DateStringDDMMYYYY = `${DateStringDD}/${DateStringMM}/${DateStringYYYY}`
type DateStringYYYYMMDD = `${DateStringYYYY}-${DateStringMM}-${DateStringDD}`
type DateString = DateStringDDMMYYYY | DateStringYYYYMMDD

type TimeStringHH = `${string[2]}`
type TimeStringMM = `${string[2]}`
type TimeStringSS = `${string[2]}`
type TimeStringMMM = `${string[3]}`
type TimeStringHHMM = `${TimeStringHH}:${TimeStringMM}`
type TimeStringHHMMSS = `${TimeStringHH}:${TimeStringMM}:${TimeStringSS}`
type TimeStringHHMMSSMMM =
	`${TimeStringHH}:${TimeStringMM}:${TimeStringSS}.${TimeStringMMM}`
type TimeString = TimeStringHHMM | TimeStringHHMMSS | TimeStringHHMMSSMMM

type DateTimeStringT = `${DateString}T${TimeString}`
type DateTimeStringTZ = `${DateString}T${TimeString}Z`
type DateTimeString =
	| DateTimeStringT
	| DateTimeStringTZ
	| `${DateString}, ${TimeString}`
	| `${DateString} ${TimeString}`
	| DateString
	| TimeString

/* Contants */
const regex0_12 = /(?:[0]?\d|1[0-2])/
const regex0_23 = /(?:[01]?\d|2[0-3])/
const regex0_31 = /(?:[0-2]?\d|3[01])/
const regex0_59 = /(?:[0-5]?\d)/
const regex0_999 = /(?:\d{1,3})/
const regex0000_9999 = /(?:\d{4})/
const regexSHD = /(?:\/|-|\.)/
const regexSep = /(?:T|, ?| )/

const regexTimeHH = new RegExp(`(?<hh>${regex0_23.source})`) // Hour 0-23
const regexTimeMM = new RegExp(`(?<mm>${regex0_59.source})`) // Minute 0-59
const regexTimeSS = new RegExp(`(?<ss>${regex0_59.source})`) // Second 0-59
const regexTimeMMM = new RegExp(`(?<mmm>${regex0_999.source})`) // Millisecond 0-999
const regexTimeHHMM = new RegExp(
	`(?:${regexTimeHH.source}:${regexTimeMM.source})`,
) // Hour:Minute
const regexTimeHHMMSS = new RegExp(
	`(?:${regexTimeHHMM.source}:${regexTimeSS.source})`,
) // Hour:Minute:Second
const regexTimeHHMMSSMMM = new RegExp(
	`(?:${regexTimeHHMMSS.source}.${regexTimeMMM.source})`,
) // Hour:Minute:Second.Millisecond
// const regexTime = new RegExp(`(?:${regexTimeHHMMSSMMM.source}|${regexTimeHHMMSS.source}|${regexTimeHHMM.source}|${regexTimeHH.source})`) // Time

const regexDateDD = new RegExp(`(?<DD>${regex0_31.source})`) // Day 1-31
const regexDateMM = new RegExp(`(?<MM>${regex0_12.source})`) // Month 1-12
const regexDateYYYY = new RegExp(`(?<YYYY>${regex0000_9999.source})`) // Year 0000-9999
// const regexDateMMDD = new RegExp(`${regexDateMM.source}${regexSHD.source}${regexDateDD.source}`) // Validar MM/DD
// const regexDateDDMM = new RegExp(`${regexDateMM.source}${regexSHD.source}${regexDateDD.source}`) // Validar DD/MM
const regexDateYYYYMMDD = new RegExp(
	`${regexDateYYYY.source}${regexSHD.source}${regexDateMM.source}${regexSHD.source}${regexDateDD.source}`,
)
const regexDateDDMMYYYY = new RegExp(
	`${regexDateDD.source}${regexSHD.source}${regexDateMM.source}${regexSHD.source}${regexDateYYYY.source}`,
)
// const regexDate = new RegExp(`(?:${regexDateYYYYMMDD.source})|(${regexDateDDMMYYYY.source})`)

const regexDateTimeDDMMYYYYHHMMSSMMM = new RegExp(
	`(?:${regexDateDDMMYYYY.source}${regexSep.source}${regexTimeHHMMSSMMM.source})`,
) // DateTime
const regexDateTimeYYYYMMDDHHMMSSMMM = new RegExp(
	`(?:${regexDateYYYYMMDD.source}${regexSep.source}${regexTimeHHMMSSMMM.source})`,
) // DateTime

// const regexYearLeap = new RegExp(/(?:(?:(?:1[6-9]|[2-9]\d)?(?:0[48]|[2468][048]|[13579][26])|(?:16|[2468][048]|[3579][26])00))/)

// const regexValidDateDDMMYYYY = /^(?:(?:31(\/|-|\.)(?:0?[13578]|1[02]))\1|(?:(?:29|30)(\/|-|\.)(?:0?[13-9]|1[0-2])\2))(?:(?:1[6-9]|[2-9]\d)?\d{2})$|^(?:29(\/|-|\.)0?2\3(?:(?:(?:1[6-9]|[2-9]\d)?(?:0[48]|[2468][048]|[13579][26])|(?:(?:16|[2468][048]|[3579][26])00))))$|^(?:0?[1-9]|1\d|2[0-8])(\/|-|\.)(?:(?:0?[1-9])|(?:1[0-2]))\4(?:(?:1[6-9]|[2-9]\d)?\d{2})$/

/**
 * Convert a DateTimeString or Date to Date
 * @example
 * toDate('2023-12-31 01:23:45.678') // Date('2023-12-31T01:23:45.678Z')
 * toDate('2023-12-32 01:23:45.678') // Error('Invalid date format')
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function toDateTime(value: DateTimeString | Date): Date {
	const datetime = toDateTimeObject(value)

	let aux = datetime.YYYY
	aux = aux ? `${aux}-${datetime.MM}` : aux
	aux = aux ? `${aux}-${datetime.DD}` : aux
	aux = aux ? `${aux}T${datetime.hh}` : aux
	aux = aux ? `${aux}:${datetime.mm}` : aux
	aux = aux ? `${aux}:${datetime.ss}` : aux
	aux = aux ? `${aux}.${datetime.mmm}` : aux
	return new Date(`${aux}Z`)
}

/**
 * Convert a DateTimeString or Date to DateTimeObject
 * @example
 * toDateTimeObject('2023-12-31 01:23:45.678') // { YYYY: '2023', MM: '12', DD: '31', hh: '01', mm: '23', ss: '45', mmm: '678' }
 * toDateTimeObject('2023-12-32 01:23:45.678') // Error('Invalid format')
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function toDateTimeObject(value: DateTimeString | Date): DateTimeObject {
	if (isDate(value))
		return {
			YYYY: value.getFullYear().toString(),
			MM: (value.getMonth() + 1).toString(),
			DD: value.getDate().toString(),
			hh: value.getHours().toString(),
			mm: value.getMinutes().toString(),
			ss: value.getSeconds().toString(),
			mmm: value.getMilliseconds().toString(),
		}

	const regexs = [
		regexDateTimeYYYYMMDDHHMMSSMMM,
		regexDateTimeDDMMYYYYHHMMSSMMM,
		regexDateYYYYMMDD,
		regexDateDDMMYYYY,
		regexTimeHHMMSSMMM,
		regexTimeHHMMSS,
	]

	let match: DateTimeObjectPartial | null = null
	for (const regex of regexs) {
		if (!regex.test(value)) continue

		match = value.match(regex)?.groups as DateTimeObjectPartial
		break
	}

	if (isNull(match)) throw new Error('Invalid datetime format')

	return {
		YYYY: match.YYYY ?? '0000',
		MM: match.MM ?? '00',
		DD: match.DD ?? '00',
		hh: match.hh ?? '00',
		mm: match.mm ?? '00',
		ss: match.ss ?? '00',
		mmm: match.mmm ?? '000',
	}
}

/**
 * Check if a StringDate is valid
 * @example
 * isValidDate('2021-01-01') // true
 * isValidDate('2021-01-32') // false
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function isValidDate(value: DateString): boolean {
	const orig = toDateTimeObject(value)
	const date = toDateTimeObject(toDateTime(value))

	return (
		true &&
		orig.YYYY === date.YYYY &&
		orig.MM === date.MM &&
		orig.DD === date.DD
	)
}

/**
 * Check if a StringTime is valid
 * @example
 * isValidTime('00:00:00') // true
 * isValidTime('00:00:60') // false
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function isValidTime(value: TimeString): boolean {
	const orig = toDateTimeObject(value)
	const date = toDateTimeObject(toDateTime(value))

	return (
		true &&
		orig.hh === date.hh &&
		orig.mm === date.mm &&
		orig.ss === date.ss &&
		orig.mmm === date.mmm
	)
}

/**
 * Check if a datetime is valid
 * @example
 * isValidDateTime('2021-01-01T00:00:00') // true
 * isValidDateTime('2021-01-32T00:00:00') // false
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function isValidDateTime(value: DateTimeString): boolean {
	const orig = toDateTimeObject(value)
	const date = toDateTimeObject(toDateTime(value))

	return (
		true &&
		orig.YYYY === date.YYYY &&
		orig.MM === date.MM &&
		orig.DD === date.DD &&
		orig.hh === date.hh &&
		orig.mm === date.mm &&
		orig.ss === date.ss &&
		orig.mmm === date.mmm
	)
}

/**
 * Format a date or time string to a pattern
 * @example
 * format('2021-01-01T00:00:00', 'DD/MM/YYYY hh:mm:ss') // 01/01/2021 00:00:00
 * format('01/01/2021 00:00:00', 'YYYY-MM-DDThh:mm:ss') // 2021-01-01T00:00:00
 * format('01/01/2021 00:00:00', 'YYYY-MM-DD') // 2021-01-01
 * format('01/01/2021 00:00:00', 'hh:mm:ss') // 00:00:00
 * format('01/01/2021 00:00:00', 'hh:mm') // 00:00
 * @author GeisonJr
 * @version 1.0.0
 * @since 1.0.0
 */
export function formatDateTime(
	value: DateTimeString | Date,
	pattern: string,
): string {
	const date = toDateTimeObject(value)

	return pattern
		.replace(/YYYY/g, date.YYYY)
		.replace(/MM/g, date.MM)
		.replace(/DD/g, date.DD)
		.replace(/hh/g, date.hh)
		.replace(/mm/g, date.mm)
		.replace(/ss/g, date.ss)
		.replace(/mmm/g, date.mmm) as string
}

/*
export function isInOfDate(
	ini: DateTimeString | Date = MIN_DATE,
	end: DateTimeString | Date = MAX_DATE,
	ref: DateTimeString | Date = new Date(),
): boolean {
	const _ref = toDateTime(ref)
	if (_ref < toDateTime(ini)) return false
	else if (_ref > toDateTime(end)) return false
	return true
}

export function isOutOfDate(
	ini?: DateTimeString | Date,
	end?: DateTimeString | Date,
	ref?: DateTimeString | Date,
): boolean {
	return !isInOfDate(ini, end, ref)
}
*/

export function toNumber(value: string): number {
	if (!value) return 0
	return parseFloat(
		value
			.replace('.', '')
			.replace(',', '.')
			.replace(/[^0-9.]/g, '')
			.padStart(1, '0'),
	)
}
