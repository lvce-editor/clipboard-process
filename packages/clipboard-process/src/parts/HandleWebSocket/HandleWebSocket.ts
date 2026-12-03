import * as Assert from '../Assert/Assert.ts'
import * as IpcChild from '../IpcChild/IpcChild.ts'
import * as IpcChildType from '../IpcChildType/IpcChildType.ts'

export const handleWebSocket = async (handle: unknown, request: unknown): Promise<void> => {
  Assert.object(handle)
  Assert.object(request)
  await IpcChild.listen({
    handle,
    method: IpcChildType.WebSocket,
    request,
  })
}
