import { useCallback } from 'react';
import { useChatWidgetContext } from './useChatWidgetContext';
import * as messagesService from '../services/messages.service';
import * as aiChatService from '../services/ai-chat.service';
import type { Message } from '../types/message';
import type { AttachmentMetadata, AudioMetadata } from '../types/message';
import { generateId } from '../utils/file';

export function useSendMessage() {
  const {
    state,
    addMessage,
    setSending,
    clearSelectedAttachments,
    clearRecordedAudio,
    handleIncomingAssistantMessage,
  } = useChatWidgetContext();

  const sendMessage = useCallback(
    async (
      text: string,
      options?: {
        attachments?: File[];
        audio?: Blob;
        conversationId?: string;
      }
    ): Promise<{ userMessage: Message; assistantMessage?: Message } | null> => {
      const conversationId =
        options?.conversationId ?? state.activeConversation?.id;
      if (!conversationId) return null;

      const attachmentsMeta: AttachmentMetadata[] = (options?.attachments ?? state.selectedAttachments).map(
        (f) => ({
          id: generateId(),
          name: f.name,
          type: f.type,
          size: f.size,
        })
      );
      const audioMeta: AudioMetadata | undefined = options?.audio
        ? {
            id: generateId(),
            mimeType: options.audio.type,
          }
        : state.recordedAudio
          ? {
              id: generateId(),
              mimeType: state.recordedAudio.type,
            }
          : undefined;

      const payload = {
        text: text.trim() || '(attachment)',
        attachments: attachmentsMeta.length ? attachmentsMeta : undefined,
        audio: audioMeta,
        tenantId: state.config.tenantId,
        secretId: state.config.secretId,
      };

      setSending(true);
      try {
        const userMsg = await messagesService.sendConversationMessage(
          conversationId,
          payload
        );
        addMessage(userMsg);
        clearSelectedAttachments();
        clearRecordedAudio();

        const assistantMsg = await aiChatService.sendAiChat({
          conversationId,
          message: text.trim() || '(attachment)',
          attachments: payload.attachments,
          audio: payload.audio,
          tenantId: payload.tenantId,
          secretId: payload.secretId,
        });
        addMessage(assistantMsg);
        handleIncomingAssistantMessage(assistantMsg);
        return { userMessage: userMsg, assistantMessage: assistantMsg };
      } catch (err) {
        console.error('Send message failed', err);
        throw err;
      } finally {
        setSending(false);
      }
    },
    [
      state.activeConversation?.id,
      state.selectedAttachments,
      state.recordedAudio,
      state.config.tenantId,
      state.config.secretId,
      addMessage,
      setSending,
      clearSelectedAttachments,
      clearRecordedAudio,
      handleIncomingAssistantMessage,
    ]
  );

  return {
    sendMessage,
    sending: state.sending,
  };
}