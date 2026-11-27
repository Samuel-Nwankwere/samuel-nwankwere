// All six projects shown in the "Selected Work" section.
//
// Fields:
// - type:       'professional' | 'personal' | 'concept' (controls the label and filter)
// - image:      imported screenshot, or null if there is no screenshot yet
// - liveUrl:    live website link, or null to hide the "Visit live site" button
// - highlights: short bullet points (optional)
// - tags:       technologies used (leave empty if not known)

import leasehouzImg from '../assets/projects/leasehouz.webp'
import cgslImg from '../assets/projects/cgsl.webp'
import maisonAureleImg from '../assets/projects/maison-aurele.webp'
import aldermoorImg from '../assets/projects/aldermoor.webp'
import nestoraImg from '../assets/projects/nestora.webp'
import goalProImg from '../assets/projects/goalpro.png'

// Labels and filter names for each project type.
export const projectTypes = {
  professional: 'Professional Work',
  personal: 'Personal Project',
  concept: 'Concept Project',
}

export const projects = [
  {
    id: 'leasehouz',
    title: 'Leasehouz',
    type: 'professional',
    category: 'Real estate marketplace',
    description:
      'A real estate marketplace platform. I contribute to its ongoing development, working on the frontend, dashboards and product features.',
    highlights: [
      'Frontend development and interface improvements',
      'Dashboard development and improvements',
      'Implementation of product features',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: leasehouzImg,
    liveUrl: 'https://leasehouz.org',
  },
  {
    id: 'cgsl',
    title: 'CGSL — Center for Global Sustainability Law',
    type: 'professional',
    category: 'Organisation website',
    description:
      'The website for the Center for Global Sustainability Law. I rebuilt it with React and Vite, replacing the previous implementation.',
    highlights: [
      'Rebuilt the site with React and Vite',
      'Improved the interface and user experience',
      'Implemented website search functionality',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: cgslImg,
    liveUrl: 'https://cgsl.vercel.app',
  },
  {
    id: 'goalpro',
    title: 'GoalPro',
    type: 'personal',
    category: 'Productivity app',
    description:
      'A personal productivity and progress-tracking application that helps users manage goals, milestones, tasks and personal progress.',
    highlights: [
      'Goals, milestones and task management',
      'Explores streaks and achievements',
      'Explores student documentation features',
    ],
    tags: [],
    image: goalProImg,
    liveUrl: 'https://goal-pro.vercel.app',
    // Shown in the card preview while there is no screenshot.
    previewItems: ['Goals', 'Milestones', 'Tasks', 'Streaks', 'Achievements'],
  },
  {
    id: 'maison-aurele',
    title: 'Maison Aurèle',
    type: 'concept',
    category: 'E-commerce template',
    description:
      'A self-initiated e-commerce website template, built to explore product presentation and online store interfaces.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: maisonAureleImg,
    liveUrl: 'https://maison-aurele-snowy.vercel.app/',
  },
  {
    id: 'aldermoor',
    title: 'Aldermoor',
    type: 'concept',
    category: 'Corporate business template',
    description:
      'A self-initiated corporate website template, built to practise clear, professional layouts for business websites.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: aldermoorImg,
    liveUrl: 'https://aldermoor-business-template.vercel.app/',
  },
  {
    id: 'nestora',
    title: 'Nestora',
    type: 'concept',
    category: 'Real estate template',
    description:
      'A self-initiated real estate website template, built to explore property listings, search and browsing interfaces.',
    tags: ['React', 'Vite', 'Tailwind CSS'],
    image: nestoraImg,
    liveUrl: 'https://nestora-real-estate-one.vercel.app/',
  },
]
