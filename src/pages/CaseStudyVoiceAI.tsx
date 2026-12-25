import { Cpu, Mic, Server, Hand } from 'lucide-react'
import CaseStudy, { CaseSection, Flow } from '../components/CaseStudy'

export default function CaseStudyVoiceAI() {
  return (
    <CaseStudy
      tags={['Voice AI', 'Local LLM', 'Python', 'Web Speech API']}
      title="Real-Time Interruptible Voice AI Agent"
      intro="Talk to a local LLM and cut it off mid-sentence. It stops speaking, listens, and answers your new question."
      facts={[
        { icon: Cpu, label: 'Model', value: 'Llama 3, on Ollama' },
        { icon: Mic, label: 'Speech', value: 'Web Speech API' },
        { icon: Server, label: 'Backend', value: 'Python + Flask' },
        { icon: Hand, label: 'Interrupt', value: 'Any time' },
      ]}
      github="https://github.com/vivenkumarXR/Real-Time-Interruptible-Voice-AI-Agent"
      demo="https://youtu.be/K5RSe_p_f7A"
    >
      <CaseSection title="The problem">
        <p>
          Many voice assistants take turns. You speak, then you wait for the whole answer, even when it is going the
          wrong way. People don't talk like that. They cut in.
        </p>
      </CaseSection>

      <CaseSection title="How it works">
        <Flow
          steps={[
            'Microphone',
            'The browser turns speech into text',
            'Is the agent still talking? Cancel its voice',
            'Flask server',
            'Llama 3, through Ollama',
            'The browser reads the reply aloud',
          ]}
        />
        <p>
          The key is that the browser keeps listening while the agent talks. When a new phrase arrives, the page cancels
          the speech and sends the new phrase to the model. A log on the page shows each step, including the moment it
          was interrupted.
        </p>
        <p>
          Short commands such as "stop" or "quiet" are answered by the server straight away, without asking the model.
        </p>
      </CaseSection>

      <CaseSection title="Limits">
        <p>
          The model runs on your own computer, but speech recognition is the browser's, so it needs Chrome or Edge. Each
          question is sent on its own, so the agent doesn't remember earlier ones, and replies arrive whole rather than
          word by word.
        </p>
      </CaseSection>
    </CaseStudy>
  )
}
