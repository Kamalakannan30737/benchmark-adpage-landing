// import React from "react";

// const FEATURES = [
//   {
//     icon: "⚡",
//     color: "#6c63ff",
//     bg: "rgba(108,99,255,.08)",
//     title: "AI-Powered Automation",
//     desc: "Let Nexora handle repetitive workflows so your team stays focused on high-impact work.",
//   },
//   {
//     icon: "🔒",
//     color: "#22c55e",
//     bg: "rgba(34,197,94,.08)",
//     title: "Enterprise-Grade Security",
//     desc: "SOC 2 compliant with end-to-end encryption, SSO, and role-based access control built in.",
//   },
//   {
//     icon: "📊",
//     color: "#f5c842",
//     bg: "rgba(245,200,66,.1)",
//     title: "Real-Time Analytics",
//     desc: "Live dashboards and custom reports that give your team clarity at every stage of growth.",
//   },
//   {
//     icon: "🔗",
//     color: "#ff6584",
//     bg: "rgba(255,101,132,.08)",
//     title: "200+ Integrations",
//     desc: "Plug into Slack, Notion, GitHub, Stripe and more — no engineering lift required.",
//   },
//   {
//     icon: "🌍",
//     color: "#06b6d4",
//     bg: "rgba(6,182,212,.08)",
//     title: "Global Collaboration",
//     desc: "Work across time zones with async-friendly tools and smart notification controls.",
//   },
//   {
//     icon: "🚀",
//     color: "#a855f7",
//     bg: "rgba(168,85,247,.08)",
//     title: "One-Click Deployment",
//     desc: "Ship features faster with automated CI/CD pipelines and zero-downtime deployments.",
//   },
// ];

// export default function Features() {
//   return (
//     <>
//       <style>{`
//         #features {
//           padding: clamp(64px, 10vw, 112px) clamp(1.25rem, 5vw, 4rem);
//           background: #ffffff;
//         }
//         .section-tag {
//           display: inline-flex; align-items: center; gap: 8px;
//           padding: 5px 14px; border-radius: 50px;
//           border: 1px solid rgba(108,99,255,.22); background: rgba(108,99,255,.06);
//           font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: #6c63ff;
//           font-family: 'Outfit', sans-serif; margin-bottom: 16px;
//         }
//         .section-title {
//           font-family: 'Syne', sans-serif; font-weight: 800;
//           font-size: clamp(28px, 4.5vw, 52px); color: #0d0d1a;
//           line-height: 1.1; margin-bottom: 14px;
//         }
//         .section-sub {
//           font-family: 'Outfit', sans-serif;
//           font-size: clamp(14px, 1.8vw, 16px); color: #6b6b8a;
//           line-height: 1.6; max-width: 520px;
//           margin-bottom: clamp(40px, 6vw, 64px);
//         }
//         .features-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
//           gap: clamp(16px, 2.5vw, 24px);
//         }
//         .feat-card {
//           padding: clamp(20px, 3vw, 28px);
//           border-radius: 16px;
//           border: 1px solid rgba(108,99,255,.1);
//           background: #fafafa;
//           transition: transform 0.25s, box-shadow 0.25s, border-color 0.25s;
//         }
//         .feat-card:hover {
//           transform: translateY(-4px);
//           box-shadow: 0 12px 36px rgba(108,99,255,.1);
//           border-color: rgba(108,99,255,.22);
//         }
//         .feat-icon {
//           width: 44px; height: 44px; border-radius: 12px;
//           display: flex; align-items: center; justify-content: center;
//           font-size: 20px; margin-bottom: 16px;
//         }
//         .feat-title {
//           font-family: 'Syne', sans-serif; font-weight: 700;
//           font-size: clamp(15px, 2vw, 17px); color: #0d0d1a; margin-bottom: 8px;
//         }
//         .feat-desc {
//           font-family: 'Outfit', sans-serif;
//           font-size: clamp(13px, 1.5vw, 14px); color: #6b6b8a; line-height: 1.6;
//         }
//       `}</style>

