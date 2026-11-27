import { HDEP } from '@/@types'
import { Icon, SearchIconContainer, SearchIconInput, SearchSearchbar, Text, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import { useProfile } from '@/contexts/profile'
import { useUser } from '@/contexts/user'
import { onRequestDep, onValidDep } from '@/functions/search/deposit'
import type { InputRef } from '@hproinformatica/hpro-components'
import { Container, EmptyList, Search, alert, useTheme } from '@hproinformatica/hpro-components'
import { useGlobalSearchParams, useRouter } from 'expo-router'
import { Fragment, useEffect, useRef, useState } from 'react'
import { ScrollView } from 'react-native'
import { onCalcFields } from './events'
import { styles } from './styles'
import type { CalcFields } from './types'

export default function SettingsProfile() {
	/* Router */
	const params = useGlobalSearchParams()

	/* Contexts */
	const loading = useLoading()
	const profile = useProfile()
	const router = useRouter()
	const theme = useTheme()
	const user = useUser()

	/* References */
	const refDep = useRef<InputRef>(null)

	/* States */
	const [data, setData] = useState<CalcFields>(
		onCalcFields({
			dep: 0,
			depdes: '',
		}),
	)

	const parent = String(params.key ?? '')

	/* Effects */
	useEffect(() => {
		onProcess()
	}, [])

	async function onProcess() {
		const _profile = await profile.load()
		setData(
			onCalcFields({
				dep: _profile?.dep ?? 0,
				depdes: _profile?.depdes ?? '',
			}),
		)
	}

	async function onSave() {
		if (!data.dep) {
			alert({
				title: 'Campo obrigatório!',
				message: 'O campo depósito é obrigatório.',
			})
			refDep.current?.focus()
			return
		}

		loading.setValue(true)
		try {
			await profile.save({
				dep: data.dep,
				depdes: data.depdes,
			})

			alert({
				title: 'Sucesso!',
				message: 'As configurações do perfil foram salvas com sucesso.',
			})

			if (parent === 'back') return router.back()
			return router.replace('/')
		} finally {
			loading.setValue(false)
		}
	}

	async function handleSelectDep(item: HDEP) {
		loading.setValue(true)
		try {
			setData((prev) =>
				onCalcFields({ ...prev, dep: item.cod, depdes: item.des }),
			)
		} finally {
			loading.setValue(false)
		}
	}

	async function handleRequestDep() {
		loading.setValue(true)
		try {
			const _user = await user.load()
			if (_user) return await onRequestDep(_user)
			return []
		} finally {
			loading.setValue(false)
		}
	}

	async function handleValidDep(value: string) {
		loading.setValue(true)
		try {
			const _user = await user.load()
			if (_user) return await onValidDep(_user, value)
			return undefined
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
				title={'Perfil'}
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
						<Search
							placeholder={'Depósito'}
							value={data._dep}
							onChangeText={(text) => {
								setData((prev) => ({
									...prev,
									_dep: text,
								}))
							}}
							onClear={() => {
								setData((prev) =>
									onCalcFields({
										...prev,
										dep: 0,
										depdes: '',
									}),
								)
							}}
							onRequest={handleRequestDep}
							onSelect={handleSelectDep}
							onValid={handleValidDep}
							EmptyList={(props) => (
								<EmptyList
									{...props}
									title={'Nenhum depósito encontrado'}
									message={
										'Não foi possível encontrar nenhum depósito com os parâmetros informados.'
									}
								/>
							)}
							Item={({ item }) => (
								<View
									style={{
										paddingHorizontal: 10,
										paddingVertical: 20,
									}}
								>
									<Text
										style={{
											fontSize: 16,
											fontWeight: 'bold',
										}}
									>
										{`${item.cod} - ${item.des}`}
									</Text>
								</View>
							)}
							IconContainer={({ onPress }) =>
								SearchIconContainer({
									onPress,
									color: theme.value.primaryText,
								})
							}
							IconInput={({ stage, onPress }) =>
								SearchIconInput({
									stage,
									onPress,
									color: theme.value.primary,
								})
							}
							Searchbar={(props) =>
								SearchSearchbar({
									...props,
									color: theme.value.primary,
								})
							}
						/>
					</View>
				</ScrollView>
			</Container>
		</Fragment>
	)
}
