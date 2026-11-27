import { Icon, Text, View } from '@/components'
import { Container, Separator, useTheme } from '@hproinformatica/hpro-components'
import * as Application from 'expo-application'
import * as Device from 'expo-device'
import { useRouter } from 'expo-router'
import { Fragment } from 'react'
import { ScrollView } from 'react-native'
import { styles } from './styles'

export default function SettingsSystem() {
	/* Contexts */
	const router = useRouter()
	const theme = useTheme()

	return (
		<Fragment>
			<Container
				title={'Sobre o dispositivo'}
				icon={
					<Icon
						color={theme.value.primaryText}
						name={'chevron-left'}
						size={30}
						onPress={() => {
							router.back()
						}}
					/>
				}
			>
				<ScrollView>
					<View style={styles.item}>
						<Text style={styles.title}>{'Nome do dispositivo'}</Text>
						<Text style={styles.detail}>{`${Device.deviceName}`}</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Marca'}</Text>
						<Text style={styles.detail}>{`${Device.brand}`}</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Modelo'}</Text>
						<Text style={styles.detail}>{`${Device.modelName}`}</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Sistema operacional'}</Text>
						<Text style={styles.detail}>
							{`${Device.osName} (${Device.osVersion})`}
						</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Dispositivo físico'}</Text>
						<Text style={styles.detail}>
							{`${Device?.isDevice ? 'Sim' : 'Não'}`}
						</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Fabricante'}</Text>
						<Text style={styles.detail}>{`${Device.brand}`}</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Arquitetura do processador'}</Text>
						<Text style={styles.detail}>
							{`${Device.supportedCpuArchitectures}`}
						</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Memória disponível'}</Text>
						<Text style={styles.detail}>
							{`${(Device.totalMemory ?? 0) / 1024 / 1024} MB`}
						</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Nome do pacote'}</Text>
						<Text style={styles.detail}>
							{`${Application.applicationName}`}
						</Text>
					</View>
					<Separator />
					<View style={styles.item}>
						<Text style={styles.title}>{'Versão'}</Text>
						<Text style={styles.detail}>
							{`${Application.nativeApplicationVersion}`}
						</Text>
					</View>
				</ScrollView>
			</Container>
		</Fragment>
	)
}
