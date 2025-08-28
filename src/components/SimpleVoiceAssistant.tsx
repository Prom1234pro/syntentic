import {
  useVoiceAssistant,
  BarVisualizer,
  VoiceAssistantControlBar,
  useTrackTranscription,
  useLocalParticipant,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useEffect, useState } from "react";
import "./SimpleVoiceAssistant.css";

// Type for each transcription message
interface TranscriptionMessage {
  id?: string;
  text: string;
  type: "agent" | "user";
  firstReceivedTime: number;
}

// Props for the Message component
interface MessageProps {
  type: "agent" | "user";
  text: string;
}

const Message: React.FC<MessageProps> = ({ type, text }) => {
  return (
    <div className="message">
      <strong className={`message-${type}`}>
        {type === "agent" ? "Agent: " : "You: "}
      </strong>
      <span className="message-text">{text}</span>
    </div>
  );
};

const SimpleVoiceAssistant: React.FC = () => {
  const { state, audioTrack, agentTranscriptions } = useVoiceAssistant();
  const localParticipant = useLocalParticipant();
  
  const { segments: userTranscriptions } = useTrackTranscription({
    publication: localParticipant.microphoneTrack ?? undefined,
    source: Track.Source.Microphone,
    participant: localParticipant.localParticipant,
  });

  const [messages, setMessages] = useState<TranscriptionMessage[]>([]);

  useEffect(() => {
    const allMessages: TranscriptionMessage[] = [
      ...(agentTranscriptions?.map((t) => ({
        id: t.id,
        text: t.text,
        firstReceivedTime: t.firstReceivedTime,
        type: "agent" as const,
      })) ?? []),
      ...(userTranscriptions?.map((t) => ({
        id: t.id,
        text: t.text,
        firstReceivedTime: t.firstReceivedTime,
        type: "user" as const,
      })) ?? []),
    ].sort((a, b) => a.firstReceivedTime - b.firstReceivedTime);

    setMessages(allMessages);
  }, [agentTranscriptions, userTranscriptions]);

  return (
    <div className="voice-assistant-container">
      <div className="visualizer-container">
        <BarVisualizer state={state} barCount={7} trackRef={audioTrack} />
      </div>
      <div className="control-section">
        <VoiceAssistantControlBar />
        <div className="conversation">
          {messages.map((msg, index) => (
            <Message key={msg.id || index.toString()} type={msg.type} text={msg.text} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SimpleVoiceAssistant;
