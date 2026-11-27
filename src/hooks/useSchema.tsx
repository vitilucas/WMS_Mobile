import Colors from '@/constants/color'
import { FlowSchema } from '@/constants/flow'
import { useFlow } from '@/contexts/flow'

export function useSchema() {
  // const scheme = useColorScheme() ?? 'light'
  const flow = useFlow()
  const schema = flow.get('schema', FlowSchema.Ph2)

  return {
    schema,
    colors: Colors[schema],
  }
}
