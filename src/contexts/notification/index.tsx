import { error, useColors } from '@hproinformatica/hpro-components'
import { isNull, isNullOrUndefined } from '@hproinformatica/hpro-functions'
import Constants from 'expo-constants'
import * as Device from 'expo-device'
import * as Notifications from 'expo-notifications'
import { createContext, useContext, useState } from 'react'
import { Platform } from 'react-native'
import type { ContextProps, Data, Notification, ProviderProps } from './types'

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldPlaySound: true,
		shouldSetBadge: true,
		shouldShowAlert: true,
	}),
})

/* Contexts */
export const Context = createContext({} as ContextProps)

/* Providers */
export default function({ children }: ProviderProps) {
	/* Contexts */
	const colors = useColors()

	/* States */
	const [data, setData] = useState<Data>(null)

	/* Functions */
	function check(value: Data = data): boolean {
		if (isNullOrUndefined(value)) return false

		if (!Boolean(value.device)) return false
		else if (!Boolean(value.expo)) return false

		return true
	}

	function get(key: keyof Notification): string {
		if (isNull(data))
			throw 'As configurações de notificação não foram carregadas corretamente.'

		return String(data[key])
	}

	async function load(): Promise<Data> {
		let value: Data = null
		try {
			if (isNullOrUndefined(Constants.expoConfig))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra?.eas))
				throw 'As configurações do Expo não foram definidas corretamente.'
			else if (isNullOrUndefined(Constants.expoConfig?.extra?.eas?.projectId))
				throw 'As configurações do Expo não foram definidas corretamente.'

			if (!Device.isDevice) {
				if (__DEV__)
					console.warn('Error: The device is not compatible with notifications')

				value = {
					device: Platform.OS + ' Simulator',
					expo: Platform.OS + ' Simulator',
				}
				return value
			}

			if (Platform.OS === 'android')
				Notifications.setNotificationChannelAsync('default', {
					name: 'default',
					importance: Notifications.AndroidImportance.MAX,
					vibrationPattern: [0, 250, 250, 250],
					// lightColor: colors.value.RED as string,
					showBadge: true,
				})

			const permission = await Notifications.getPermissionsAsync()
			if (!permission.granted) await Notifications.requestPermissionsAsync()

			const device = await Notifications.getDevicePushTokenAsync()
			const expo = await Notifications.getExpoPushTokenAsync({
				projectId: Constants.expoConfig?.extra?.eas?.projectId,
			})

			value = {
				device: device.data,
				expo: expo.data,
			}
		} catch (err) {
			error({
				title: 'Erro ao carregar as configurações de notificação',
				error: err,
			})
		} finally {
			setData(value)
			return value
		}
	}

	return (
		<Context.Provider value={{ check, data, get, load }}>
			{children}
		</Context.Provider>
	)
}

/* useContexts */
export function useNotification() {
	return useContext(Context)
}
