import { Camera, Icon, Text, View } from '@/components'
import { useLoading } from '@/contexts/loading'
import type { InputRef } from '@hproinformatica/hpro-components'
import { Container, EmptyList, Input, Separator, useTheme } from '@hproinformatica/hpro-components'
import type { BarcodeScanningResult } from 'expo-camera'
import type { MutableRefObject } from 'react'
import { Fragment } from 'react'
import type { GestureResponderEvent } from 'react-native'
import { FlatList, RefreshControl } from 'react-native'
import { styles } from './styles'
import type { CalcFields, CalcFilters } from './types'
import { Filter } from './types'

type PositionViewProps = {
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
  onPressMenu: (event: GestureResponderEvent) => void
}

export default function PositionView({
  title,
  filter,
  scanner,
  data,
  refsFilter,
  onChangeFilter,
  onChangeScanner,
  onClearFilter,
  onScanFilter,
  onPressMenu,
  onProcess
}: PositionViewProps) {

  /* Contexts */
  const loading = useLoading()
  const theme = useTheme()

  const activeScanner = {
    [Filter.LOA]: scanner === Filter.LOA
  }

  return (
    <Fragment>
      <Container
        title={'Consulta por posição'}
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
            <Input
              placeholder={'Posição'}
              ref={(input) => {
                if (input) {
                  refsFilter.current[Filter.LOA] = input
                }
              }}
              value={filter.loabar}
              onChangeText={(text) => onChangeFilter(Filter.LOA, text)}
              onEndEditing={(event) => onScanFilter(Filter.LOA, event.nativeEvent.text)}
            >
              {!!filter.loabar && (
                <Fragment>
                  <Icon
                    color={theme.value.primary}
                    name={'close'}
                    onPress={() => onClearFilter(Filter.LOA)}
                    size={30}
                  />
                </Fragment>
              )}
              <View style={{ width: 10 }} />
              <Icon
                color={theme.value.primary}
                name={'barcode-scan'}
                onPress={() => onChangeScanner(Filter.LOA)}
                size={30}
              />
            </Input>
            <Camera
              visible={activeScanner[Filter.LOA]}
              onBarcodeScanned={(result) => onScanFilter(Filter.LOA, result)}
            />
          </View>
          <Separator />
          <View style={styles.positionContainer}>
            <Text style={{ fontWeight: 'bold', fontSize: 24 }}>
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
                      {`${item._mat}`}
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
                  {!!item.vol && (
                    <Fragment>
                      <Text
                        style={{
                          ...styles.titleBold,
                          color: theme.value.foregroundText,
                        }}
                      >
                        {'Volumes: '}
                        <Text
                          style={{
                            ...styles.title,
                            color: theme.value.foregroundText,
                          }}
                        >
                          {`${item.vol}`}
                        </Text>
                      </Text>
                    </Fragment>
                  )}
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
