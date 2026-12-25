import { Boxes, Database, Eye, Thermometer } from 'lucide-react'
import CaseStudy, { CaseSection, Flow } from '../components/CaseStudy'

export default function CaseStudyARWorkbench() {
  return (
    <CaseStudy
      tags={['Vuforia', 'IoT', 'Firebase', 'Unity', 'AR']}
      title="AR Workbench"
      intro="Live sensor readings shown in AR. A Unity app reads temperature, humidity and water level from Firebase and puts them in front of you."
      facts={[
        { icon: Thermometer, label: 'Readings', value: '3 sensors' },
        { icon: Database, label: 'Data', value: 'Firebase' },
        { icon: Eye, label: 'AR', value: 'Vuforia' },
        { icon: Boxes, label: 'Built in', value: 'Unity' },
      ]}
      github="https://github.com/vivenkumarXR/ARWorkbench"
    >
      <CaseSection title="The idea">
        <p>
          Sensor values usually sit on a separate screen. This project shows them in AR instead, so you can look at the
          thing you are measuring and see its numbers at the same time.
        </p>
      </CaseSection>

      <CaseSection title="How it works">
        <Flow
          steps={[
            'Temperature, humidity and water level',
            'Firebase Realtime Database',
            'Unity app, updated each time a value changes',
            'Numbers shown as text in AR',
            'A 3D block that rises and falls with the water level',
          ]}
        />
        <p>
          The app listens to Firebase rather than asking for new values again and again, so a change in a reading shows
          up on its own.
        </p>
      </CaseSection>

      <CaseSection title="Credit">
        <p>The script that scales the water block is by Ritesh Kanjee, from his AR Thirsty Plant project.</p>
      </CaseSection>
    </CaseStudy>
  )
}
