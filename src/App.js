// import './App.css';
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// import CollegePremium from './component/CollegePremium';
// import CollegeApplicationForm from './component/Application/CollegeApplicationForm';

// function App() {
//   return (
//     <Router>
//       <Routes>

//         {/* Main Site (Home Page) */}
//         <Route path="/" element={<CollegePremium />} />

//         {/* Apply Form Page */}
//         <Route path="/apply" element={<CollegeApplicationForm />} />

//       </Routes>
//     </Router>
//   );
// }


// export default App;

import './App.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import CollegePremium from './component/CollegePremium';
import CollegeApplicationForm from './component/Application/CollegeApplicationForm';
import CollegeList from './component/Collegelistpage/CollegeList';

// (Make sure file name is correct)

function App() {
  return (
    <Router>
      <Routes>

        {/* Main Website */}
        <Route path="/" element={<CollegePremium />} />

        {/* List of Colleges */}
        <Route path="/colleges" element={<CollegeList />} />

        {/* Application Form (dynamic) */}
        <Route path="/apply/:collegeName" element={<CollegeApplicationForm/>} />

      </Routes>
    </Router>
  );
}

export default App;
