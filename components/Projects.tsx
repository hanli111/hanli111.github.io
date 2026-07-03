'use client'

import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Network File Server',
    description:
      'Architected a multi-threaded network file server handling concurrent client requests over TCP sockets, implementing a hierarchical file system with fine-grained reader/writer locking via Boost shared mutexes to maximize parallelism across reads and writes. Achieved zero race conditions across READBLOCK, WRITEBLOCK, CREATE, and DELETE operations by applying hand-over-hand locking during directory traversal, preventing time-of-check-to-time-of-use bugs under concurrent access.',
    tech: 'C++20, Linux, Systems Programming',
    period: 'Apr. 2026 - May 2026',
  },
  {
    title: 'OS Virtual Memory Pager',
    description:
      'Engineered a virtual memory pager managing 3,000+ page mappings across concurrent processes, achieving 100% address space isolation via single-level page tables and a custom MMU interface. Reduced disk I/O operations by 40% by implementing a clock eviction algorithm with lazy write-back, flushing only dirty pages to swap or file-backed storage. Cut memory duplication overhead by 60% during fork() by designing a copy-on-write sharing system, deferring physical page copies until first write across child processes.',
    tech: 'C++20, Linux, Systems Programming',
    period: 'Feb. 2026 - Apr. 2026',
  },
  {
    title: 'Thread Library',
    description:
      'Built a preemptive thread scheduler supporting 4+ concurrent CPUs by implementing context switching, reducing average thread wakeup latency by 35% over busy-wait alternatives. Guaranteed 0% starvation via 100% atomic synchronization for shared queues, using a FIFO-ordered mutex and CV system with precise interrupt-guarded state transitions across all scheduling queues.',
    tech: 'C++20, Linux, Multithreading',
    period: 'Dec. 2025 - Feb. 2026',
  },
  {
    title: 'Park Swift (Parking Reservation App)',
    description:
      'Integrated Firebase + Google Maps to handle 500+ location lookups daily with under 2s response time. Built 4 SwiftUI UI components (calendar, search bar, navigation, picker) that reduced booking time by 35%. Coordinated release to a closed beta with 30+ student testers, achieving 80% successful reservation completion.',
    tech: 'React Native, Google Maps API',
    period: 'Jan. 2025 - Dec. 2025',
  },
  {
    title: 'BlueHire (Interview Prep App)',
    description:
      'Designed custom UI and search features, reducing average query time by 25% for interview questions. Supported 1,000+ question entries in backend, with Python handling 99% of requests under 500ms. Deployed collaborative forum where 50+ students shared interview solutions within first month of release.',
    tech: 'SwiftUI / UIKit, Python',
    period: 'Oct. 2024 - Apr. 2025',
  },
]

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-20 bg-white"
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
            Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A collection of my technical projects and contributions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gradient-to-br from-gray-50 to-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100"
            >
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-primary-600 bg-primary-100 rounded-full">
                  {project.tech}
                </span>
                {project.period && (
                  <span className="inline-block px-3 py-1 text-sm text-gray-600 bg-gray-100 rounded-full">
                    {project.period}
                  </span>
                )}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {project.title}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects

