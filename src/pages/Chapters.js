import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Chapters() {
  const navigate = useNavigate();

  const data = {
    6: {
      Science: ["Food", "Components of Food", "Sorting Materials"],
      Maths: ["Knowing Numbers", "Whole Numbers"],
      English: ["Honeysuckle", "A Pact with the Sun"]
    },
    7: {
      Science: ["Nutrition in Plants", "Heat", "Acids & Bases"],
      Maths: ["Integers", "Fractions"],
      English: ["Honeycomb"]
    },
    8: {
      Science: ["Crop Production", "Microorganisms", "Coal & Petroleum"],
      Maths: ["Rational Numbers", "Linear Equations"],
      English: ["Honeydew"]
    },
    9: {
      Science: ["Matter in Our Surroundings", "Atoms & Molecules"],
      Maths: ["Number Systems", "Polynomials"],
      English: ["Beehive"]
    },
    10: {
      Science: ["Life Processes", "Chemical Reactions"],
      Maths: ["Real Numbers", "Quadratic Equations"],
      English: ["First Flight"]
    },
    11: {
      Science: ["Cell Structure", "Thermodynamics"],
      Maths: ["Sets", "Relations & Functions"],
      English: ["Hornbill"]
    },
    12: {
      Science: ["Electrochemistry", "Biotechnology"],
      Maths: ["Matrices", "Determinants"],
      English: ["Flamingo"]
    }
  };

  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);

  return (
    <div style={container}>
      <h1>📚 SmartNotes Learning Path</h1>

      {/* CLASS SELECTION */}
      <h2>Select Class</h2>
      <div style={grid}>
        {Object.keys(data).map((cls) => (
          <Card
            key={cls}
            text={`Class ${cls}`}
            active={selectedClass === cls}
            onClick={() => {
              setSelectedClass(cls);
              setSelectedSubject(null);
            }}
          />
        ))}
      </div>

      {/* SUBJECT SELECTION */}
      {selectedClass && (
        <>
          <h2>Select Subject</h2>
          <div style={grid}>
            {Object.keys(data[selectedClass]).map((sub) => (
              <Card
                key={sub}
                text={sub}
                active={selectedSubject === sub}
                onClick={() => setSelectedSubject(sub)}
              />
            ))}
          </div>
        </>
      )}

      {/* CHAPTER SELECTION */}
      {selectedSubject && (
        <>
          <h2>Chapters</h2>
          <div style={chapterBox}>
            {data[selectedClass][selectedSubject].map((ch, i) => (
              <div
                key={i}
                style={chapter}
                onClick={() =>
                  navigate("/notes", {
                    state: {
                      class: selectedClass,
                      subject: selectedSubject,
                      chapter: ch
                    }
                  })
                }
              >
                {ch}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function Card({ text, onClick, active }) {
  return (
    <div
      onClick={onClick}
      style={{
        ...card,
        background: active
          ? "linear-gradient(135deg,#6a11cb,#2575fc)"
          : "#f2f3ff",
        color: active ? "white" : "black"
      }}
    >
      {text}
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const container = {
  padding: 30
};

const grid = {
  display: "flex",
  gap: 15,
  flexWrap: "wrap",
  marginBottom: 20
};

const card = {
  padding: 20,
  borderRadius: 15,
  cursor: "pointer",
  fontWeight: "bold",
  boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  transition: "0.3s"
};

const chapterBox = {
  marginTop: 10
};

const chapter = {
  padding: 12,
  marginBottom: 8,
  background: "#eef",
  borderRadius: 8,
  cursor: "pointer"
};

export default Chapters;
