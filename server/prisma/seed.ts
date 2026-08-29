import { PrismaClient, TaskPriority, TaskStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting TaskFlow database seed...');

  // Clean existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  // Create Demo User
  const hashedPassword = await bcrypt.hash('DemoPassword123!', 10);
  const demoUser = await prisma.user.create({
    data: {
      name: 'Alex Johnson',
      email: 'demo@taskflow.com',
      password: hashedPassword,
    },
  });

  console.log(`👤 Created Demo User: ${demoUser.email} (ID: ${demoUser.id})`);

  // Helper date calculations
  const now = new Date();
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
  const todayEnd = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59);
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  const threeDaysLater = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
  const nextWeek = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const twoWeeksLater = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000);

  // Sample tasks for the demo user
  const sampleTasks = [
    {
      title: 'Review Product Roadmap Q3',
      description: 'Align with product managers on upcoming feature releases and key performance metrics.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: todayEnd,
      userId: demoUser.id,
    },
    {
      title: 'Submit Tax Compliance & Invoices',
      description: 'Gather all monthly vendor invoices and submit accounting reconciliation report.',
      status: TaskStatus.TODO,
      priority: TaskPriority.HIGH,
      dueDate: threeDaysAgo, // Overdue task for testing overdue styling
      userId: demoUser.id,
    },
    {
      title: 'Implement Dark Mode Glassmorphism',
      description: 'Refactor Tailwind configuration and add sleek backdrop filters to dashboard cards.',
      status: TaskStatus.COMPLETED,
      priority: TaskPriority.MEDIUM,
      dueDate: yesterday,
      userId: demoUser.id,
    },
    {
      title: 'Refactor API Authentication Middleware',
      description: 'Ensure token expiration handling returns structured error codes with auto-refresh advice.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.HIGH,
      dueDate: tomorrow,
      userId: demoUser.id,
    },
    {
      title: 'Design Mobile Responsive Navigation',
      description: 'Build a slide-over drawer navigation and bottom app bar for compact tablet and mobile viewports.',
      status: TaskStatus.TODO,
      priority: TaskPriority.MEDIUM,
      dueDate: threeDaysLater,
      userId: demoUser.id,
    },
    {
      title: 'Database Indexing & Query Tuning',
      description: 'Analyze PostgreSQL EXPLAIN ANALYZE output for task search queries and optimize composite indexes.',
      status: TaskStatus.TODO,
      priority: TaskPriority.LOW,
      dueDate: nextWeek,
      userId: demoUser.id,
    },
    {
      title: 'Setup Automated CI/CD Testing Pipeline',
      description: 'Configure GitHub Actions workflow to run linting, TypeScript compile, and Vitest endpoint tests.',
      status: TaskStatus.COMPLETED,
      priority: TaskPriority.HIGH,
      dueDate: yesterday,
      userId: demoUser.id,
    },
    {
      title: 'Write User Documentation & API Guide',
      description: 'Document RESTful endpoints with request schemas, status codes, and example cURL commands.',
      status: TaskStatus.TODO,
      priority: TaskPriority.LOW,
      dueDate: twoWeeksLater,
      userId: demoUser.id,
    },
    {
      title: 'Conduct User Feedback Sessions',
      description: 'Interview 5 beta testers regarding task search and sorting usability.',
      status: TaskStatus.IN_PROGRESS,
      priority: TaskPriority.MEDIUM,
      dueDate: nextWeek,
      userId: demoUser.id,
    },
    {
      title: 'Verify Password Hashing Salt Rounds',
      description: 'Ensure bcryptjs hashing uses adequate cost factor without slowing down API latency.',
      status: TaskStatus.COMPLETED,
      priority: TaskPriority.LOW,
      dueDate: threeDaysAgo,
      userId: demoUser.id,
    }
  ];

  for (const task of sampleTasks) {
    await prisma.task.create({ data: task });
  }

  console.log(`✅ Seed completed! Created ${sampleTasks.length} tasks for demo user.`);
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
