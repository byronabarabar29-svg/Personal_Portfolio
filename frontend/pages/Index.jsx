const strengths = [
  {
    title: "Curious",
    description:
      "I enjoy understanding how things work and exploring new technologies.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.2 4.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Problem Solver",
    description:
      "I like breaking down problems and finding practical solutions.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M9 18h6M10 22h4M8.5 14.5c-1.8-1.2-3-3.2-3-5.5a6.5 6.5 0 1 1 13 0c0 2.3-1.2 4.3-3 5.5-.7.5-1 1.2-1 2V17h-5v-.5c0-.8-.3-1.5-1-2Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Teachable",
    description:
      "I am open to feedback, willing to ask questions, and eager to improve.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M4 6.5A2.5 2.5 0 0 1 6.5 4H20v13H6.5A2.5 2.5 0 0 0 4 19.5v-13Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Adaptable",
    description:
      "I am willing to step outside my comfort zone and learn new skills.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M7 7h10v4M17 17H7v-4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="m14 4 3 3-3 3M10 20l-3-3 3-3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Responsible",
    description:
      "I value discipline, consistency, punctuality, and accountability.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M9 11.5 11 13.5 15.5 9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12 3 19 6v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Creative",
    description:
      "I enjoy thinking of different approaches to solving problems.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="m12 3 1.9 4.3L18 9l-4.1 1.7L12 15l-1.9-4.3L6 9l4.1-1.7L12 3Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 14.5 19.5 17l2.5 1-2.5 1-1 2.5-1-2.5L15 18l2.5-1 1-2.5Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const skillGroups = [
  {
    title: "Frontend Development",
    description: "Building clean, responsive interfaces.",
    items: ["JavaScript", "React.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
  },
  {
    title: "Backend Development",
    description: "Creating the logic behind web applications.",
    items: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "PHP",
      "Python",
    ],
  },
  {
    title: "Databases",
    description: "Storing and working with application data.",
    items: ["MongoDB", "MySQL", "SQL", "Mongoose", "Database Management"],
  },
  {
    title: "Networking & IT Support",
    description: "Keeping systems and networks running smoothly.",
    items: [
      "IPv4 & IPv6",
      "IP Subnetting",
      "Network Administration",
      "Network Troubleshooting",
      "Hardware Troubleshooting",
      "Software Installation & Maintenance",
    ],
  },
  {
    title: "Tools & Technologies",
    description: "Tools I use in my daily workflow.",
    items: [
      "Git",
      "GitHub",
      "Visual Studio Code",
      "Postman",
      "Axios",
      "Zustand",
      "Windows",
    ],
  },
  {
    title: "Other Skills",
    description: "Practices that support good work.",
    items: [
      "Systems Analysis",
      "Software Testing",
      "Technical Documentation",
      "AI-assisted Development",
      "Problem-solving",
      "Attention to Detail",
    ],
  },
];

const certGroups = [
  {
    title: "Javascript Essentials 1",
    description: "Earners know the syntax of the core JavaScript; can work with variables, operators, flow control, and functions; know the basics of data types system; think algorithmically and can analyze problems using a programmatic conceptual apparatus; and can design, develop, and improve simple JavaScript programs",
    items: ["JavaScript", "Coding", "Fundamentals"]
  },
  {
    title: "Networking Basics",
    description: "Earner has knowledge of the types of networks, how they work, how devices send and receive data, the types of network cabling, how IP addresses find information on the Internet, how transport and applications operate, and has practiced building a home wireless network.",
    items: ["Networking", "Cisco", "Protocols","Network Media"],
  },
  {
    title: "Networking Devices And Initial Configuration",
    description: "Earner learned characteristics and benefits of cloud and virtualization, explored how to provide Internet Protocol (IP) addresses to devices, calculate an IP addressing scheme, configured Cisco devices to create a small network and tested for connectivity issues.",
    items: ["Networking", "Cisco Devices", "Cisco IOS","IPv4"],
  }

];

const experiences = [
  {
    role: "Junior Web Developer",
    company: "CDO2Cycles Marketing Corporation",
    type: "Work Experience",
    focus: ["React", "JavaScript", "Express", "MongoDB"],
    points: [
      "Assisted in developing web-based systems using modern web technologies.",
      "Worked with React, JavaScript, Express, and MongoDB.",
      "Collaborated with team members in implementing features and improving system functionality.",
      "Troubleshot issues and contributed to maintaining application functionality.",
      "Gained practical experience in full-stack web development and collaborative development workflows.",
    ],
  },
  {
    role: "IT Intern",
    company: "Department of Agriculture",
    type: "Internship",
    focus: [
      "Network Administration",
      "Technical Support",
      "Hardware & Software",
    ],
    points: [
      "Assisted with network administration and technical support.",
      "Troubleshot hardware, software, and network-related issues.",
      "Installed and updated software and performed basic hardware maintenance.",
      "Assisted in maintaining computer systems and network connectivity.",
      "Encoded, validated, and organized RSBSA forms and records.",
    ],
  },
  {
    role: "Freelance LiDAR Data Annotator",
    company: "Remotasks",
    type: "Freelance",
    focus: ["LiDAR Annotation", "Quality Review", "Remote Work"],
    points: [
      "Performed LiDAR data annotation tasks.",
      "Reviewed data carefully to maintain accuracy and consistency.",
      "Developed attention to detail and the ability to work independently.",
      "Followed task guidelines and quality standards.",
      "Gained experience working in a remote and self-managed environment.",
    ],
  },
  {
    role: "Virtual Assistant",
    company: "Home-Based",
    type: "Freelance",
    focus: [
      "Customer Engagement",
      "Sales and Marketing",
      "Client Communication",
      "Remote Work",
    ],
    points: [
      "Managed daily customer conversations and maintained positive client relationships.",
      "Promoted and sold digital content through personalized customer interactions.",
      "Identified customer interests and recommended relevant products and offers.",
      "Provided professional responses to customer inquiries.",
      "Maintained consistent sales efforts",
      "Adapted strategies based on customer preferences and responses.",
      "Developed strong multitasking, persuasion, and customer service skills.",
    ],
  },
];

const contactDetails = [
  {
    label: "Email",
    value: "esabarabar@gmail.com / byronabarabar29@gmail.com",
    href: "mailto:byronabarabar29@gmail.com",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path d="M4 6h16v12H4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m4 7 8 7 8-7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    value: "Click Here",
    href: "https://github.com/byronabarabar29-svg",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.1.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.46-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.35 1.08 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.28.1-2.66 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.7.11 2.5.33 1.9-1.29 2.74-1.02 2.74-1.02.55 1.38.2 2.41.1 2.66.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    value: "Click Here",
    href: "https://www.linkedin.com/in/byronjames29",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M6.94 8.5A1.56 1.56 0 1 0 6.94 5.38a1.56 1.56 0 0 0 0 3.12ZM5.6 9.75h2.68V19H5.6V9.75Zm4.35 0h2.57v1.26h.04c.36-.68 1.24-1.4 2.55-1.4 2.73 0 3.23 1.8 3.23 4.13V19h-2.68v-4.66c0-1.11-.02-2.54-1.55-2.54-1.56 0-1.8 1.21-1.8 2.46V19H9.95V9.75Z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Cagayan de Oro City, Philippines",
    href: "https://www.google.com/maps/place/Cagayan+de+Oro,+Misamis+Oriental",
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden="true"
      >
        <path
          d="M12 21s-6-5.4-6-10a6 6 0 1 1 12 0c0 4.6-6 10-6 10Z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="11" r="2.5" />
      </svg>
    ),
  },
];

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignClass =
    align === "center" ? "text-center items-center" : "text-left items-start";
  return (
    <div className={`flex flex-col gap-4 ${alignClass}`}>
      <p className="section-label">{eyebrow}</p>
      <h2 className="section-heading max-w-3xl">{title}</h2>
      {description ? (
        <p className="section-copy max-w-2xl">{description}</p>
      ) : null}
    </div>
  );
}

