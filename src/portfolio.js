/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Fahri Awaludin",
  title: "Hi all, I'm Fahri Awaludin",
  subTitle: emoji(
    "Experienced Application Security Engineer with over 7 years of expertise in Cybersecurity, Red Teaming, and Vulnerability Assessment & Penetration Testing (VAPT). Passionate about securing enterprise applications, leading IT projects, and mentoring in Information Systems Management."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1qw-CE6ekovOp4ya-n4o5PDpAdVWiW_pW/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/Fcupl",
  linkedin: "https://www.linkedin.com/in/fahri-awaludin-cupl/",
  gmail: "fahricupl@gmail.com",
  gitlab: "https://gitlab.com/fahricupl",
  facebook: "https://www.facebook.com/fahri.cupl",
  medium: "https://medium.com/@fahricupl",
  stackoverflow: "https://stackoverflow.com/users/32960893/fahri-awaludin",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

//const skillsSection = {
//  title: "What I do",
//  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
//  skills: [
//    emoji(
//      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
//    ),
//    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
//    emoji(
//      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
//    )
//  ],
const skillsSection = {
  title: "Core Expertise",
  subTitle: "APPLICATION SECURITY ASSESSMENT • RED TEAM OPERATIONS • IT CONSULTING",
  skills: [
    emoji(
      "⚡ Penetration Testing & Vulnerability Assessment for Web & Enterprise Applications"
    ),
    emoji(
      "⚡ Red Team Adversary Simulation & Threat Modeling"
    ),
    emoji(
      "⚡ Security Compliance, Risk Assessment, and Security Strategy Alignment"
    ),
    emoji(
      "⚡ IT Project Management & Technical System Consulting"
    )
  ],
  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

softwareSkills: [
  {
    skillName: "Burp Suite",
    fontAwesomeClassname: "fas fa-bug" // Mewakili Web App Security & Penetration Testing
  },
  {
    skillName: "OWASP ZAP",
    fontAwesomeClassname: "fas fa-shield-alt" // Mewakili Dynamic Application Security Testing (DAST)
  },
  {
    skillName: "SonarQube",
    fontAwesomeClassname: "fas fa-code" // Mewakili Static Application Security Testing (SAST) & Code Review
  },
  {
    skillName: "Nessus",
    fontAwesomeClassname: "fas fa-search" // Mewakili Vulnerability Scanning & Infrastructure Assessment
  },
  {
    skillName: "Python",
    fontAwesomeClassname: "fab fa-python"
  },
  {
    skillName: "Linux / Security OS",
    fontAwesomeClassname: "fab fa-linux"
  },
  {
    skillName: "Docker & DevSecOps",
    fontAwesomeClassname: "fab fa-docker"
  },
  {
    skillName: "AWS Cloud Security",
    fontAwesomeClassname: "fab fa-aws"
  },
  {
    skillName: "Terminal / Bash Scripting",
    fontAwesomeClassname: "fas fa-terminal"
  },
  {
    skillName: "SQL & Database Audit",
    fontAwesomeClassname: "fas fa-database"
  },
  {
    skillName: "Git & Source Review",
    fontAwesomeClassname: "fab fa-git-alt"
  }
],
display: true// Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Gunadarma University",
      logo: require("./assets/images/gunadarmalogo.png"),
      subHeader: "Master's Degree in Management Information Systems",
      duration: "2014 - 2017",
      desc: "Specialized in enterprise information architecture, IT governance, and system security dynamics.",
      descBullets: [
        "Conducted advanced research in enterprise IT infrastructure, security framework alignments, and vulnerability assessment methodologies."
      ]
    },
    {
      schoolName: "Gunadarma University",
      logo: require("./assets/images/gunadarmalogo.png"),
      subHeader: "Bachelor in Information System",
      duration: "2009 - 2014",
      desc: "focusing on core software engineering, computer networks, and system security fundamentals.",
      descBullets: ["Studied software development lifecycle, system analysis, and core computer science concepts."]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Penetration Testing & Red Teaming", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Vulnerability Assessment & Audit (ISO 27001, ISO 9001 & PCIDSS)",
      progressPercentage: "85%"
    },
    {
      Stack: "Security Incident Response & Assessment",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Security Engineer / Pentester",
      company: "PT. Finnet Indonesia",
      companylogo: require("./assets/images/finnetLogo.png"),
      date: "February 2019 – Present",
      desc: "Conducted security assessments and penetration testing across enterprise applications while supporting compliance and incident response.",
      descBullets: [
        "Executed professional penetration tests and vulnerability assessments using tools such as Burp Suite, DirBuster, OWASP ZAP, NMAP, and SQLMap.",
        "Prepared comprehensive vulnerability reports for internal/external stakeholders and built dedicated lab environments for security testing.",
        "Supported audit documentation and compliance reporting for ISO 27001, ISO 9001, and PCI DSS standards.",
        "Contributed to IT security policy development, SOP creation, and incident investigation."
      ]
    },
    {
      role: "Expert Team",
      company: "PT. Ratumas Globalindo",
      companylogo: require("./assets/images/rmg.webp"),
      date: "2018",
      desc: "Managed technical event operations and project execution for the Asian Games event.",
      descBullets: [
         "Led operational meetings and decision-making processes to ensure smooth event execution.",
         "Managed freelancer scheduling, operations reporting, and incident tracking."
      ]
    },
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Project & Labs",
  subtitle: "SECURITY ASSESSMENTS & DEDICATED TESTING LABS",
  projects: [
    {
      image: require("./assets/images/securitylab.jpeg"),
      projectName: "Dedicated Vulnerability Assessment Lab",
      projectDesc: "Designed, built, and maintained a dedicated lab environment on Linux/Windows for continuous vulnerability assessment and tool testing.",
      footerLink: []
    },
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: "Achievements And Certifications 🏆",
  subtitle:
    "Professional certifications, specialized security credentials, and technical achievements.",

  achievementsCards: [
    {
      title: "Certified Ethical Hacker (CEH)",
      subtitle:
        "EC-Council certified (ECC0645983217), validating expertise in ethical hacking, attack vectors, and vulnerability assessment methodologies.",
      image: require("./assets/images/cehLogo.png"),
      imageAlt: "EC-Council CEH Logo",
      footerLink: [
        {
          name: "View Folder",
          url: "https://drive.google.com/drive/folders/1RsX3cAt_dXPk0K4t2a1nP4W2N9A5Nzg5"
        }
      ]
    },
    {
      title: "Google Cybersecurity Specialization",
      subtitle:
        "Completed 8-course professional certificate covering network security, Linux/SQL tools, asset management, threats, and vulnerabilities.",
      image: require("./assets/images/googleCybersecurityLogo.png"),
      imageAlt: "Google Cybersecurity Logo",
      footerLink: [
        {
          name: "View Folder",
          url: "https://drive.google.com/drive/folders/1RsX3cAt_dXPk0K4t2a1nP4W2N9A5Nzg5"
        }
      ]
    },
    {
      title: "Web Penetration Tester & Security Analyst",
      subtitle: "Certified Web Penetration Tester by Cyber Academy and Cybersecurity Analyst training.",
      image: require("./assets/images/cyberacademy-logo-r.webp"),
      imageAlt: "Cyber Academy Logo",
      footerLink: [
        {
          name: "View Folder",
          url: "https://drive.google.com/drive/folders/1RsX3cAt_dXPk0K4t2a1nP4W2N9A5Nzg5"
        }
      ]
    },
    {
      title: "PCI DSS & Security Compliance",
      subtitle: "Completed PCI DSS Awareness and PCI DSS Compliance with FortiWeb certifications.",
      image: require("./assets/images/cyberacademy-logo-r.webp"),
      imageAlt: "PCI DSS Logo",
      footerLink: [
        {
          name: "View Folder",
          url: "https://drive.google.com/drive/folders/1RsX3cAt_dXPk0K4t2a1nP4W2N9A5Nzg5"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://blog.usejournal.com/create-a-google-assistant-action-and-win-a-google-t-shirt-and-cloud-credits-4a8d86d76eae",
      title: "Win a Google Assistant Tshirt and $200 in Google Cloud Credits",
      description:
        "Do you want to win $200 and Google Assistant Tshirt by creating a Google Assistant Action in less then 30 min?"
    },
    {
      url: "https://medium.com/@saadpasta/why-react-is-the-best-5a97563f423e",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG DevFest Karachi 2019",
      slides_url: "https://bit.ly/saadpasta-slides",
      event_url: "https://www.facebook.com/events/2339906106275053/"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    "soon"
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: false // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+62-87880868503\n+62-82258061134",
  email_address: "fahricupl@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: true // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
