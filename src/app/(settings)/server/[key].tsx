import { Icon, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useServer } from '@/contexts/server'
import type { InputRef } from '@hproinformatica/hpro-components'
import {
	Container,
	Input,
	alert,
	useTheme,
} from '@hproinformatica/hpro-components'
import { useGlobalSearchParams, useRouter } from 'expo-router'
import { Fragment, useEffect, useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import { styles } from './styles'
import type { Data } from './types'

export default function SettingsServer() {
	/* Router */
	const params = useGlobalSearchParams()

	/* Contexts */
	const loading = useLoading()
	const router = useRouter()
	const server = useServer()
	const theme = useTheme()

	/* References */
	const refAddress = useRef<InputRef>(null)

	/* States */
	const [data, setData] = useState<Data>({
		address: '',
		port: '',
	})

	const parent = String(params.key ?? '')

	/* Effects */
	useEffect(() => {
		onProcess()
	}, [])

	async function onProcess() {
		const _server = await server.load()
		setData({
			address: _server?.address ?? '',
			port: _server?.port ?? '',
		})
	}

	async function onSave() {
		if (!data.address) {
			alert({
				title: 'Campo obrigatório!',
				message: 'O endereço do servidor deve ser informado.',
			})
			refAddress.current?.focus()
			return
		}

		loading.setValue(true)
		try {
			await server.save({
				address: data.address,
				port: data.port,
			})

			alert({
				title: 'Sucesso!',
				message: 'As configurações do servidor foram salvas com sucesso.',
			})

			if (parent === 'back') return router.back()
			return router.replace('/')
		} finally {
			loading.setValue(false)
		}
	}

	return (
		<Fragment>
			<Container
				icon={
					parent === 'back' && (
						<Fragment>
							<Icon
								color={theme.value.primaryText}
								name={'chevron-left'}
								size={30}
								onPress={() => router.back()}
							/>
						</Fragment>
					)
				}
				title={'Servidor'}
				actions={[
					<Icon
						color={theme.value.primaryText}
						name={'content-save'}
						size={30}
						onPress={onSave}
					/>,
				]}
			>
				<ScrollView automaticallyAdjustKeyboardInsets>
					<View style={styles.container}>
						<Input
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									address: value,
								}))
							}}
							placeholder={'Endereço do Servidor'}
							ref={refAddress}
							value={data.address}
						/>
						<Input
							keyboardType={'numeric'}
							onChangeText={(value) => {
								setData((prev) => ({
									...prev,
									port: value,
								}))
							}}
							placeholder={'Porta'}
							value={data.port}
						/>
					</View>
				</ScrollView>
			</Container>
		</Fragment>
	)
}
