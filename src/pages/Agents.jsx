// import React from "react";
// import "./Agents.css";

// const agents = [
//   {
//     id: 1,
//     name: "Samarth Burkule",
//     title: "Senior Land Agent",
//     email: "samarth@landlink.com",
//     phone: "+91 98765 43210",
//      image: "https://randomuser.me/api/portraits/men/32.jpg",
 
//     desc: "Specialist in rural and agricultural land records with 10+ years of experience.",
//   },
//   {
//     id: 2,
//     name: "Vaishnavi Salvi",
//     title: "Urban Property Consultant",
//     email: "vaishnavi@landlink.com",
//     phone: "+91 91234 56789",
//     image: "https://randomuser.me/api/portraits/women/44.jpg",
//     desc: "Expert in urban land documentation and registration assistance.",
//   },
//   {
//     id: 3,
//     name: "Parikshit Urkande",
//     title: "Legal Advisor",
//     email: "parikshit@landlink.com",
//     phone: "+91 90012 34567",
//     image: "https://randomuser.me/api/portraits/men/52.jpg",
//     desc: "Provides legal support for land ownership transfer and title verification.",
//   },
//   // {
//   //   id: 4,
//   //   name: "Priya Nair",
//   //   title: "Land Record Analyst",
//   //   email: "priya@landlink.com",
//   //   phone: "+91 99876 54321",
//   //   image: "https://randomuser.me/api/portraits/women/65.jpg",
//   //   desc: "Helps clients locate and verify digital land records efficiently.",
//   // },
// ];

// function Agents() {
//   return (
//     <div className="agents-page">
//       <div className="agents-header">
//         <h2>Meet Our Agents</h2>
//         <p>
//           Our dedicated land record professionals are here to help you navigate
//           every step of your property journey with trust and transparency.
//         </p>
//       </div>

//       <div className="agents-grid">
//         {agents.map((agent) => (
//           <div className="agent-card" key={agent.id}>
//             <img src={agent.image} alt={agent.name} className="agent-img" />
//             <h3>{agent.name}</h3>
//             <p className="agent-title">{agent.title}</p>
//             <p className="agent-desc">{agent.desc}</p>
//             <div className="agent-contact">
//               <p><strong>Email:</strong> {agent.email}</p>
//               <p><strong>Phone:</strong> {agent.phone}</p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Agents;

import React from "react";

const agents = [
  {
    id: 1,
    name: "Samarth Burkule",
    title: "Founder & Lead Land Consultant",
    email: "samarth@landlink.com",
    phone: "+91 98765 12345",
    image: "/images/Samarth.jpg",
    desc: "Specialist in digital land record management and verification systems.",
  },
  {
    id: 2,
    name: "Parikshit Urkande",
    title: "Senior Land Agent",
    email: "parikshit@landlink.com",
    phone: "+91 98765 43210",
    image: "/images/Parikshit.jpg",
    desc: "Specialist in rural and agricultural land records with 10+ years of experience.",
  },
  {
    id: 3,
    name: "Vaishnavi Salvi",
    title: "Urban Property Consultant",
    email: "vaishnavi@landlink.com",
    phone: "+91 91234 56789",
    image: "/images/Vaishnavi.jpg",
    desc: "Expert in urban land documentation and registration assistance.",
  },
 
];

function Agents() {
  const styles = {
    page: {
      backgroundColor: "#f9fafb",
      padding: "60px 20px",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      textAlign: "center",
      marginBottom: "40px",
    },
    title: {
      fontSize: "36px",
      fontWeight: "bold",
      color: "#1f2937",
      marginBottom: "10px",
    },
    subtitle: {
      color: "#4b5563",
      fontSize: "16px",
      maxWidth: "600px",
      margin: "0 auto",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "30px",
      maxWidth: "1100px",
      margin: "0 auto",
    },
    card: {
      backgroundColor: "white",
      borderRadius: "16px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      textAlign: "center",
      padding: "25px",
      transition: "transform 0.3s, box-shadow 0.3s",
    },
    cardHover: {
      transform: "translateY(-5px)",
      boxShadow: "0 8px 18px rgba(0, 0, 0, 0.15)",
    },
    image: {
      width: "100px",
      height: "100px",
      borderRadius: "50%",
      objectFit: "cover",
      marginBottom: "15px",
      border: "3px solid #e0e7ff",
    },
    name: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#111827",
    },
    role: {
      color: "#4f46e5",
      fontWeight: "600",
      marginBottom: "10px",
    },
    desc: {
      fontSize: "14px",
      color: "#6b7280",
      marginBottom: "12px",
    },
    contact: {
      fontSize: "14px",
      color: "#374151",
      lineHeight: "1.5",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.title}>Meet Our Agents</h2>
        <p style={styles.subtitle}>
          Our trusted professionals are here to guide you through every step of
          your property journey with integrity and expertise.
        </p>
      </div>

      <div style={styles.grid}>
        {agents.map((agent) => (
          <div
            key={agent.id}
            style={styles.card}
            onMouseEnter={(e) =>
              Object.assign(e.currentTarget.style, styles.cardHover)
            }
            onMouseLeave={(e) =>
              Object.keys(styles.cardHover).forEach(
                (key) => (e.currentTarget.style[key] = "")
              )
            }
          >
            <img src={agent.image} alt={agent.name} style={styles.image} />
            <h3 style={styles.name}>{agent.name}</h3>
            <p style={styles.role}>{agent.title}</p>
            <p style={styles.desc}>{agent.desc}</p>
            <div style={styles.contact}>
              <p>
                <strong>Email:</strong> {agent.email}
              </p>
              <p>
                <strong>Phone:</strong> {agent.phone}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Agents;