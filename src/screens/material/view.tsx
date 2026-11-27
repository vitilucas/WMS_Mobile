import { HMAT } from '@/@types'
import { Camera, Icon, SearchIconContainer, SearchSearchbar, Text, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import { Container, EmptyList, InputRef, Search, Separator, useTheme } from '@hproinformatica/hpro-components'
import type { BarcodeScanningResult } from 'expo-camera'
import type { MutableRefObject } from 'react'
import { Fragment } from 'react'
import type { GestureResponderEvent } from 'react-native'
import { FlatList, RefreshControl } from 'react-native'
import { styles } from './styles'
import type { CalcFields, CalcFilters } from './types'
import { Filter } from './types'

type MaterialViewProps = {
  title: string
  filter: CalcFilters
  scanner: Filter | null
  data: CalcFields[]
  refsFilter: MutableRefObject<Record<Filter, InputRef | null>>
  onProcess: () => void
  onChangeScanner: (field: Filter) => void
  onClearFilter: (field: Filter) => void
  onChangeFilter: (field: Filter, text: string) => void
  onScanFilter: (field: Filter, result: BarcodeScanningResult | string) => void
  onRequestFilter: (field: Filter) => HMAT[] | null | Promise<HMAT[] | null>
  onSelectFilter: (field: Filter, item: HMAT) => void
  onValidFilter: (field: Filter, value: string) => void
  onPressMenu: (event: GestureResponderEvent) => void
}

export default function MaterialView({
  title,
  filter,
  scanner,
  data,
  refsFilter,
  onChangeFilter,
  onChangeScanner,
  onClearFilter,
  onScanFilter,
  onRequestFilter,
  onSelectFilter,
  onValidFilter,
  onPressMenu,
  onProcess
}: MaterialViewProps) {

  /* Contexts */
  const loading = useLoading()
  const theme = useTheme()

  const activeScanner = {
    [Filter.MAT]: scanner === Filter.MAT
  }

  return (
    <Fragment>
      <Container
        title={'Consulta por material'}
        icon={
          <Icon
            color={theme.value.primaryText}
            name={'menu'}
            size={30}
            onPress={onPressMenu}
          />
        }
      >
        <View style={{ backgroundColor: theme.value.foreground, elevation: 4 }}>
          <View style={styles.searchbar}>
            <Search
              placeholder={'Material'}
              ref={(input) => {
                if (input) {
                  refsFilter.current[Filter.MAT] = input
                }
              }}
              value={filter.matdes}
              onChangeText={(text) => onChangeFilter(Filter.MAT, text)}
              onClear={() => onClearFilter(Filter.MAT)}
              onRequest={() => onRequestFilter(Filter.MAT)}
              onSelect={(item) => onSelectFilter(Filter.MAT, item)}
              onValid={(value) => onValidFilter(Filter.MAT, value)}
              EmptyList={(props) => (
                <EmptyList
                  {...props}
                  title={'Nenhum material encontrado'}
                  message={'Não foi possível encontrar nenhum material.'}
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
              IconInput={({ stage, onPress }) => (
                <Fragment>
                  <Icon
                    color={theme.value.primary}
                    name={stage === 'clear' ? 'close' : 'magnify'}
                    size={30}
                    onPress={onPress}
                    style={{ paddingRight: 10 }}
                  />
                  <Icon
                    color={theme.value.primary}
                    name={'barcode-scan'}
                    onPress={() => onChangeScanner(Filter.MAT)}
                    size={30}
                  />
                </Fragment>
              )}
              Searchbar={(props) =>
                SearchSearchbar({
                  ...props,
                  color: theme.value.primary,
                })
              }
            />
            <Camera
              visible={activeScanner[Filter.MAT]}
              onBarcodeScanned={(result) => onScanFilter(Filter.MAT, result)}
            />
          </View>
          <Separator />
          <View style={styles.materialContainer}>
            <Text style={{ fontWeight: 'bold', fontSize: 20 }}>
              {title}
            </Text>
          </View>
        </View>
        <FlatList
          data={data}
          keyExtractor={(item) => `${item.emp}.${item.num}.${item.ite}.${item.seq}`}
          refreshControl={
            <RefreshControl
              colors={[theme.value.primaryText]}
              progressBackgroundColor={theme.value.primary}
              refreshing={loading.value}
              onRefresh={onProcess}
            />
          }
          renderItem={({ item }) => (
            <Fragment>
              <View>
                <View style={styles.item}>
                  <Text
                    style={{
                      ...styles.titleBold,
                      color: theme.value.foregroundText,
                    }}
                  >
                    <Text
                      style={{
                        ...styles.title,
                        color: theme.value.foregroundText,
                      }}
                    >
                      {`${item._loa}`}
                    </Text>
                  </Text>
                  {!!item.lotfis && (
                    <Fragment>
                      <Text
                        style={{
                          ...styles.titleBold,
                          color: theme.value.foregroundText,
                        }}
                      >
                        {'Lote.: '}
                        <Text
                          style={{
                            ...styles.title,
                            color: theme.value.foregroundText,
                          }}
                        >
                          {`${item.lotfis}`}
                        </Text>
                      </Text>
                    </Fragment>
                  )}
                  <Text
                    style={{
                      ...styles.titleBold,
                      color: theme.value.foregroundText,
                    }}
                  >
                    {'Saldo: '}
                    <Text
                      style={{
                        ...styles.title,
                        color: theme.value.foregroundText,
                      }}
                    >
                      {`${item._sal}`}
                    </Text>
                  </Text>
                </View>
              </View>
            </Fragment>
          )}
          ItemSeparatorComponent={() => (
            <Fragment>
              <Separator />
            </Fragment>
          )}
          ListEmptyComponent={
            <EmptyList
              title={'Nenhum registro encontrado'}
              message={'Atualize a tela ou tente novamente mais tarde'}
            />
          }
        />
      </Container>
    </Fragment>
  )
}
