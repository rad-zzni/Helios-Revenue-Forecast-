import { createClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend, } from "react-chartjs-2";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY; //Store key and url in env file for security

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend,
)

const supabase = createClient(url, key);

function App() {

  const [user, setUser] = useState(true);
  useEffect(() => {
    async function checkUser() {
      const {data: {user},} = await supabase.auth.getUser();

      if (user) {
        setUser(false);
      } else {
        console.error("error");
      }
    }

    checkUser();
  }, []);

  return (
    <>
      {user ? 
        <section className="signInSection">
          <div className="containerOne">
            <h1 className="title">Solar Tracker</h1>
            <p className="placeholderText">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sint a dolorem nulla libero distinctio rem quam, dolore deserunt ut alias, itaque repudiandae iste placeat! Ipsum ipsa placeat corporis unde aliquid.</p>
            <button className="signInButton" onClick={() => {supabase.auth.signInWithOAuth({provider: "google",})}}>Sign In With Google</button>
          </div>
        </section>
      : <section className="graphSection">
          <h1 className="title">Solar Tracker</h1>
          <Line data={{labels: ["A", "B", "C"], //x-axis
            datasets: [
              label: "Revenue", //Line Label
              data: [200,300,400], // y-axis
              background-color: #FFFFFF,
            ]
          }}/>
        </section>
      }
    </>
  )
}

export default App
