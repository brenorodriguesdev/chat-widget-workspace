import { useChatWidgetContext } from './useChatWidgetContext';
import { useConversations } from './useConversations';
import { useMessages } from './useMessages';
import { useSendMessage } from './useSendMessage';
import { useReadStatus } from './useReadStatus';
import { useAudioRecorder } from './useAudioRecorder';

export function useChatWidget() {
  const context = useChatWidgetContext();
  const conversations = useConversations();
  const messages = useMessages();
  const sendMessage = useSendMessage();
  const readStatus = useReadStatus();
  const audioRecorder = useAudioRecorder();

  return {
    ...context,
    ...conversations,
    ...messages,
    ...sendMessage,
    ...readStatus,
    audioRecorder,
  };
}
