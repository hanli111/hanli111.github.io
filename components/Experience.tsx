'use client'

import { motion } from 'framer-motion'

const experiences = [
  {
    company: 'Isuzu',
    position: 'Software Engineer',
    period: 'Jan. 2026 - Present',
    location: 'Ann Arbor, MI',
    description: [
      'Built an AI-driven fleet optimization system improving delivery efficiency by 18% by designing modular Python services for data ingestion, simulation, and routing orchestration.',
      'Reduced routing failures by 25% in simulation by implementing constraint-aware planning logic for delivery windows, charging logistics, and vehicle limits.',
      'Extended battery range by 12% by modeling BEV energy consumption from speed profiles and elevation gain.',
      'Enabled real-time route adaptation, measured by successful mid-route replanning, by fusing live vehicle state, traffic, and weather inputs into an agent-based decision loop.',
    ],
  },
  {
    company: 'IBM',
    position: 'Software Engineer Intern',
    period: 'May. 2026 - Aug. 2026',
    location: 'Poughkeepsie, NY',
    description: [
      "Expanded QEMU's s390x functional coverage from 0 to 30+ automated tests across 7 subsystems, bringing IBM Z coverage in key areas closer to parity with other architectures in CI.",
      "Improved regression detection for s390x by integrating the new test suite into QEMU's Python/Meson-based CI pipeline, enabling issues to surface earlier before customer exposure.",
      'Validated 4 critical virtualization workflow categories on IBM Z LPAR and nested guest environments, covering CSS/DIAG instructions, CCW/PCI devices, hotplug operations, and passthrough storage I/O integrity.',
      'Established cross-architecture testing standards by aligning s390x tests with x86/aarch64 patterns, enabling a consistent framework across 2+ architectures and reducing maintenance overhead by 50%.',
    ],
  },
  {
    company: 'Sideline',
    position: 'Software Engineer Intern',
    period: 'May. 2025 - Aug. 2025',
    location: 'Chicago, IL',
    description: [
      'Developed the Post Boosting feature, resulting in a 20% increase in user engagement over a 3-month period.',
      'Built reusable iOS UI components (boost icons, animated overlays, modals), reducing boost-related development time and achieving UI load times under 250ms.',
      'Implemented key API endpoints for post boosting, ensuring API calls complete within 2 seconds and accelerating front-end development by 40%.',
      'Leveraged CI/CD pipelines, Git, and monitoring tools (Cocoa Sentry) to maintain service availability and ensure production readiness.',
    ],
  },
  {
    company: 'VOID Tech',
    position: 'Lead Software Engineer',
    period: 'Jan. 2025 - Dec. 2025',
    location: 'Ann Arbor, MI',
    description: [
      'Led a team of 5 engineers across sprints, triage of 18+ issues, and code-review standards that eliminated 5+ bugs.',
      'Architected a team-wide SwiftUI component library (3 components, 2 ScrollView screens), improving navigation completion rates by 25%.',
    ],
  },
]

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-20 bg-gradient-to-br from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            My professional journey in software engineering
          </p>
        </motion.div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {exp.company}
                  </h3>
                  <p className="text-xl text-primary-600 font-semibold mt-1">
                    {exp.position}
                  </p>
                  <p className="text-gray-500 mt-1">{exp.location}</p>
                </div>
                <p className="text-gray-600 font-medium mt-2 md:mt-0">
                  {exp.period}
                </p>
              </div>
              <ul className="space-y-3 mt-4">
                {exp.description.map((item, idx) => (
                  <li key={idx} className="text-gray-700 flex items-start">
                    <span className="text-primary-600 mr-2">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience

