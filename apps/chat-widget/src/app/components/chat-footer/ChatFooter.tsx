import React, { useState, useCallback } from 'react';
import { useChatWidgetContext } from '../../hooks/useChatWidgetContext';
import { useSendMessage } from '../../hooks/useSendMessage';
import { useConversations } from '../../hooks/useConversations';
import { useAudioRecorder } from '../../hooks/useAudioRecorder';
import { TextInput } from '../text-input/TextInput';
import { SendButton } from '../send-button/SendButton';
import { UploadButton } from '../upload-button/UploadButton';
import { AudioRecorderButton } from '../audio-recorder-button/AudioRecorderButton';
import { FileAttachmentPreview } from '../file-attachment-preview/FileAttachmentPreview';
import { RecordedAudioPreview } from '../recorded-audio-preview/RecordedAudioPreview';

export function ChatFooter() {
  const [text, setText] = useState('');
  const {
    state,
    setSelectedAttachments,
    removeSelectedAttachment,
    clearRecordedAudio,
  } = useChatWidgetContext();
  const { createConversation } = useConversations();
  const { sendMessage, sending } = useSendMessage();
  const {
    isRecording,
    startRecording,
    stopRecording,
    error: audioError,
  } = useAudioRecorder();

  const handleSend = useCallback(async () => {
    const trimmed = text.trim();
    const hasAttachments = state.selectedAttachments.length > 0;
    const hasAudio = !!state.recordedAudio;
    if (!trimmed && !hasAttachments && !hasAudio) return;

    try {
      let conversationId = state.activeConversation?.id;
      if (!conversationId) {
        const conv = await createConversation();
        conversationId = conv.id;
      }
      await sendMessage(trimmed, {
        conversationId,
        attachments: state.selectedAttachments.length ? state.selectedAttachments : undefined,
        audio: state.recordedAudio ?? undefined,
      });
      setText('');
    } catch (err) {
      console.error(err);
    }
  }, [
    text,
    state.selectedAttachments,
    state.recordedAudio,
    state.activeConversation,
    createConversation,
    sendMessage,
  ]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSend();
      }
    },
    [handleSend]
  );

  const allowAttachments = state.config.allowFileAttachments ?? true;
  const allowAudio = state.config.allowAudioMessages ?? true;

  return (
    <div className="shrink-0 border-t border-slate-200 bg-white rounded-b-2xl">
      <FileAttachmentPreview
        files={state.selectedAttachments}
        onRemove={removeSelectedAttachment}
      />
      {state.recordedAudio && (
        <RecordedAudioPreview
          blob={state.recordedAudio}
          onDiscard={() => {
            clearRecordedAudio();
          }}
          onSend={handleSend}
          sendDisabled={sending}
        />
      )}
      {isRecording && (
        <div className="px-3 py-2 border-t border-slate-100 flex items-center gap-2 bg-red-50">
          <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" aria-hidden />
          <span className="text-xs text-red-700 font-medium">Recording…</span>
        </div>
      )}
      <div className="flex items-end gap-2 p-3">
        {allowAttachments && (
          <UploadButton
            onSelectFiles={(files) =>
              setSelectedAttachments([...state.selectedAttachments, ...files])
            }
          />
        )}
        {allowAudio && (
          <AudioRecorderButton
            isRecording={isRecording}
            onStart={startRecording}
            onStop={stopRecording}
            disabled={sending}
          />
        )}
        <TextInput
          value={text}
          onChange={setText}
          onKeyDown={handleKeyDown}
          disabled={sending}
          className="flex-1 min-h-[40px] max-h-24"
        />
        <SendButton
          onClick={handleSend}
          disabled={
            sending ||
            (!text.trim() &&
              state.selectedAttachments.length === 0 &&
              !state.recordedAudio)
          }
          sending={sending}
        />
      </div>
      {audioError && (
        <p className="px-3 pb-2 text-xs text-red-500">{audioError}</p>
      )}
    </div>
  );
}
