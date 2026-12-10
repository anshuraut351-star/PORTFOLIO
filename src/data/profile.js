/**
 * Personal & Contact Configuration
 * --------------------------------
 * To add your real profile photo:
 *   1. Place your photo in `src/assets/profile/` (e.g. `anshu-profile.jpg`).
 *   2. Import it below and set `profileImage` to that imported asset.
 *
 * To add your real resume PDF:
 *   1. Place `Anshu_Kumar_Resume.pdf` inside `public/`.
 *   2. Set `resumeUrl` to `'/Anshu_Kumar_Resume.pdf'`.
 */
import profilePlaceholder from '../assets/profile/profile-placeholder.svg';

export const profileData = {
  name: 'Anshu Kumar',
  firstName: 'Anshu',
  lastName: 'Kumar',
  title: 'Full Stack Developer',
  greeting: "HELLO, I'M",
  typingRoles: [
    'Full Stack Developer',
    'Web Developer',
    'Creative Problem Solver',
    'BCA Student',
  ],
  heroDescription:
    'Building modern digital experiences through clean code, creative thinking, and continuous learning.',
  // Replace `profilePlaceholder` with your imported personal photograph when ready
  profileImage: profilePlaceholder,
  isProfilePlaceholder: true,
  // Replace `null` with '/Anshu_Kumar_Resume.pdf' once uploaded to the public/ folder
  resumeUrl: null,
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    shortDegree: 'BCA – 2nd Year',
    college: "Tula's Institute, Dehradun",
    year: '2nd Year',
    description:
      'Currently pursuing a Bachelor of Computer Applications with an interest in software development, programming, and modern web technologies.',
  },
  careerGoal: 'Full Stack Development Internship',
  interests: [
    'Web Development',
    'Technology',
    'Problem Solving',
    'Building Digital Products',
  ],
  aboutParagraphs: [
    "I'm Anshu Kumar, a passionate Full Stack Developer and BCA student at Tula's Institute, Dehradun. I enjoy building modern, responsive, and user-focused web experiences while continuously exploring new technologies and improving my development skills.",
    'My interest lies in transforming ideas into practical digital solutions. I enjoy working across frontend and backend technologies, solving problems, experimenting with modern tools, and creating projects that combine functionality with clean design.',
    "I'm currently looking for internship opportunities where I can contribute, learn from experienced developers, collaborate with a team, and grow as a software developer.",
  ],
  contact: {
    email: 'anshuraut351@gmail.com',
    phone: '+91 7368072068',
    phoneHref: 'tel:+917368072068',
    location: 'Dehradun, Uttarakhand, India',
    github: 'https://github.com/anshuraut351-star',
    linkedin: 'https://www.linkedin.com/in/anshu-kumar-012a84388/',
    instagram: 'https://www.instagram.com/anshu_raj_raut/',
  },
};
