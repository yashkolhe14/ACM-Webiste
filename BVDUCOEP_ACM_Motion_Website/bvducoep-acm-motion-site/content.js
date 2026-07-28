/*
  BV(DU)COEP ACM Student Chapter — editable site content
  -------------------------------------------------------
  Update events, committee members, links and gallery captions here.
  The page reads this object in script.js; no framework or build step is required.
*/

window.CHAPTER_CONTENT = {
  links: {
    linkedin: "https://www.linkedin.com/company/acm-student-chapter-bv-du-coep",
    acmMembership: "https://www.acm.org/membership",
    acmDigitalLibrary: "https://dl.acm.org/",
    college: "https://www.bvuniversity.edu.in/coepune/"
  },

  stats: [
    { value: "2025", label: "Chapter founded", numeric: 2025 },
    { value: "3+", label: "Public events", numeric: 3, suffix: "+" },
    { value: "6", label: "Learning tracks", numeric: 6 },
    { value: "100%", label: "Student-led energy", numeric: 100, suffix: "%" }
  ],

  programs: [
    {
      icon: "brain",
      number: "01",
      title: "AI & Data Science",
      description: "Move from curiosity to working models through beginner sessions, paper discussions, mini-projects and responsible-AI practice.",
      tags: ["Machine learning", "Data", "GenAI"]
    },
    {
      icon: "shield",
      number: "02",
      title: "Cybersecurity",
      description: "Learn digital safety, ethical hacking foundations, network security and practical defence through guided labs and CTF-style challenges.",
      tags: ["Security", "CTF", "Linux"]
    },
    {
      icon: "code",
      number: "03",
      title: "Web & App Development",
      description: "Build useful products in teams—front end, back end, APIs, deployment and accessible user experiences—not just tutorial clones.",
      tags: ["Web", "Mobile", "Cloud"]
    },
    {
      icon: "terminal",
      number: "04",
      title: "Competitive Programming",
      description: "Strengthen problem solving with structured practice, peer explanations, contests and interview-focused data structures and algorithms.",
      tags: ["DSA", "Contests", "ICPC"]
    },
    {
      icon: "research",
      number: "05",
      title: "Research & Innovation",
      description: "Discover how to read papers, frame problems, test ideas, write technical reports and turn promising prototypes into serious research.",
      tags: ["Papers", "Projects", "Patents"]
    },
    {
      icon: "community",
      number: "06",
      title: "ACM-W & Inclusion",
      description: "Create a welcoming computing community through mentorship, outreach, leadership opportunities and events designed for broad participation.",
      tags: ["Mentoring", "Outreach", "Leadership"]
    }
  ],

  upcoming: {
    eyebrow: "2026–27 calendar",
    title: "The next chapter experience is being prepared.",
    description: "New workshops, project circles and community events will be announced through the chapter's official LinkedIn page. Follow now so you do not miss registrations.",
    ctaLabel: "Follow announcements",
    ctaUrl: "https://www.linkedin.com/company/acm-student-chapter-bv-du-coep"
  },

  events: [
    {
      title: "CyberGen 2025",
      date: "21–22 Aug 2025",
      type: "Flagship workshop",
      image: "assets/images/cybergen-poster.jpg",
      alt: "CyberGen 2025 event poster",
      description: "A two-day programme spanning cybersecurity, AI, data science, machine learning and emerging technology, with seminars and hands-on workshops.",
      highlights: ["Industry speakers", "Hands-on security lab", "Two-day format"]
    },
    {
      title: "Open Data for Sustainable Community",
      date: "23 Aug 2025",
      type: "Expert seminar",
      image: null,
      accent: "data",
      description: "A seminar by Dr. Neha Sharma exploring how open data can support innovation, transparency, informed decisions and positive social impact.",
      highlights: ["Open data", "Sustainability", "Tech for good"]
    },
    {
      title: "Fresher Orientation",
      date: "11 Aug 2025",
      type: "Community welcome",
      image: "assets/images/orientation-stage.jpg",
      alt: "Students attending the chapter orientation",
      description: "A welcoming first interaction for new students—introducing the chapter, its purpose, team culture and ways to contribute from day one.",
      highlights: ["Beginner-friendly", "Meet the team", "Start contributing"]
    }
  ],

  gallery: [
    {
      src: "assets/images/cybergen-group.jpg",
      alt: "Chapter members and guests at CyberGen 2025",
      title: "The CyberGen community",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "wide"
    },
    {
      src: "assets/images/cybergen-linux-session.jpg",
      alt: "Cybersecurity speaker presenting a Linux session",
      title: "Hands-on security learning",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "standard"
    },
    {
      src: "assets/images/orientation-stage.jpg",
      alt: "Students seated during the chapter orientation",
      title: "Welcoming new members",
      meta: "Fresher Orientation",
      category: "orientation",
      shape: "portrait"
    },
    {
      src: "assets/images/cybergen-panel.jpg",
      alt: "Speakers and organisers seated on stage",
      title: "Learning from practitioners",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "wide"
    },
    {
      src: "assets/images/cybergen-auditorium.jpg",
      alt: "Wide view of the college auditorium during a technical event",
      title: "A room full of curiosity",
      meta: "Chapter event",
      category: "chapter",
      shape: "standard"
    },
    {
      src: "assets/images/orientation-wide.jpg",
      alt: "Students and coordinators during orientation",
      title: "Ideas begin with a conversation",
      meta: "Fresher Orientation",
      category: "orientation",
      shape: "standard"
    },
    {
      src: "assets/images/cybergen-question.jpg",
      alt: "A student taking part in an event discussion",
      title: "Students asking better questions",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "standard"
    },
    {
      src: "assets/images/cybergen-felicitation.jpg",
      alt: "Guest felicitation on stage",
      title: "Recognising our contributors",
      meta: "Chapter event",
      category: "chapter",
      shape: "standard"
    },
    {
      src: "assets/images/cybergen-podium.jpg",
      alt: "Guest speaker addressing students from the podium",
      title: "Industry insight on campus",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "standard"
    },
    {
      src: "assets/images/orientation-side.jpg",
      alt: "Side view of students during orientation",
      title: "Finding your place in tech",
      meta: "Fresher Orientation",
      category: "orientation",
      shape: "standard"
    },
    {
      src: "assets/images/cybergen-qa.jpg",
      alt: "Student participating in a question and answer session",
      title: "Learning is participatory",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "standard"
    },
    {
      src: "assets/images/cybergen-talk.jpg",
      alt: "Technical speaker presenting to an audience",
      title: "Practical talks, real context",
      meta: "CyberGen 2025",
      category: "cybergen",
      shape: "standard"
    }
  ],

  leadership: [
    {
      name: "Amey Ghatol",
      role: "Chair",
      group: "2025 founding leadership",
      initials: "AG"
    },
    {
      name: "Rishit Kumar Srivastava",
      role: "Vice Chair",
      group: "2025 founding leadership",
      initials: "RS"
    },
    {
      name: "Sudarshana Abbad",
      role: "Faculty Coordinator",
      group: "2025 founding leadership",
      initials: "SA"
    },
    {
      name: "Pratima Kadam",
      role: "Faculty Coordinator",
      group: "2025 founding leadership",
      initials: "PK"
    }
  ]
};
