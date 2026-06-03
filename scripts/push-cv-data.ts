/**
 * Run this once to push your real CV data to MongoDB.
 * Usage: npx tsx scripts/push-cv-data.ts
 */
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🚀 Pushing real CV data to MongoDB...')

  // ── Profile ─────────────────────────────────────────────────────────────────
  const existingProfile = await prisma.profile.findFirst()
  if (existingProfile) {
    await prisma.profile.update({
      where: { id: existingProfile.id },
      data: {
        name: 'Chit Tun',
        title: 'Senior Software Developer',
        tagline: 'Building scalable cloud-powered applications with passion',
        bio: 'An operation-oriented engineer with strong experience in AWS cloud infrastructure, system operations, and backend technologies including PHP, Laravel, MySQL, and PostgreSQL. Skilled in deploying, managing, and maintaining scalable and high-availability applications in cloud environments, particularly using AWS services such as EC2 and S3. Experienced in server provisioning, environment configuration, and deployment automation, ensuring smooth and reliable application delivery. Strong understanding of DevOps practices including CI/CD workflows, system reliability, and maintaining stable, secure, and efficient cloud-based infrastructures.',
        location: 'Yangon, Myanmar',
        email: 'chithtun2344@gmail.com',
        phone: '+959795749940',
        github: 'https://github.com/chittun',
        linkedin: 'https://www.linkedin.com/in/chit-tun',
        twitter: '',
        website: '',
        roles: ['Senior Software Developer', 'Full Stack Engineer', 'Cloud Infrastructure Engineer', 'Laravel Developer'],
        experience_years: '3+',
        projects_count: '10+',
        clients_count: '4+',
        cv_url: '#',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChitTun&backgroundColor=b6e3f4',
      },
    })
    console.log('✅ Profile updated')
  } else {
    await prisma.profile.create({
      data: {
        name: 'Chit Tun',
        title: 'Senior Software Developer',
        tagline: 'Building scalable cloud-powered applications with passion',
        bio: 'An operation-oriented engineer with strong experience in AWS cloud infrastructure, system operations, and backend technologies including PHP, Laravel, MySQL, and PostgreSQL. Skilled in deploying, managing, and maintaining scalable and high-availability applications in cloud environments, particularly using AWS services such as EC2 and S3.',
        location: 'Yangon, Myanmar',
        email: 'chithtun2344@gmail.com',
        phone: '+959795749940',
        github: 'https://github.com/chittun',
        linkedin: 'https://www.linkedin.com/in/chit-tun',
        twitter: '',
        website: '',
        roles: ['Senior Software Developer', 'Full Stack Engineer', 'Cloud Infrastructure Engineer', 'Laravel Developer'],
        experience_years: '3+',
        projects_count: '10+',
        clients_count: '4+',
        cv_url: '#',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ChitTun&backgroundColor=b6e3f4',
      },
    })
    console.log('✅ Profile created')
  }

  // ── Skills — clear & recreate ────────────────────────────────────────────────
  await prisma.skill.deleteMany()
  await prisma.skill.createMany({
    data: [
      { name: 'PHP', category: 'Language', level: 92, icon: 'devicon-php-plain colored', order: 1 },
      { name: 'JavaScript', category: 'Language', level: 85, icon: 'devicon-javascript-plain colored', order: 2 },
      { name: 'HTML5', category: 'Language', level: 95, icon: 'devicon-html5-plain colored', order: 3 },
      { name: 'CSS3', category: 'Language', level: 90, icon: 'devicon-css3-plain colored', order: 4 },
      { name: 'Node.js', category: 'Language', level: 72, icon: 'devicon-nodejs-plain colored', order: 5 },
      { name: 'Laravel', category: 'Framework', level: 93, icon: 'devicon-laravel-plain colored', order: 6 },
      { name: 'Vue.js', category: 'Framework', level: 80, icon: 'devicon-vuejs-plain colored', order: 7 },
      { name: 'React', category: 'Framework', level: 75, icon: 'devicon-react-original colored', order: 8 },
      { name: 'Bootstrap', category: 'Framework', level: 88, icon: 'devicon-bootstrap-plain colored', order: 9 },
      { name: 'MySQL', category: 'Database', level: 90, icon: 'devicon-mysql-plain colored', order: 10 },
      { name: 'PostgreSQL', category: 'Database', level: 82, icon: 'devicon-postgresql-plain colored', order: 11 },
      { name: 'MongoDB', category: 'Database', level: 70, icon: 'devicon-mongodb-plain colored', order: 12 },
      { name: 'AWS (EC2/S3)', category: 'Cloud', level: 83, icon: 'devicon-amazonwebservices-plain colored', order: 13 },
      { name: 'Docker', category: 'Tool', level: 78, icon: 'devicon-docker-plain colored', order: 14 },
      { name: 'Git', category: 'Tool', level: 90, icon: 'devicon-git-plain colored', order: 15 },
      { name: 'CI/CD', category: 'Tool', level: 76, icon: 'fas fa-infinity', order: 16 },
      { name: 'Linux', category: 'Tool', level: 80, icon: 'devicon-linux-plain', order: 17 },
    ],
  })
  console.log('✅ Skills updated (17 skills)')

  // ── Projects — clear & recreate ──────────────────────────────────────────────
  await prisma.project.deleteMany()
  await prisma.project.createMany({
    data: [
      {
        title: 'E-Commerce Admin Dashboard',
        description: 'A full-featured e-commerce management system with admin dashboard, product management, order tracking, and real-time inventory management built with Laravel and Vue.js.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
        tech: ['Laravel', 'Vue.js', 'MySQL', 'Bootstrap', 'PHP'],
        github: '',
        live: '',
        featured: true,
        category: 'Full Stack',
        order: 1,
      },
      {
        title: 'Office Management System',
        description: 'A comprehensive office management platform handling employee records, attendance, leave management, payroll processing, and reporting with role-based access control.',
        image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop',
        tech: ['Laravel', 'MySQL', 'JavaScript', 'Bootstrap'],
        github: '',
        live: '',
        featured: true,
        category: 'Full Stack',
        order: 2,
      },
      {
        title: 'Pet Shop E-Commerce Portal',
        description: 'An online pet shop with product catalog, shopping cart, checkout flow, payment integration, and admin panel for managing inventory and orders.',
        image: 'https://images.unsplash.com/photo-1601758174114-e711c0cbaa69?w=600&h=400&fit=crop',
        tech: ['Laravel', 'Vue.js', 'MySQL', 'CSS3'],
        github: '',
        live: '',
        featured: false,
        category: 'E-Commerce',
        order: 3,
      },
      {
        title: 'AWS Cloud Infrastructure',
        description: 'Designed and deployed scalable AWS cloud infrastructure using EC2, S3, RDS, and automated CI/CD pipelines for high-availability production environments.',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop',
        tech: ['AWS EC2', 'AWS S3', 'Docker', 'CI/CD', 'Linux'],
        github: '',
        live: '',
        featured: true,
        category: 'Cloud',
        order: 4,
      },
    ],
  })
  console.log('✅ Projects updated (4 projects)')

  // ── Experience — clear & recreate ────────────────────────────────────────────
  await prisma.experience.deleteMany()
  await prisma.experience.createMany({
    data: [
      { type: 'work', title: 'Senior Software Developer', company: 'Nine Purple Technology Company', location: 'Yangon, Myanmar', period: 'Mar 2025 – Present', description: 'Leading software development initiatives, architecting scalable full-stack applications, and managing cloud deployments on AWS. Overseeing CI/CD pipelines and mentoring junior developers.', skills: ['Laravel', 'AWS', 'Docker', 'Vue.js', 'CI/CD'], order: 1 },
      { type: 'work', title: 'E-commerce Software Engineer', company: 'iKanMar t Company', location: 'Yangon, Myanmar', period: 'Aug 2024 – Feb 2025', description: 'Developed and maintained e-commerce platforms with Laravel backend and Vue.js frontend. Implemented payment gateways, SMS integrations, and third-party API connections.', skills: ['Laravel', 'Vue.js', 'MySQL', 'PHP', 'REST APIs'], order: 2 },
      { type: 'work', title: 'Junior Software Developer', company: 'AYA Bank', location: 'Yangon, Myanmar', period: 'Sep 2022 – Aug 2024', description: 'Developed and maintained banking software applications, implemented secure backend APIs, and optimized database queries for high-performance financial systems.', skills: ['PHP', 'Laravel', 'MySQL', 'PostgreSQL', 'Git'], order: 3 },
      { type: 'work', title: 'EUC Engineer', company: 'BIM Groups Of Company', location: 'Yangon, Myanmar', period: 'Mar 2022 – Aug 2022', description: 'End User Computing support and infrastructure management. Maintained Windows/Linux systems, network configurations, and provided technical support.', skills: ['Windows', 'Linux', 'Networking', 'CCNA'], order: 4 },
      { type: 'education', title: 'Diploma in Information Technology', company: 'MIBA', location: 'Yangon, Myanmar', period: '2020 – 2022', description: 'Diploma covering software engineering fundamentals, databases, networking, and programming.', skills: ['IT Fundamentals', 'Networking', 'Databases'], order: 5 },
      { type: 'education', title: 'NCC Level 5 Diploma (Business and IT)', company: 'NMA FIT University', location: 'Yangon, Myanmar', period: '2019 – 2022', description: 'International NCC Education Level 5 Diploma in Business and IT covering software development, business analysis, and project management.', skills: ['Software Engineering', 'Business Analysis', 'Project Management'], order: 6 },
      { type: 'education', title: 'Professional Web Developer Course', company: 'Fairway Technology', location: 'Yangon, Myanmar', period: '2021', description: 'Intensive professional web development course covering HTML, CSS, JavaScript, PHP, and Laravel framework.', skills: ['PHP', 'Laravel', 'JavaScript', 'MySQL'], order: 7 },
      { type: 'education', title: 'A+NE and CCNA Certification', company: 'Docker Myanmar Technologies', location: 'Yangon, Myanmar', period: '2020', description: 'CompTIA A+ Network+ and Cisco CCNA certification covering networking fundamentals, routing, switching, and network security.', skills: ['CCNA', 'Networking', 'Cisco', 'CompTIA'], order: 8 },
    ],
  })
  console.log('✅ Experience updated (8 entries)')

  // ── Settings ────────────────────────────────────────────────────────────────
  const settings = await prisma.settings.findFirst()
  if (settings) {
    await prisma.settings.update({
      where: { id: settings.id },
      data: {
        siteTitle: 'Chit Tun | Senior Software Developer',
        metaDescription: 'Portfolio of Chit Tun — Senior Software Developer specializing in Laravel, Vue.js, AWS cloud infrastructure, and full-stack web development based in Yangon, Myanmar.',
      },
    })
    console.log('✅ Settings updated')
  }

  console.log('\n🎉 All done! Refresh http://localhost:3000 to see your real portfolio!')
  await prisma.$disconnect()
}

main().catch(async (e) => {
  console.error('❌ Error:', e)
  await prisma.$disconnect()
  process.exit(1)
})
