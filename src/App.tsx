import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";
function App() {
  const [rout, setRout] = useState([]);
  const [changes, setChanges] = useState("");
  const [currExam, setCurrExam] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/v1/exam/routine/create", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify({
        examId: "689305539162b24037ec8ec8",
      }),
    })
      .then((res) => res.json()) // Convert response to JSON
      .then((data) => {
        console.log(data.data); // Your fetched data
        setRout(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
      });
  }, []);

  const handleSingleExam = (event) => {
    if (event.key === "Enter") {
      const items = changes.split(",");

      currExam.shift = items[1];
      currExam.examDate = items[0];
      currExam.className = items[2];
      currExam.subjectName = items[3];
      fetch("http://localhost:5000/api/v1/exam/routine/update", {
        method: "POST",
        headers: {
          "Content-type": "application/json",
        },
        body: JSON.stringify({
          examId: "689305539162b24037ec8ec8",
          currExam,
        }),
      })
        .then((res) => res.json()) // Convert response to JSON
        .then((data) => {
          console.log(data.data); // Your fetched data
          setRout(data.data);
          setLoading(false);
        });
      console.log(currExam);
    }
  };

  if (loading) {
    return <div>Jakir is loading..</div>;
  }
  //   [
  //     "date-1-morning",
  //     "date-2-morning",
  //     "date-3-morning",
  //     "date-4-morning",
  //     "date-5-morning",
  //     "date-6-morning",
  //     "date-7-morning",
  //     "date-8-morning",
  //     "date-9-morning",
  //     "date-10-morning",
  //     "date-11-morning",
  //   ],
  //   [
  //     {
  //       shiftName: "morning",
  //       shiftClasses: [
  //         "1",
  //         "2",
  //         "3",
  //         "4",
  //         "5",
  //         "6",
  //         "7",
  //         "8",
  //         "9",
  //         "10",
  //         "11",
  //         "12",
  //       ],
  //     },
  //     [
  //       {
  //         examDate: "date-1-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-1-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GM",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 1",
  //           },
  //           {
  //             examDate: "date-1-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BIO",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-2-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-2-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 1",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PHY",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 2",
  //           },
  //           {
  //             examDate: "date-2-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GM",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-3-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-3-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PHY",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 2",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-3-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-4-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-4-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 2",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 2",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PHY",
  //           },
  //           {
  //             examDate: "date-4-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-5-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-5-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 1",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BIO",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GM",
  //           },
  //           {
  //             examDate: "date-5-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 1",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-6-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-6-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GM",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-6-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 2",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-7-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-7-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PEH",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "GS",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 1",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 2",
  //           },
  //           {
  //             examDate: "date-7-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-8-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-8-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "MATH",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BGS",
  //           },
  //           {
  //             examDate: "date-8-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 1",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-9-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-9-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "RME",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "DRAW",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BAN 2",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ICT",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "CHEM",
  //           },
  //           {
  //             examDate: "date-9-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 2",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-10-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-10-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "CHEM",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "CHEM",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 1",
  //           },
  //           {
  //             examDate: "date-10-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "PHY",
  //           },
  //         ],
  //       },
  //       {
  //         examDate: "date-11-morning",
  //         examClasses: [
  //           {
  //             examDate: "date-11-morning",
  //             className: "1",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "2",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "3",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "4",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "5",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "6",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "7",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "8",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "9",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BIO",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "10",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "ENG 1",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "11",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "BIO",
  //           },
  //           {
  //             examDate: "date-11-morning",
  //             className: "12",
  //             shift: "morning",
  //             examId: "689305539162b24037ec8ec8",
  //             routineType: "shiftwise",
  //             subjectName: "CHEM",
  //           },
  //         ],
  //       },
  //     ],
  //   ],
  // ];

  return (
    <>
      <div className="h-[300px] overflow-x-scroll scrollbar-hide w-11/12 mt-20 mx-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          <thead>
            <tr className="sticky top-0 z-10 bg-[#17313E] py-4">
              <th className="text-center text-white">Class Names</th>
              {rout[0][0].examDates.map((item, indx) => (
                <td className="text-center font-bold" key={indx}>
                  <input
                    type="text"
                    className="focus:border-1 focus:outline-0 border-gray-200 hover:cursor-pointer text-white w-22 text-center py-2 px-1 rounded-md"
                    defaultValue={item}
                  />
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {rout[0][1].map(
              (item, indx) =>
                item.visible && (
                  <tr key={indx}>
                    <td>{item.className}</td>
                    {item.exams.map((item2, indx2) => (
                      <td className="text-center font-bold" key={indx2}>
                        <input
                          type="text"
                          className="focus:border-1 focus:outline-0 border-gray-200 hover:cursor-pointer w-20 text-center py-2 px-1 rounded-md"
                          defaultValue={item2.subjectName}
                          onChange={(e) => {
                            setCurrExam(item2);
                            setChanges(e.target.value);
                          }}
                          onKeyDown={handleSingleExam}
                        />
                      </td>
                    ))}
                  </tr>
                )
            )}
          </tbody>
        </table>
      </div>

      <div className="h-[300px] overflow-x-scroll scrollbar-hide w-11/12 my-30 mx-auto rounded-box border border-base-content/5 bg-base-100">
        <table className="table">
          <thead>
            <tr className="sticky top-0 z-10 bg-[#17313E] py-4">
              <th className="text-center text-white">Class Names</th>
              {rout[1][0].examDates.map((item, indx) => (
                <td className="text-center font-bold" key={indx}>
                  <input
                    type="text"
                    className="focus:border-1 focus:outline-0 border-gray-200 hover:cursor-pointer text-white w-22 text-center py-2 px-1 rounded-md"
                    defaultValue={item}
                  />
                </td>
              ))}
            </tr>
          </thead>
          <tbody>
            {rout[1][1].map(
              (item, indx) =>
                item.visible && (
                  <tr key={indx}>
                    <td>{item.className}</td>
                    {item.exams.map((item2, indx2) => (
                      <td className="text-center font-bold" key={indx2}>
                        <input
                          type="text"
                          className="focus:border-1 focus:outline-0 border-gray-200 hover:cursor-pointer w-20 text-center py-2 px-1 rounded-md"
                          defaultValue={item2.subjectName}
                          onChange={(e) => {
                            setCurrExam(item2);
                            setChanges(e.target.value);
                          }}
                          onKeyDown={handleSingleExam}
                        />
                      </td>
                    ))}
                  </tr>
                )
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