//       <section id="features">
//         <span className="section-tag">✦ About Us</span>
//         <h2 className="section-title">Empowering Careers Through Quality Education</h2>
//         <p className="section-sub">
//           Benchmark Education is a trusted overseas education consultancy offering expert admission guidance,
//           career counseling, and university selection support to help students achieve academic goals with personalized 
//           assistance and smooth application process.
//         </p>
//         <div className="features-grid">
//           {FEATURES.map((f, i) => (
//             <div className="feat-card" key={i}>
//               <div className="feat-icon" style={{ background: f.bg }}>{f.icon}</div>
//               <div className="feat-title">{f.title}</div>
//               <div className="feat-desc">{f.desc}</div>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }


import React from "react";


const COURSES = [
  {
    title: "DIPLOMA IN AI INTEGRATED DIGITAL MARKETING",
    img:"",
    duration: "6 Months",
    desc: "Learn digital marketing with AI tools, automation, and real-world campaign experience.",
    link: "https://www.benchmarkedu.in/courses"
  },
   {
     title: "B.Voc IN AI DIGITAL MARKETING & E-COMMERCE",
     img:"",
     duration: "3 Years",
     desc: "Industry-integrated degree with AI, internships, and real-world projects.",
     link: "https://www.benchmarkedu.in/courses"
   },
  {
    title: "PYTHON FULL STACK DEVELOPER",
    img: "",
    duration: "3 Months",
    desc: "Learn full stack development with Python, Django, and real-time projects.",
    link: "https://www.benchmarkedu.in/courses"
  },
  {
    title: "AI INTEGRATED GRAPHIC DESIGN",
    img:  "",
    duration: "4 Months",
    desc: "Master graphic design with AI tools and build a professional portfolio.",
    link: "https://www.benchmarkedu.in/courses"
  },
  {
    title: "UI/UX DESIGN MASTERCLASS",
    img:"",
    duration: "5 Months",
    desc: "Design intuitive interfaces and user experiences with modern tools.",
    link: "https://www.benchmarkedu.in/courses"
  },
  {
    title: "DATA ANALYTICS WITH AI",
    img:"",
    duration: "6 Months",
    desc: "Analyze data with AI tools and gain real-world insights skills.",
    link: "https://www.benchmarkedu.in/courses"
  }
];

export default function Courses() {
  return (
    <>
      <style>{`
        #courses {
          padding: 80px 4rem;
          background: #f5f6fa;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }

        .course-card {
          background: #fff;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 6px 20px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .course-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 35px rgba(0,0,0,0.15);
        }

        .course-img {
          width: 100%;
          height: 200px;
          object-fit: cover;
        }

        .course-body {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .duration {
          font-size: 13px;
          color: #6c63ff;
          margin-bottom: 10px;
        }

        .title {
          font-size: 18px;
          font-weight: 700;
          color: #0d0d1a;
          margin-bottom: 10px;
          line-height: 1.3;
        }

        .desc {
          font-size: 14px;
          color: #6b6b8a;
          line-height: 1.5;
          margin-bottom: 20px;
        }

        .btn {
          margin-top: auto;
          padding: 12px;
          border-radius: 8px;
          background: linear-gradient(135deg, #6c63ff, #ff6584);
          color: white;
          border: none;
          cursor: pointer;
          font-size: 14px;
          transition: 0.3s;
        }

        .btn:hover {
          transform: translateX(4px);
          box-shadow: 0 6px 20px rgba(108,99,255,0.4);
        }

        /* 🔥 RESPONSIVE */
        @media (max-width: 1024px) {
          .courses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          #courses {
            padding: 60px 20px;
          }

          .courses-grid {
            grid-template-columns: 1fr;
          }

          .title {
            font-size: 16px;
          }
        }
      `}</style>

      <section id="courses">
        <div className="courses-grid">
          {COURSES.map((course, index) => (
            <div className="course-card" key={index}>
              
              <img src={course.img} alt="" className="course-img" />

              <div className="course-body">
                <div className="duration">⏱ {course.duration}</div>

                <div className="title">{course.title}</div>

                <div className="desc">{course.desc}</div>

                <button
                  className="btn"
                  onClick={() => window.open(course.link, "_blank")}
                >
                  Read More →
                </button>
              </div>

            </div>
          ))}
        </div>
      </section>
    </>
  );
}