import {
  FaCheckCircle,
  FaFacebook,
  FaGithub,
  FaGoogle,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa";
import { FaChess } from "react-icons/fa";
import { LuCookingPot } from "react-icons/lu";
import { BiBook, BiLeaf } from "react-icons/bi";
import { BsJavascript, BsMusicNote } from "react-icons/bs";
import { GiConsoleController, GiPlantsAndAnimals } from "react-icons/gi";
import { PiTelevision } from "react-icons/pi";
import { SiSmart } from "react-icons/si";
import { RiReactjsFill } from "react-icons/ri";
import { DiMongodb, DiPython } from "react-icons/di";
import { TbBrandCSharp } from "react-icons/tb";
import { GrMysql } from "react-icons/gr";
import { CiLocationOn } from "react-icons/ci";
import ProfileImage from "./../assets/images/Profile.jpg";

const interests = [
  { icon: <FaChess />, label: "Chess", note: "Strategy and patience" },
  { icon: <LuCookingPot />, label: "Cooking", note: "Creative and hands-on" },
  { icon: <BiLeaf />, label: "Gardening", note: "Calm and rewarding" },
  {
    icon: <BsMusicNote />,
    label: "Guitar & Piano",
    note: "Music and expression",
  },
  {
    icon: <GiConsoleController />,
    label: "Video Games",
    note: "Fun and problem-solving",
  },
  { icon: <BiBook />, label: "Reading", note: "Learning and perspective" },
  {
    icon: <PiTelevision />,
    label: "Watching Movies",
    note: "Stories and ideas",
  },
  {
    icon: <GiPlantsAndAnimals />,
    label: "Tarantulas & Fish",
    note: "Caring for unique pets",
  },
];

const Index = () => {
  const handleContactSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const subject = form.get("subject") || "Portfolio inquiry";
    const message = form.get("message");

    const body = `Hi Byron,\n\n${message}\n\nFrom: ${name}\nEmail: ${email}`;
    const mailto = `mailto:your.email@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    e.currentTarget.reset();
  };

  return (
    <div className="bg-[var(--color-surface)]">
      {/* HERO */}
      <section id="home" className="relative overflow-hidden pt-28 md:pt-32">
        <div
          className="hero-dot-grid pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-sm bg-[#3a2a18]/60 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute bottom-0 left-0 h-64 w-64 rounded-sm bg-[#18222d]/70 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 md:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 lg:pb-28 lg:pt-10">
          <div className="max-w-2xl">
            <p className="section-label fade-rise">Hello, I&apos;m</p>
            <h1 className="fade-rise fade-rise-delay-1 mt-6 font-display text-[2.8rem] leading-[0.95] tracking-tight text-[var(--color-ink)] uppercase sm:text-5xl lg:text-[4.2rem]">
              Byron James
              <span className="block text-[var(--color-accent)]">
                Abarabar
              </span>
            </h1>
            <p className="fade-rise fade-rise-delay-2 mt-5 font-display text-base font-semibold tracking-[0.14em] uppercase text-[var(--color-accent)] sm:text-lg">
              IT Graduate &amp; Junior Web Developer
            </p>
            <p className="fade-rise fade-rise-delay-2 mt-4 max-w-xl text-base leading-8 text-[#93a1b0] sm:text-[1.05rem]">
              Building, learning, and solving one problem at a time.
            </p>
            <p className="fade-rise fade-rise-delay-3 mt-6 max-w-xl text-[1.02rem] leading-8 text-[var(--color-muted)]">
              I build practical web applications, solve technical problems, and
              continuously learn how technology can make everyday work easier.
            </p>

            <div className="mt-10">
              <p className="text-[20px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                Personal Links
              </p>

              <div className="mt-10 flex flex-row gap-10">
                <a
                  href="https://github.com/byronabarabar29-svg"
                  rel="noopener norefferer"
                  target="_blank"
                  className="hover:border-opacity-50 transition-all border-2 rounded-lg p-1 hover:border-[#263241]"
                >
                  <FaGithub size={30} />
                </a>

                <a
                  href="https://www.facebook.com/Noryb1129"
                  rel="noopener norefferer"
                  target="_blank"
                  className="hover:border-opacity-50 transition-all border-2 rounded-lg p-1 hover:border-[#263241]"
                >
                  <FaFacebook size={30} />
                </a>

                <a
                  href="#contact"
                  className="hover:border-opacity-50 transition-all border-2 rounded-lg p-1 hover:border-[#263241]"
                >
                  <FaGoogle size={30} />
                </a>

                <a
                  href="https://t.me/yourusername/zxcki29"
                  rel="noopener norefferer"
                  target="_blank"
                  className="hover:border-opacity-50 transition-all border-2 rounded-lg p-1 hover:border-[#263241]"
                >
                  <FaTelegram size={30} />
                </a>

                <a
                  href="https://www.linkedin.com/in/byronjames29/"
                  rel="noopener norefferer"
                  target="_blank"
                  className="hover:border-opacity-50 transition-all border-2 rounded-lg p-1 hover:border-[#263241]"
                >
                  <FaLinkedin size={30} />
                </a>
              </div>
            </div>

            <div className="fade-rise fade-rise-delay-4 mt-9 flex flex-wrap items-center gap-4">
              <a href="#about" className="btn-primary-soft">
                More About Me
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12h14m-6-5 5 5-5 5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a href="#contact" className="btn-outline-soft">
                Get in Touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-[#93a1b0]">
              <span className="inline-flex items-center gap-2">
                <CiLocationOn size={20} />
                Cagayan de Oro City, Philippines
              </span>
            </div>
          </div>

          {/* Profile card / placeholder */}
          <figure className="relative mx-auto w-full max-w-md lg:max-w-none">
            {/* Single offset accent frame */}
            <div
              className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-[var(--color-accent)] opacity-40 sm:translate-x-3 sm:translate-y-3"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-lg border border-[#263241] bg-[#121a23] shadow-[0_28px_70px_-30px_rgba(0,0,0,0.7)]">
              <img
                src={ProfileImage}
                alt="Portrait of [Your Name]"
                className="aspect-[4/5] w-full object-cover object-top"
              />

              <figcaption className="border-t border-[#263241] px-5 py-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                  Summary
                </p>
                <p className="mt-1 text-sm text-[#b7c3cf]">
                  A fresh Information Technology graduate and aspiring IT
                  professional with experience in web development, technical
                  support, networking, and customer service
                </p>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="border-y border-[var(--color-line)] bg-[#121a23] py-20 md:py-28"
      >
        <div className="mx-auto grid max-w-6xl gap-14 px-5 md:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
          <div>
            <SectionHeading eyebrow="About" title="A little about myself." />
            <div className="mt-8 space-y-5 text-[1.02rem] leading-8 text-[var(--color-muted)]">
              <p>
                I am a fresh Information Technology graduate from the University
                of Science and Technology of Southern Philippines, based in
                Cagayan de Oro City, Philippines.
              </p>
              <p>
                I Like Solving Problems , Identify Errors and I am constantly
                curious to learn
              </p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-accent)]">
                {" "}
                Main Technologies
              </p>
              <div className="flex flex-row justify-between">
                <RiReactjsFill size={50} /> <DiMongodb size={50} />{" "}
                <BsJavascript size={50} /> <FaGithub size={50} />{" "}
                <GrMysql size={50} /> <TbBrandCSharp size={50} />{" "}
                <DiPython size={50} />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:max-w-md">
              <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
                <p className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                  BSIT
                </p>
                <p className="mt-1 text-sm text-[#93a1b0]">Fresh graduate</p>
              </div>
              <div className="rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-4">
                <p className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                  CDO
                </p>
                <p className="mt-1 text-sm text-[#93a1b0]">
                  Based in the Philippines
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#93a1b0]">
              What I bring to the table
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {strengths.map((item) => (
                <div key={item.title} className="surface-card p-5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                    {item.icon}
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-[var(--color-ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="interests"
        className="border-y border-[var(--color-line)] bg-[#121a23] py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Beyond technology"
                title="My Hobbies"
                description="Outside of technology, I enjoy activities that challenge my mind, encourage creativity, and help me appreciate the little things in life."
              />
              <div className="mt-8 rounded-md border border-[#2a3a3a] bg-[#141d1c] p-6 md:p-7">
                <p className="text-[1.02rem] leading-8 text-[#b6c5c2]">
                  I enjoy meaningful conversations, mental challenges, and
                  learning from the people around me.
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {interests.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-md border border-[var(--color-line)] bg-[var(--color-surface)] p-5"
                >
                  <span className="mt-0.5 inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-sm bg-[#121a23] text-[var(--color-accent)] ring-1 ring-[#e6ebef]">
                    {item.icon}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-[var(--color-ink)]">
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-[#93a1b0]">
                      {item.note}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Skills"
              title="Tools and technologies I work with"
              description="A practical set of skills I've built through school, hands-on projects, and real work experience."
            />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="surface-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#93a1b0]">
                      {group.description}
                    </p>
                  </div>
                  <span className="mt-1 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm bg-[#1a2330] text-[var(--color-accent)]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        d="m7 8-4 4 4 4M17 8l4 4-4 4M13 6l-2 12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span key={item} className="tag-badge">
                      <span className="tag-dot" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="border-y border-[var(--color-line)] bg-[#0e141b] py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Experience"
            title="Work Experience"
            description="Hands-on roles that helped me build practical skills, work with others, and handle real-world problems."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-10">
            <aside className="surface-card h-fit p-6 lg:sticky lg:top-28">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                At a glance
              </p>
              <p className="mt-4 font-display text-2xl font-semibold uppercase tracking-tight text-[var(--color-ink)]">
                Real work, real lessons.
              </p>
              <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
                Each role gave me a different kind of experience, from building
                web features to supporting systems and handling detail-heavy
                work.
              </p>

              <div className="mt-6 space-y-4 border-t border-[var(--color-line)] pt-6">
                {experiences.map((exp, index) => (
                  <div key={exp.role} className="flex gap-4">
                    <span className="font-display text-sm font-semibold text-[var(--color-accent)]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-ink)]">
                        {exp.role}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-[#8f9aa8]">
                        {exp.company}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <div className="relative">
              <div
                className="absolute left-[15px] top-3 bottom-3 w-px bg-[#263241]"
                aria-hidden="true"
              />
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <article key={exp.role} className="relative pl-12">
                    <span
                      className="absolute left-0 top-8 flex h-8 w-8 items-center justify-center rounded-sm border border-[#3a4654] bg-[#121a23] text-[var(--color-accent)] shadow-[0_0_0_4px_#0e141b]"
                      aria-hidden="true"
                    >
                      <span className="font-display text-[11px] font-bold">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </span>

                    <div className="surface-card group overflow-hidden p-0">
                      <div className="border-b border-[var(--color-line)] bg-[#141c26] px-6 py-5 md:px-7">
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="inline-flex rounded-sm bg-[var(--color-accent-soft)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--color-accent-ink)]">
                                {exp.type}
                              </span>
                            </div>
                            <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)]">
                              {exp.role}
                            </h3>
                            <p className="mt-2 flex items-center gap-2 text-[0.95rem] font-medium text-[#b7c3cf]">
                              <span
                                className="inline-block h-1.5 w-1.5 rounded-sm bg-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                              {exp.company}
                            </p>
                          </div>
                          <div className="hidden sm:block text-right">
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#7f8c9a]">
                              Role
                            </p>
                            <p className="mt-2 font-display text-lg font-semibold text-[#d7dde5]">
                              {String(index + 1).padStart(2, "0")}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-6 md:px-7">
                        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7f8c9a]">
                          Key responsibilities
                        </p>
                        <ul className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                          {exp.points.map((point) => (
                            <li
                              key={point}
                              className="flex gap-3 text-sm leading-7 text-[var(--color-muted)]"
                            >
                              <span
                                className="mt-2.5 h-1.5 w-1.5 flex-shrink-0 rounded-sm bg-[var(--color-accent)]"
                                aria-hidden="true"
                              />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-6 border-t border-[var(--color-line)] pt-5">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#7f8c9a]">
                            Focus areas
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {exp.focus.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center rounded-sm border border-[#2d3a48] bg-[#101821] px-3 py-1.5 text-xs font-medium text-[#c8d2dc]"
                              >
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>  {/* END OF EXPERIENCES */}
    

      {/* EDUCATION */}
      <section id="education" className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <SectionHeading
            eyebrow="Education"
            title="My academic foundation"
            description="Where I built the fundamentals that support my work in IT and web development."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <article className="surface-card relative overflow-hidden p-8 md:p-10">
              <div
                className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-sm bg-[#1a2524]"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-sm bg-[var(--color-accent-soft)] px-3 py-1.5 text-xs font-semibold tracking-wide text-[var(--color-accent-ink)]">
                  <span
                    className="h-1.5 w-1.5 rounded-sm bg-[var(--color-accent)]"
                    aria-hidden="true"
                  />
                  Fresh Graduate
                </div>
                <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
                  Bachelor of Science in Information Technology
                </h3>
                <p className="mt-3 text-base font-medium text-[#b7c3cf]">
                  University of Science and Technology of Southern Philippines
                  (USTP)
                </p>
                <p className="mt-6 max-w-2xl text-[1.02rem] leading-8 text-[var(--color-muted)]">
                  Developed foundational knowledge and practical skills in
                  programming, web development, database management, networking,
                  systems analysis, and information technology support.
                </p>
              </div>
            </article>

            <div className="surface-card p-8 md:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#93a1b0]">
                What I focused on
              </p>
              <ul className="mt-6 space-y-4">
                {[
                  "Programming and web development fundamentals",
                  "Database management and data handling",
                  "Networking and IT support",
                  "Systems analysis and problem-solving",
                  "Working on practical, hands-on tasks",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-[0.95rem] leading-7 text-[var(--color-muted)]"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-sm bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        aria-hidden="true"
                      >
                        <path
                          d="m5 12 4 4 10-9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* CERTIFICATIONS */}
      <section id="skills" className="py-10 md:py-10">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Certifications"
              title="Certifications"
              description="A practical set of Cerficiations i have gathered throughout my learning journey"
            />
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {certGroups.map((group) => (
              <div key={group.title} className="surface-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--color-ink)]">
                      {group.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#93a1b0]">
                      {group.description}
                    </p>
                  </div>
                  <span className="mt-1 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-sm bg-[#1a2330] text-[var(--color-accent)]">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        d="m7 8-4 4 4 4M17 8l4 4-4 4M13 6l-2 12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span key={item} className="tag-badge">
                      <span className="tag-dot" aria-hidden="true" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="relative overflow-hidden rounded-3xl border border-[#2f3f3d] bg-[linear-gradient(135deg,#141c24_0%,#121a23_45%,#101720_100%)] px-8 py-14 md:px-14 md:py-16">
            <div
              className="pointer-events-none absolute top-0 right-0 p-8 font-display text-[10rem] leading-none text-[#2a3642]/70 select-none"
              aria-hidden="true"
            >
              <SiSmart />
            </div>
            <div className="relative max-w-3xl">
              <p className="section-label">Personal philosophy</p>
              <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
                Always moving forward.
              </h2>
              <blockquote className="mt-8 font-display text-2xl leading-snug tracking-tight text-[var(--color-accent-ink)] sm:text-3xl">
                Keep moving forward.
              </blockquote>
              <p className="mt-6 max-w-2xl text-[1.02rem] leading-8 text-[var(--color-muted)]">
                One of the things I believe in is that growth does not require
                having everything figured out immediately. What matters is being
                willing to learn, improve, and take the next step. Every
                challenge, mistake, and experience is an opportunity to become
                better than I was yesterday.
              </p>
              <p className="mt-8 text-sm font-medium text-[#93a1b0]">
                A reminder I try to live by
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="border-t border-[var(--color-line)] bg-[#121a23] py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Let’s connect"
                description="I am open to opportunities where I can learn, contribute, and grow as an IT professional. Whether it is about technology, work opportunities, or simply connecting, feel free to reach out."
              />

              <div className="mt-10 space-y-4">
                {contactDetails.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.href.startsWith("http") ? "noreferrer" : undefined
                    }
                    className="group flex items-start gap-4 rounded-md border border-transparent p-3 -mx-3 transition-colors hover:border-[var(--color-line)] hover:bg-[var(--color-surface)]"
                  >
                    <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-md bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                      {item.icon}
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#93a1b0]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-[0.98rem] font-medium text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors">
                        {item.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>

              <p className="mt-10 max-w-sm text-sm leading-7 text-[#93a1b0]">
                Prefer email? You can also reach me directly at{" "}
                <span className="font-medium text-[var(--color-ink)]">
                  esabarabar@gmail.com / byronabarabar29@gmail.com
                </span>
                .
              </p>
            </div>

            <div className="surface-card p-6 md:p-8 bg-[#121a23]">
              <div className="mb-6">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--color-ink)]">
                  Send a message
                </h3>
                <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                  Fill out the form below and it will open your email app with
                  the message ready to send.
                </p>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-[#d7dde5]">
                      Full name
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className="w-full rounded-md border border-[#344252] bg-[var(--color-surface)] px-4 py-3 text-[0.95rem] text-[var(--color-ink)] placeholder:text-[#6f7c8a] outline-none transition focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[rgba(196,122,44,0.12)]"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-[#d7dde5]">
                      Email address
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className="w-full rounded-md border border-[#344252] bg-[var(--color-surface)] px-4 py-3 text-[0.95rem] text-[var(--color-ink)] placeholder:text-[#6f7c8a] outline-none transition focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[rgba(196,122,44,0.12)]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#d7dde5]">
                    Subject
                  </span>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What would you like to talk about?"
                    className="w-full rounded-md border border-[#344252] bg-[var(--color-surface)] px-4 py-3 text-[0.95rem] text-[var(--color-ink)] placeholder:text-[#6f7c8a] outline-none transition focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[rgba(196,122,44,0.12)]"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-[#d7dde5]">
                    Message
                  </span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    placeholder="Write your message here..."
                    className="w-full resize-y rounded-md border border-[#344252] bg-[var(--color-surface)] px-4 py-3 text-[0.95rem] leading-7 text-[var(--color-ink)] placeholder:text-[#6f7c8a] outline-none transition focus:border-[var(--color-accent)] focus:ring-4 focus:ring-[rgba(196,122,44,0.12)]"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button type="submit" className="btn-primary-soft">
                    Send Message
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      aria-hidden="true"
                    >
                      <path
                        d="M22 2 11 13M22 2 15 22l-4-9-9-4 20-7Z"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  <p className="text-sm text-[#93a1b0]">
                    No backend needed this uses your mail app.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
