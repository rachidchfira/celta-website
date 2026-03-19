import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding CELTA Prep Course...')

  // Create course modules
  const modules = await Promise.all([
    prisma.courseModule.upsert({
      where: { id: 'module-1' },
      update: {
        title: 'CELTA Fundamentals',
        description: 'Understanding the CELTA course structure, assessment criteria, and what examiners look for.',
        order: 1,
      },
      create: {
        id: 'module-1',
        title: 'CELTA Fundamentals',
        description: 'Understanding the CELTA course structure, assessment criteria, and what examiners look for.',
        order: 1,
      }
    }),
    prisma.courseModule.upsert({
      where: { id: 'module-2' },
      update: {
        title: 'Lesson Planning Mastery',
        description: 'Learn to create effective lesson plans that meet CELTA standards.',
        order: 2,
      },
      create: {
        id: 'module-2',
        title: 'Lesson Planning Mastery',
        description: 'Learn to create effective lesson plans that meet CELTA standards.',
        order: 2,
      }
    }),
    prisma.courseModule.upsert({
      where: { id: 'module-3' },
      update: {
        title: 'Teaching Practice Essentials',
        description: 'Core teaching skills and classroom management techniques.',
        order: 3,
      },
      create: {
        id: 'module-3',
        title: 'Teaching Practice Essentials',
        description: 'Core teaching skills and classroom management techniques.',
        order: 3,
      }
    }),
    prisma.courseModule.upsert({
      where: { id: 'module-4' },
      update: {
        title: 'Written Assignments',
        description: 'Step-by-step guides for all four CELTA written assignments.',
        order: 4,
      },
      create: {
        id: 'module-4',
        title: 'Written Assignments',
        description: 'Step-by-step guides for all four CELTA written assignments.',
        order: 4,
      }
    }),
    prisma.courseModule.upsert({
      where: { id: 'module-5' },
      update: {
        title: 'Advanced Techniques',
        description: 'Advanced teaching techniques to achieve Pass B and Pass A grades.',
        order: 5,
      },
      create: {
        id: 'module-5',
        title: 'Advanced Techniques',
        description: 'Advanced teaching techniques to achieve Pass B and Pass A grades.',
        order: 5,
      }
    }),
    prisma.courseModule.upsert({
      where: { id: 'module-6' },
      update: {
        title: 'Final Preparation',
        description: 'Final review, practice, and confidence building before your CELTA.',
        order: 6,
      },
      create: {
        id: 'module-6',
        title: 'Final Preparation',
        description: 'Final review, practice, and confidence building before your CELTA.',
        order: 6,
      }
    }),
  ])

  console.log('✅ Created modules:', modules.map(m => m.title))

  // Module 1: CELTA Fundamentals
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-1-1' },
      update: {
        moduleId: 'module-1',
        title: 'What is CELTA?',
        description: 'Introduction to the CELTA qualification and why it matters for Moroccan teachers.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 15,
        order: 1,
      },
      create: {
        id: 'lesson-1-1',
        moduleId: 'module-1',
        title: 'What is CELTA?',
        description: 'Introduction to the CELTA qualification and why it matters for Moroccan teachers.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 15,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-1-2' },
      update: {
        moduleId: 'module-1',
        title: 'Understanding CELTA Assessment Criteria',
        description: 'Deep dive into the 5 assessment criteria and what examiners look for.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 25,
        order: 2,
      },
      create: {
        id: 'lesson-1-2',
        moduleId: 'module-1',
        title: 'Understanding CELTA Assessment Criteria',
        description: 'Deep dive into the 5 assessment criteria and what examiners look for.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 25,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-1-3' },
      update: {
        moduleId: 'module-1',
        title: 'The CELTA Grading System',
        description: 'Understanding Pass, Pass B, Pass A and what differentiates each grade.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 3,
      },
      create: {
        id: 'lesson-1-3',
        moduleId: 'module-1',
        title: 'The CELTA Grading System',
        description: 'Understanding Pass, Pass B, Pass A and what differentiates each grade.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 3,
      }
    }),
  ])

  // Module 2: Lesson Planning Mastery
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-2-1' },
      update: {
        moduleId: 'module-2',
        title: 'The CELTA Lesson Plan Template',
        description: 'Breaking down each section of the lesson plan and how to fill it effectively.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 30,
        order: 1,
      },
      create: {
        id: 'lesson-2-1',
        moduleId: 'module-2',
        title: 'The CELTA Lesson Plan Template',
        description: 'Breaking down each section of the lesson plan and how to fill it effectively.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 30,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-2-2' },
      update: {
        moduleId: 'module-2',
        title: 'Writing Effective Objectives',
        description: 'How to write SMART objectives that satisfy CELTA criteria.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 25,
        order: 2,
      },
      create: {
        id: 'lesson-2-2',
        moduleId: 'module-2',
        title: 'Writing Effective Objectives',
        description: 'How to write SMART objectives that satisfy CELTA criteria.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 25,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-2-3' },
      update: {
        moduleId: 'module-2',
        title: 'Staging Your Lesson',
        description: 'Understanding PPP, TTT, TBL and choosing the right framework.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      },
      create: {
        id: 'lesson-2-3',
        moduleId: 'module-2',
        title: 'Staging Your Lesson',
        description: 'Understanding PPP, TTT, TBL and choosing the right framework.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      }
    }),
  ])

  // Module 3: Teaching Practice Essentials
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-3-1' },
      update: {
        moduleId: 'module-3',
        title: 'Concept Checking Questions (CCQs)',
        description: 'The art of CCQs - how to check understanding without asking "Do you understand?"',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 1,
      },
      create: {
        id: 'lesson-3-1',
        moduleId: 'module-3',
        title: 'Concept Checking Questions (CCQs)',
        description: 'The art of CCQs - how to check understanding without asking "Do you understand?"',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-3-2' },
      update: {
        moduleId: 'module-3',
        title: 'Instruction Giving',
        description: 'How to give clear, concise instructions that students can follow.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 2,
      },
      create: {
        id: 'lesson-3-2',
        moduleId: 'module-3',
        title: 'Instruction Giving',
        description: 'How to give clear, concise instructions that students can follow.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-3-3' },
      update: {
        moduleId: 'module-3',
        title: 'Error Correction Techniques',
        description: 'When and how to correct errors - hot correction vs delayed correction.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      },
      create: {
        id: 'lesson-3-3',
        moduleId: 'module-3',
        title: 'Error Correction Techniques',
        description: 'When and how to correct errors - hot correction vs delayed correction.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      }
    }),
  ])

  // Module 4: Written Assignments
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-4-1' },
      update: {
        moduleId: 'module-4',
        title: 'Assignment 1: Focus on the Learner',
        description: 'Complete guide to the learner profile assignment with examples.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 40,
        order: 1,
      },
      create: {
        id: 'lesson-4-1',
        moduleId: 'module-4',
        title: 'Assignment 1: Focus on the Learner',
        description: 'Complete guide to the learner profile assignment with examples.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 40,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-4-2' },
      update: {
        moduleId: 'module-4',
        title: 'Assignment 2: Language Related Tasks',
        description: 'How to analyze language for teaching - grammar and vocabulary analysis.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 45,
        order: 2,
      },
      create: {
        id: 'lesson-4-2',
        moduleId: 'module-4',
        title: 'Assignment 2: Language Related Tasks',
        description: 'How to analyze language for teaching - grammar and vocabulary analysis.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 45,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-4-3' },
      update: {
        moduleId: 'module-4',
        title: 'Assignment 3: Language Skills Related Tasks',
        description: 'Designing reading and listening lessons with rationale.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 38,
        order: 3,
      },
      create: {
        id: 'lesson-4-3',
        moduleId: 'module-4',
        title: 'Assignment 3: Language Skills Related Tasks',
        description: 'Designing reading and listening lessons with rationale.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 38,
        order: 3,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-4-4' },
      update: {
        moduleId: 'module-4',
        title: 'Assignment 4: Lessons from the Classroom',
        description: 'Reflecting on your teaching practice and professional development.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 4,
      },
      create: {
        id: 'lesson-4-4',
        moduleId: 'module-4',
        title: 'Assignment 4: Lessons from the Classroom',
        description: 'Reflecting on your teaching practice and professional development.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 4,
      }
    }),
  ])

  // Module 5: Advanced Techniques
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-5-1' },
      update: {
        moduleId: 'module-5',
        title: 'Achieving Pass B and Pass A',
        description: 'What differentiates the top grades and how to achieve them.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 30,
        order: 1,
      },
      create: {
        id: 'lesson-5-1',
        moduleId: 'module-5',
        title: 'Achieving Pass B and Pass A',
        description: 'What differentiates the top grades and how to achieve them.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 30,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-5-2' },
      update: {
        moduleId: 'module-5',
        title: 'Teaching Advanced Grammar',
        description: 'How to teach complex grammar points with clarity and confidence.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 2,
      },
      create: {
        id: 'lesson-5-2',
        moduleId: 'module-5',
        title: 'Teaching Advanced Grammar',
        description: 'How to teach complex grammar points with clarity and confidence.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 35,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-5-3' },
      update: {
        moduleId: 'module-5',
        title: 'Teaching Pronunciation',
        description: 'Integrating pronunciation into your lessons effectively.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      },
      create: {
        id: 'lesson-5-3',
        moduleId: 'module-5',
        title: 'Teaching Pronunciation',
        description: 'Integrating pronunciation into your lessons effectively.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 28,
        order: 3,
      }
    }),
  ])

  // Module 6: Final Preparation
  await Promise.all([
    prisma.courseLesson.upsert({
      where: { id: 'lesson-6-1' },
      update: {
        moduleId: 'module-6',
        title: 'Mock Teaching Practice',
        description: 'Practice teaching with real feedback - preparing for TP sessions.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 45,
        order: 1,
      },
      create: {
        id: 'lesson-6-1',
        moduleId: 'module-6',
        title: 'Mock Teaching Practice',
        description: 'Practice teaching with real feedback - preparing for TP sessions.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 45,
        order: 1,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-6-2' },
      update: {
        moduleId: 'module-6',
        title: 'Managing CELTA Stress',
        description: 'Mental preparation and stress management techniques.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 2,
      },
      create: {
        id: 'lesson-6-2',
        moduleId: 'module-6',
        title: 'Managing CELTA Stress',
        description: 'Mental preparation and stress management techniques.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 20,
        order: 2,
      }
    }),
    prisma.courseLesson.upsert({
      where: { id: 'lesson-6-3' },
      update: {
        moduleId: 'module-6',
        title: 'Final Checklist Before CELTA',
        description: 'Complete checklist to ensure you are fully prepared.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 15,
        order: 3,
      },
      create: {
        id: 'lesson-6-3',
        moduleId: 'module-6',
        title: 'Final Checklist Before CELTA',
        description: 'Complete checklist to ensure you are fully prepared.',
        youtubeId: 'dQw4w9WgXcQ',
        duration: 15,
        order: 3,
      }
    }),
  ])

  // Create a test enrollment for demo
  await prisma.courseEnrollment.upsert({
    where: { enrollmentCode: 'CELTA2024' },
    update: {},
    create: {
      email: 'test@example.com',
      name: 'Test Student',
      enrollmentCode: 'CELTA2024',
      paymentStatus: 'completed',
      paidAmount: 1500
    }
  })

  console.log('✅ Created all lessons!')
  console.log('\n=== COURSE STRUCTURE ===')
  console.log('Total Modules: 6')
  console.log('Total Lessons: 17')
  console.log('Test Enrollment Code: CELTA2024')
  console.log('Test Email: test@example.com')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
